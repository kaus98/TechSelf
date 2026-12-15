---
title: "Retire your Kafka consumer loop with Amazon MSK and AWS Lambda"
source: "AWS Architecture Blog"
source_id: "aws-architecture-blog"
category: "company"
url: "https://aws.amazon.com/blogs/architecture/retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-14T14:16:14+00:00"
tags: []
---

# Retire your Kafka consumer loop with Amazon MSK and AWS Lambda

_Original: https://aws.amazon.com/blogs/architecture/retire-your-kafka-consumer-loop-with-amazon-msk-and-aws-lambda/_

Retiring a hand-built Kafka consumer loop onto Amazon Managed Streaming for Apache Kafka (Amazon MSK) and AWS Lambda moves polling, work claiming, retries, and dead-lettering out of code you operate and into configuration you set. A team consuming Kafka into read models tends to write the same machinery every time. The list is familiar: a poll loop, a staging table events land in, worker threads that claim rows, a status column that tracks attempts, a sweeper for abandoned rows, and a cleanup job. Lag monitoring comes too, because nothing else reports it. None of that is business logic, yet you still write, deploy, operate, and carry the pager for every piece of it.

Some of it disappears when you move to a managed consumer, and some does not. This post shows which pieces move to a purpose-built service and which stay yours. It also covers three behaviors of the Lambda event source mapping that are straightforward to get wrong, two of which fail without an error. A networking misconfiguration covered later can stall consumption without raising an error. We measured the filtering, failure-handling, and replay behaviors against a live cluster, and an accompanying repository deploys the pattern so you can reproduce them.

**What you’ll learn:**

- How each piece of a hand-built Kafka consumer maps to a managed Amazon MSK and AWS Lambda building block, and which pieces remain your responsibility.
- Why event source mapping filter criteria match the message value and never Kafka headers, and how that fails silently.
- Why only an Amazon Simple Storage Service (Amazon S3) on-failure destination carries the failed record, while Amazon Simple Queue Service (Amazon SQS) carries only metadata.
- How to turn on per-record failure isolation, and exactly what a retry redelivers.
- Why the networking requirement changes with the event source mapping scaling mode, and how a misconfiguration can leave a mapping polling without invoking your function.

This post assumes familiarity with Kafka consumer groups and offsets.

## The starting point

Before the migration, the same work runs as code you own. The following diagram shows a hardened version of that design: one inbox table per topic with row claiming, not the shared table that failed first.

![A hand-built Kafka consumer where worker threads, a sweeper, and a retry job contend over one relational store holding queue, claim, retry, and intake state](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/11/23/ARCHBLOG-1675-1.png)

Figure 1: A hand-built Kafka consumer, where one relational store holds queue, claim, retry, and intake state and the sweeper, retry job, and worker threads contend for the same rows

An in-house service consumes the `orders` and `shipments` topics. A poll loop with per-partition worker threads reads events, an inbox writer persists each one, and a claim loop selects rows with `SELECT ... FOR UPDATE SKIP LOCKED` so instances pull disjoint work. Scheduled sweeper, cleanup, and retry jobs rescue abandoned rows, delete processed ones, and re-drive failures. Only the projection handlers carry business logic. The inbox and read-model tables share one relational store, so it holds four kinds of state at once: queue, claim, retry, and intake (every event received, including the ones never processed). Every piece of that service is code you write, deploy, monitor, and page on.

## Solution overview

The pattern is one Lambda event source mapping per Kafka topic, one function per topic, and one Amazon DynamoDB read model per topic. The pipeline captures failed records whole in Amazon S3 and alarms consumer lag through Amazon CloudWatch. Scope is stateless projection: each event is processed on its own, and durable state lives in the datastore. Stateful projection (aggregation, windowing, stream joins) belongs on Amazon Managed Service for Apache Flink and is out of scope. An accompanying repository on [AWS Samples](https://github.com/aws-samples/sample-kafka-consumer-to-lambda-esm) deploys the pattern so you can reproduce each result.

The following diagram shows the pattern applied to two topics, `orders` and `shipments`.

![Managed architecture with one event source mapping, Lambda function, and DynamoDB read model per topic, failed records in Amazon S3, and a CloudWatch lag alarm](https://d2908q01vomqb2.cloudfront.net/fc074d501302eb2b93e2554793fcaf50b3bf7291/2026/11/23/ARCHBLOG-1675-2.png)

Figure 2: Reference architecture with one event source mapping, function, and read model per topic, where failed records land whole in Amazon S3 and Amazon CloudWatch alarms consumer lag

The following table maps each hand-built concern to the managed service that replaces it, and to the part that remains yours.

| **Concern** | **Purpose-built service** | **What stays yours** |
|---|---|---|
| Durable landing | Amazon MSK topic and retention | Retention versus archive policy |
| Claiming work | Event source mapping partition assignment | Aligning the business key with the partition key |
| Retry state and failure isolation | `ReportBatchItemFailures` plus an Amazon S3 on-failure destination | Classifying retryable versus poison |
| Intake filtering | Event source mapping filter criteria | Putting the discriminator in the payload |
| Housekeeping | DynamoDB Time to Live (TTL) and Amazon S3 lifecycle | Retention decisions, not cron jobs |
| Per-topic operational control | Event source mapping enable, disable, batch size, pollers | Runbook and throttling policy |
| Orphan sweeper | Nothing: the state it swept ceases to exist | Nothing |
| Consumer lag monitoring | Amazon CloudWatch `OffsetLag` | Alarm thresholds |
| Idempotency, ordering, no-op detection | Nothing | You own it |

The sweeper is the cleanest illustration. It exists because a row can be claimed and then abandoned when a worker stops unexpectedly. In the managed model there is no claim state to abandon: if an invocation fails, the offset is not committed and the records are redelivered. Kafka offset tracking does its job.

The three rows at the bottom are the point of the post: they do not move, and the sections that follow show why.

## Prerequisites

This pattern deploys against an existing Amazon MSK cluster and topics that you bring.

- An Amazon MSK cluster with AWS Identity and Access Management (IAM) authentication. We tested on Amazon MSK Provisioned; Amazon MSK Serverless is also a supported event source. The Lambda execution role is the Kafka client identity, so there is no secret to store or rotate.
- One Kafka topic per projection, each created with two or more partitions. Event pollers are capped at the partition count, so a single-partition topic cannot process concurrently.
- A cluster security group that allows port 9098 from itself. The event source mapping creates network interfaces in the cluster’s subnets and security group, not the function’s.
- An Amazon S3 gateway endpoint in the cluster’s virtual private cloud (VPC) for on-failure delivery. Gateway endpoints have no hourly or data charge.
- Topic retention that covers your recovery window, for the reason in the replay section.

### Deploy the sample

Clone the accompanying repository from [AWS Samples](https://github.com/aws-samples/sample-kafka-consumer-to-lambda-esm) and, from its root, copy the example variables file:

```bash
cp terraform/prereq.auto.tfvars.example terraform/prereq.auto.tfvars
```

Fill in six values from your cluster: the cluster Amazon Resource Name (ARN), the IAM bootstrap brokers, the VPC ID, the private subnet IDs, the cluster security group ID, and your topic names. Then deploy:

```bash
cd terraform
terraform init
terraform apply
```

The apply takes about 12 minutes. The event source mappings account for nearly all of it, at roughly 11 minutes each, created in parallel. A mapping that reports Creating for ten minutes is behaving normally.

The test producer runs inside the VPC, so you need no bastion host or VPN. Run a scenario and each run prints what to expect and where to look:

```bash
./scripts/run_demo.sh matching # one event, one read-model item
./scripts/run_demo.sh header_only # filtered out; the function is never invoked
./scripts/run_demo.sh isolation # 5 processable records and 1 poison record, mid-batch
```

After a run, check three places (each is explained in the sections that follow): the ledger and read-model tables in DynamoDB, the `FilteredOutEventCount` metric in Amazon CloudWatch (dimensioned by `EventSourceMappingUUID`), and the failures bucket, whose name `terraform output failure_bucket` prints.

## Filter on the message value, not Kafka headers

Many topics carry a mix of event types, and a projection handles only a subset. The intuitive move is to filter unwanted types at the mapping so the function never runs for them. That works, with one constraint that often gets missed: filter criteria match the message **value** only.

```json
{ "value": { "eventType": ["OrderPlaced"] } }
```

There is no header equivalent. A team that stamps its event type into a Kafka header and writes a filter expecting it to match gets silence: no error, no warning, no lag. In the sample, a header-typed event produced no invocation, not even a START log line, the read model was unchanged, and `FilteredOutEventCount` was 1. The filtered record’s offset was committed, so no backlog accumulates to reveal the problem later. The only trace is a metric you may not be watching yet.

If your discriminator lives in a header, you have three options: have the producer also write it into the value, filter inside the handler, or use one topic per type. Filtering also applies only to UTF-8 JSON or plain-string values; Avro and Protobuf bodies need the schema registry path.

## Turn on per-record failure isolation

Whole-batch retry is the default: if your function raises on one record, Lambda retries the entire batch until it succeeds or the records expire. Per-record isolation, where only the failing record is retried and the rest commit, requires two things: the mapping configured with `ReportBatchItemFailures`, and the function returning the offsets it could not process.

The sample’s handler (`src/projection/handler.py`) collects failures rather than raising, so one bad record cannot fail its batch. Here records is the parsed batch, ledger is the per-topic dedup table, and project turns a record into a read-model update:

```python
def process_records(records, ledger, read_model):
    failures = []
    for record in records:
        try:
            attempts, already_processed = ledger.begin_attempt(record.dedup_key)
            if already_processed:
                continue # at-least-once delivery made this a duplicate, not an error
            decision = project(record, record.payload())
            read_model.upsert(**decision)
            ledger.mark_processed(record.dedup_key)
        except Exception:
            failures.append({"itemIdentifier": record.failure_identifier})
    return {"batchItemFailures": failures}
```

The response shape is where this setting is silently lost. For Kafka sources the identifier is an object, not the plain string used by Amazon Kinesis, Amazon DynamoDB Streams, and Amazon SQS:

```python
@property
def failure_identifier(self) -> dict:
    # Kinesis/DynamoDB/SQS use a plain string here. Kafka wants an object.
    return {"partition": f"{self.topic}-{self.partition}", "offset": self.offset}
```

An identifier Lambda cannot match against the invoked event is treated as a failure, and the whole batch is retried, exactly the behavior the setting exists to prevent. An Amazon MSK event source mapping caps the function timeout at 14 minutes rather than the usual 15.

The sample reports every exception as a failure, so a malformed record uses up its full retry budget before it reaches the Amazon S3 destination. In your own handler, split permanent errors from transient ones:

```python
except (ValueError, KeyError):
    # Malformed payload: no retry can fix it. Record it and let the batch commit.
    ledger.park(record.dedup_key, "malformed payload")
except Exception:
    # Transient (throttling, timeout): report it so the mapping retries this record.
    failures.append({"itemIdentifier": record.failure_identifier})
```

A parked record is not retried and does not reach the on-failure destination, so if you need the payload later, write it to your own poison store before parking it.

## Understand what a retry redelivers

Delivery is at-least-once, and a retry is narrower than the documentation lets you infer: it resumes from the lowest reported failed offset and redelivers to the end of that batch, not the end of the partition. Measured with a 10-record run, poison record mid-batch:

```text
offsets 9, 10, 11 attempts=1 before the failure
offset 12 attempts=4 the poison record
offset 13 attempts=4 after the failure, same batch -> redelivered
offsets 14, 15 attempts=1 after the failure, later batch -> NOT redelivered
```

A poison record’s scope is bounded by `batch_size`. Head-of-line blocking is real, because offsets 14 and 15 waited until the poison record exhausted its retries, but it is bounded by the retry budget rather than indefinite. Turning on `bisect_batch_on_function_error` splits the failing batch. A healthy record then ends up in a batch of one that succeeds on its own merits instead of being grouped forever with one that always fails. This is also why idempotency is load-bearing rather than advisory, which the responsibilities section returns to.

## Capture failed records where you can act on them

When a record exhausts its retries, the destination you choose decides whether you keep the record or only a pointer to it. An Amazon SQS or Amazon Simple Notification Service (Amazon SNS) destination receives metadata about the failed batch: topic, partition, offsets, and timestamps. Only Amazon S3 receives the entire record, payload included.

Metadata alone looks like this:

```json
{ "batchSize": 4, "recordsInfo": { "orders-1": {
  "topic": "orders", "partition": 1,
  "firstRecordOffset": 3, "lastRecordOffset": 6 } } }
```

With Amazon S3 you also get the record, and the defect is visible in the payload: the failed record had no `id` field, which is why the handler raised. From the metadata alone you would know only that something between offsets 3 and 6 failed, and would go back to Kafka to find out what, if it is still within retention. So a runbook that says “redrive the records from the dead-letter queue” cannot work against Amazon SQS. The records are not there. A Kafka topic is also a valid destination.

## Secure the failed-record bucket

The Amazon S3 destination stores whole records, so the bucket is as sensitive as your topic, including any personally identifiable information (PII). The sample blocks public access, encrypts with server-side encryption using Amazon S3 managed keys (SSE-S3), denies requests that don’t use TLS, and expires records after 30 days. For production data, use server-side encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS) and a customer managed key. The Amazon DynamoDB tables already use a customer managed AWS KMS key. Each topic has its own execution role, scoped to that topic and its consumer group. Port 9098 carries TLS with IAM authentication.

## Match the networking to the scaling mode

This is the one that can cost the most time, because nothing raises an error: the mapping can keep polling the cluster while your function is never invoked. The requirement flips with the scaling mode:

- On-demand mode: The mapping invokes your function over a path through your VPC. A private-subnet deployment needs a NAT gateway or AWS PrivateLink endpoints for Lambda and AWS Security Token Service (AWS STS).
- Provisioned mode: Lambda handles that connection itself, and neither is required.

Both intuitive workarounds fail. The function always runs in a Lambda-managed VPC, so keeping it out of yours changes nothing. A gateway endpoint serves the handler’s own egress, not the invoke path. A gateway-only design on on-demand mode can poll the cluster but has no path to invoke your function. The sample uses provisioned mode for this reason, at one Event Poller Unit (about USD 0.185 per hour) in exchange for no NAT gateway to build, pay for, or tear down.

## What stays your responsibility

The pattern replaces polling, claiming, retrying, dead-lettering, housekeeping, and lag monitoring. It does not replace the following, and no managed setting decides them for you.

### Idempotency

Because retry redelivers records that already succeeded, your handler can see the same record more than once. The sample keeps a dedup and attempt ledger per topic, keyed on topic, partition, and offset. Scope that key precisely: it suppresses redelivery of the same record by the same consumer group. The guarantee holds within one incarnation of a topic, not as universal identity. Offsets reset when a topic is rebuilt, compaction discards intermediate offsets, and a partition-count change moves an entity to a different partition. For correctness across a rebuild, dedup on a business key in the payload, with the offset as a tie-break.

### Ordering by business key

One poller per partition preserves order within a partition. Two invocations can touch the same entity only if its events land on different partitions, so aligning the partition key with the business key decides whether concurrent writes to one entity are possible. No service makes that choice for you.

### No-op detection and out-of-order protection

Precedence gating on a source timestamp is application logic. The sample implements it as a DynamoDB conditional write that applies only when the stored timestamp is older than the incoming one, replacing `SELECT ... FOR UPDATE` without a lock:

```python
self._table.update_item(
    Key={"pk": business_key},
    UpdateExpression="SET #source_ts = :ts, #attrs = :attrs",
    ConditionExpression="attribute_not_exists(#source_ts) OR #source_ts < :ts",
    ExpressionAttributeNames={"#source_ts": "source_ts", "#attrs": "attrs"},
    ExpressionAttributeValues={":ts": source_timestamp, ":attrs": attributes},
)
```

A record rejected by that condition is a no-op and must not be reported as a batch item failure, or the mapping retries a record that is correctly being ignored.

## Replay within the retention window

Kafka retention is your replay window, and that reframes recoverability. With a staging table, recoverability was independent of Kafka because the events were in your database. Without it, recoverability equals the retention window: processing broken for 15 days against 14-day retention is an unrecoverable gap. The responses, in order of preference: own a raw archive in Amazon S3, mirror the topic into one you control, or accept the window as a recovery-time budget enforced by the lag alarm.

A starting position of `AT_TIMESTAMP` lets a new mapping replay from a point in time within retention. It needs a consumer group that has never consumed, because Lambda ignores the starting position when the group already has committed offsets. A blue-green replay also needs its own dedup ledger. Sharing the live one makes every record the live path already processed look like a duplicate, and the rebuild produces almost nothing.

One alarm detail will otherwise cost you an afternoon. `OffsetLag` is dimensioned by `FunctionName`. Every opt-in event source mapping metric, including `FilteredOutEventCount` and `OnFailureDestinationDeliveredEventCount`, is instead dimensioned by `EventSourceMappingUUID`. An alarm written by analogy with the lag alarm matches nothing and sits in `INSUFFICIENT_DATA` permanently, which looks exactly like a system that never fails.

## Cost

The pattern’s own resources cost almost nothing when idle: Lambda and DynamoDB are usage-billed, Amazon S3 holds only failed records, and provisioned mode adds one Event Poller Unit at about USD 0.185 per hour (USD 4.44 per day). The cluster is the expensive part and this pattern does not create it: two `kafka.t3.small` brokers cost about USD 2 per day. Rates are for the US East (N. Virginia) Region. Check the [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/) and [Amazon MSK pricing](https://aws.amazon.com/msk/pricing/) pages before relying on them.

## Clean up

Destroy the pattern stack before the cluster, because its network interfaces block subnet deletion and linger for a few minutes. `terraform destroy` removes the tables, alarms, functions and roles, and schedules the AWS KMS key for deletion (7 days). It also deletes the failures bucket, and the failed records in it are lost permanently, so copy out what you need first.

## Conclusion

In this post, you mapped a hand-built Kafka consumer onto Amazon MSK and AWS Lambda, and saw which responsibilities become configuration and which stay yours. The transport half, the poll loop, the claim protocol, the sweeper, and the cleanup job, becomes configuration. The correctness half, idempotency, ordering by business key, and deciding whether an event changed anything, stays yours, exactly as hard as it was. You also saw the three event source mapping behaviors that are straightforward to get wrong. Filtering reads the value and never a header, only Amazon S3 preserves the failed record, and per-record isolation is off until you turn it on and return the right identifier shape.

Deploy the accompanying repository on [AWS Samples](https://github.com/aws-samples/sample-kafka-consumer-to-lambda-esm) against a non-production topic, run the test producer scenarios, and read the ledger table to watch each behavior happen. For the service behaviors behind the pattern, see [Using Lambda with Amazon MSK](https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html). Tell us in the comments which piece of consumer machinery you were most glad to delete, and which one surprised you by staying.

---

## About the authors
