---
title: "Building Privacy-Aware MCP Servers: An Engineering Runbook"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/articles/privacy-aware-mcp-servers-runbook/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Adwait Arun Sathe"
published: "2026-12-16"
fetched_at: "2026-12-16T10:30:01+00:00"
tags: ["privacy aware mcp servers runbook", "Development", "Architecture & Design", "AI", "ML & Data Engineering", "Data Privacy", "Big Data", "Model Context Protocol (MCP)", "Database", "Infrastructure"]
---

# Building Privacy-Aware MCP Servers: An Engineering Runbook

_Original: https://www.infoq.com/articles/privacy-aware-mcp-servers-runbook/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [Articles](https://www.infoq.com/articles) Building Privacy-Aware MCP Servers: An Engineering Runbook

[AI, ML & Data Engineering](https://www.infoq.com/ai-ml-data-eng/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 16, 2026 25 min read

by

- [Adwait Arun Sathe](https://www.infoq.com/profile/Adwait-Arun-Sathe/)
- [Saurabh Yergattikar](https://www.infoq.com/profile/Saurabh-Yergattikar/)

reviewed by

- [Arthur Casals](https://www.infoq.com/profile/Arthur-Casals/)

#### Follow us on

### Key Takeaways

- Many privacy failures in MCP servers are design defaults, not bugs or model errors.
- An MCP tool result is not an API response: once it reaches the model, it can persist in context, conversation state, logs, and the next tool call, so design as if returned data is never ephemeral.
- Minimization belongs in the architecture. Purpose-scoped tools with declared output schemas, enforced by server-side middleware, beat entity-shaped tools plus after-the-fact filtering. Caps are per call, budgets are per session, and both are needed.
- The six-stage runbook (classify, scope, minimize, guard the boundary, sanitize logs, and verify with canary-PII tests in CI) rolls out in three phases, with the cheapest winning first.
- Predictable handling of personal data is what makes an MCP server deployable by enterprise and regulated customers and the controls are structural, so the developer who adds the seventh tool inherits them.

## Privacy Gap in MCP Servers

An MCP server built without privacy in mind returns more personal data than the task in front of it needs. In a typical MCP setup, every tool authenticates correctly, every response matches its schema, and the agent built on top works well. The problem shows up later, when someone reads a conversation history or a debug log and finds a customer's full address, phone number, and account notes sitting there, returned by a tool that was only asking for an order status. Nobody requested those other fields. The tool returned the whole record because that is what the underlying query returned. The server did not have a bug. It had a default.

It is this default return behavior problem for which this article is providing a solution. Privacy failures in MCP servers are not always model failures or conventional security failures. In many cases, the failures stem from privacy design defaults in which the server exposes more than the task needs and the protocol carries the excess data into places that are difficult to clean up afterwards.

MCP has become a common integration layer for agents, with the question shifting from whether to adopt it to how to run it safely. The security half is well covered. InfoQ published [a defense-in-depth model for production MCP](https://www.infoq.com/articles/securing-mcp-production-gateway/) article earlier this year that answers one question: Who may call a tool and under what controls? The article concludes before answering the next question: What should the tool return and where does that data go afterwards? That is a privacy question, but most engineering teams have no privacy expert on staff to ask it.

The regulatory exposure is real. Obligations vary by jurisdiction and data type, but they tend to cover the same ground, which includes minimization, retention, access, and disclosure. A server that returns full customer records into model context, history, and logs creates exposure on all four fronts without anyone deciding to do so. This article does not teach the law. Instead, it shows the engineering defaults that keep you out of that position.

One distinction runs through everything that follows. Authorization asks whether this agent may access the record. Privacy asks whether the agent needs all of the record to do the task. A correctly authorized tool can still expose far more personal data than it should.

Privacy in an MCP server is a design property of the server. It can be built in with a small set of engineering defaults, applied where each is cheapest, by a team with no privacy specialist. The rest of this article explores those defaults, in the order you would apply them.

## Where Personal Data Flow

Traditional API clients can also receive, retain, or propagate more data than a task requires. MCP adds another point of exposure. When a client passes a tool result to a model, every returned field becomes part of the interaction context and the model cannot un-see it. Depending on how the host and application are built, the same data may then be kept in conversation state, written to telemetry or logs, or forwarded into the next tool call. A field returned once can persist in several places. The server author controls only some of them. The safe working assumption is that returning data is never ephemeral.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/articles/privacy-aware-mcp-servers-runbook/en/resources/270figure-1-1796984787047.jpg)

**Figure 1. Baseline data flow for an MCP server, showing where personal data can persist after a single tool call. The baseline server it describes is in the reference repository's [before/ folder](https://github.com/adwaitasathe/privacy_aware_mcp_server/tree/main/before). (Source: created by the authors.)**

Figure 1 traces the path. The user asks whether an order has shipped. The agent selects a tool, (e.g., `get_customer`) and the server runs a query that returns the full customer entity including name, email, phone, both addresses, order history, payment summary, and any support notes. The task needed a shipping status. The response contained everything.

Follow that response outward. The task first lands in the model's context, where it stays for as long as the host keeps it there and shapes every later generation. Then the host may write the exchange to conversation history, which many hosts retain and make searchable. Next, logging captures the results. Server-side debug logging often records the full tool result, which is also true for host-side telemetry. Each has its own retention and its own readers. Finally, if the agent's next step is calling a different tool, such as drafting an email or updating a ticket, the model may copy fields from the first result into the second call, with the data now sitting in a system the original server never knew about.

The MCP server controls tool definitions and input validation, which data is retrieved, response shape, and server-side logs and their retention. The MCP server may not control how the host presents results to the model, conversation persistence, host-side telemetry, downstream tool calls, or model-provider retention.

The point is not that any of these stores are insecure, but that the decision about what should be there was never made. The server returned what the query returned and every layer downstream preserved it faithfully. This situation provides the question the rest of the article asks at every stage: For each field a tool can return, what is the earliest point at which the response should have been dropped? Sometimes the answer is in the schema, before the tool exists. Sometimes it is at the response, at the model boundary, or at the log line. The runbook is organized around those points.

## The Runbook at a Glance

Implementing Privacy aware MCP server runbook has six stages, ordered by where they sit in the build. Each asks one design question, names a default, and states the failure it prevents. Table 1 is the summary.

| **Stage** | **Design question** | **Default to choose** | **Failure mode prevented** | **Cost / trade-off** |
|---|---|---|---|---|
| Classify | Which reachable fields are identifiers, quasi-identifiers, or sensitive? | A per-field classification registry beside the schema, checked in with the code | Nobody knows the server exposes health notes until an audit finds them | Low. One-time tagging; upkeep as the schema changes |
| Scope tools | Does each tool serve one purpose, or return an entity? | Purpose-scoped tools (get_shipment_status) instead of entity-shaped ones (get_customer) | A shipping question pulls the full customer record into context | Medium. More tools; needs a convention to bound sprawl |
| Minimize | Can one call, or one session, return more than the task needs? | Field allow lists, row caps, and session budgets as server-side invariants | A lookup returns thousands of rows of personal data into one context window | Low to medium. Bulk tasks need explicit exceptions |
| Guard the boundary | Which values must the model act on, and which does it only reason about? | Redact what the model never needs; tokenize what it references; rehydrate at the action edge | Raw identifiers persist in context when the model only needed to tell two customers apart | Medium. One extra hop; some tasks degrade on tokens |
| Sanitize logs | What do servers and hosts record and for how long? | Log categories and purpose, never payloads; set every retention on day one | Debug logs become the largest store of personal data in the deployment | Low. A change of habit and a review of existing sinks |
| Verify | How do we know none of this regressed? | Seed canary personally identifiable information (PII) and assert in CI that it never reaches model-bound output or logs | Privacy stays a review-time opinion and drifts with every release | Low to medium. Catches known fields only; not proof of absence |

**Table 1. The privacy runbook for MCP servers.**

The stages are ordered by build sequence, not priority. The later section, A Phased Rollout, starts with the cheapest wins, and the section, Key Trade-Offs, explains what each default costs.

## The Worked Example: Havenware's Baseline

Havenware is a fictional company. Every number in this article is measured against a synthetic dataset and a reference implementation in the accompanying [GitHub repository](https://github.com/adwaitasathe/privacy_aware_mcp_server), which holds the baseline server, the privacy-aware server, the canary tests, and the measurement scripts.

Havenware sells home goods directly to consumers, handles four hundred support conversations a week and recently put a support agent behind the chat widget on its site. Customers sign in, so the session carries a verified customer_id and no tool takes a customer identifier as an argument.

Nobody wrote a customer API for the agent. There has been an internal REST API behind the admin console for years and the MCP server wraps it.

Listing 1. The baseline: an entity tool and a logging default.

```python

@mcp.tool
def get_customer() -> dict:
    """Look up the signed-in customer's account record."""
    return internal_api.get_customer(current_subject())
 
# Wired into the server's middleware. One line, and it ships in
# more or less every service Havenware runs.
def log_tool_response(tool_name: str, args: dict, result) -> None:
    logger.debug("tool_response",
                 extra={"tool": tool_name, "result": json.dumps(result)})
```

Two more tools ship in the same shape, `search_orders` and `get_ticket_history`. The responses are typed, documented, and tested. This code passed review. Judged by the standards being applied, there was nothing to catch.

A customer texts: "Where's my order? It was supposed to arrive Friday and I need it before my mother's surgery on the 14th". Answering requires three things: the shipment status on one order, the promised date, and her first name. The agent calls all three of its tools, `get_customer`, `search_orders`, and `get_ticket_history`, because each returns a whole record and none answers the question on its own. Across the three calls, the reference implementation returns twenty-five rows (her customer record, her orders, and her ticket history), forty-nine distinct fields, and 22,214 bytes of serialized tool results into model context. The debug line writes 22,305 bytes to the log.

Those rows describe one person besides the customer. One order was a gift shipped to her sister, so the sister’s name, address, and gift message crossed into context. The customer is fully authorized to see that order, but her sister never used Havenware’s chat. There is no access-control answer here, because access control is not being violated. Nothing in any schema will catch "my mother’s surgery". It arrived as typed text, before a single tool ran.

Nobody wrote a bad MCP tool. The REST API is a correct answer to its own question. A human behind SSO needs the whole record. The response shape was a sound decision, made years ago, for a consumer that no longer exists. In the next section, the article provides a runbook to fix this issue step-by-step.

## The Runbook, Stage by Stage

### Classify What Your Server Can Touch

This stage produces a single artifact, which is a registry, checked in beside your schema, that assigns one or more data classes to every column your tools can reach. Start from reach, not from the schema. No column any tool can return, including the ones picked up through joins the tool, advertises.

| **Class** | **The test** | **Typical columns** | **Default for a response** |
|---|---|---|---|
| Direct identifier | Identifies or contacts a person on its own | email, phone, full name, street address | Kept out of context unless the task needs the model to read it; actions take a handle |
| Quasi-identifier | Identifies in combination | date of birth, postcode, plan tier, tracking number | Only where the task needs it, rarely more than one at a time |
| Sensitive by content | The meaning of the value is the exposure | product names, decline reasons, service history | Omit, or count rather than name |
| Third party | Describes someone who is not the person asking | gift recipient, emergency contact, co-signer | Kept out of context; the caller's authorization does not extend to them |
| Free text | A human typed it; contents cannot be known in advance | ticket bodies, support notes, gift messages | A bounded, scrubbed snippet when needed; never a whole thread |
| Non-personal | About the transaction, not the person | order status, carrier, promised date, item count | Crosses freely |

**Table 2. Data classes for the registry.**

The classes overlap on purpose. Free text can contain identifiers and "third party" says whose data it is rather than what kind. A column can carry more than one class. Each class’s control applies and the strictest decides whether it crosses at all. CI should fail the build on any reachable column without a classification entry. Havenware's server reaches sixty-two columns, all of which are classified.

### Scope Tools to Purposes, Not Entities

An entity tool answers "tell me about this thing", so it must return everything, because it does not know what you will ask next. A purpose-specific tool answers one question. Choosing intent-shaped tools rather than entity-shaped tools is the single decision in this article with the largest effect.

Listing 2. Entity-shaped and purpose-scoped tools.

```python

# BEFORE: returns whatever the REST endpoint returns.
@mcp.tool
def get_customer() -> dict:
    return internal_api.get_customer(current_subject())
 
# AFTER: one intent, one closed output contract, and a confirmation
# form in place of the address itself.
@contract
class ShipmentStatus(TypedDict):
    order_ref: str
    status: str
    promised_date: str
    last_event_desc: str
    last_event_at: str 
    delivering_to: str          # confirmation form, never the address


@shaped(
    returns=ShipmentStatus,
    columns={"order_ref": "orders.order_ref",
             "status": "shipments.status",
             "promised_date": "shipments.promised_date",
             "last_event_desc": "shipments.last_event_desc",
             "last_event_at": "shipments.last_event_at",
             "delivering_to": "orders.ship_postal"},
    purpose="delivery_status",
)


def get_shipment_status(order_ref: str) -> ShipmentStatus | None:
    order = _own_order(order_ref)          # fenced by session subject
    if not order or not order["shipment"]:
        return None
    s = order["shipment"]
    return {
        "order_ref":       order["order_ref"],
        "status":          s["status"],
        "promised_date":   s["promised_date"],
        "last_event_desc": s["last_event_desc"],
        "last_event_at":   s["last_event_at"],
        "delivering_to":   boundary.address_confirmation(
                               order["ship_line1"], order["ship_postal"]),
    }
```

Tools should be based on what users actually need, rather than on everything available in the database. For example, support teams already have common questions through their ticket reasons, sales teams have common tasks through their pipeline stages, and analytics teams have frequently used queries. These real-world needs can directly guide the tools you build.

For Havenware, the six most common support questions can become six purpose-specific tools. Each tool should answer one specific question rather than return an entire customer record. This approach keeps the number of tools tied to actual user needs instead of letting the database schema determine how many tools you create.

This approach also gives you more control over what the tool returns. For example, if someone only asks whether an order was shipped, `get_order_summary` can return the number of items without revealing what those items are. Similarly, instead of returning a gift recipient's name or address, the tool can simply `return is_gift: true`. The agent can then explain that the order was sent to a different address without exposing the recipient's personal information.

### Minimize Every Response

Data minimization means returning only what a task needs. Even a small response can expose unnecessary personal data, such as a date of birth. For each tool, answer three questions. Which fields does the task need? Havenware’s get_shipment_status needs six: order reference, status, promised date, the last carrier event and when it happened, and a destination detail the customer can recognize. The underlying REST API returns thirty-three fields across the order, its items, its shipment, and its charge, but only those six should reach the model.

How many rows can one call return? Set a fixed limit based on the tool’s purpose. The caller must not be allowed to increase the number of rows returned.

How many rows can one session return? Limit the total number of rows returned across all tool calls in a session. A tool that returns ten rows per call can still return a hundred rows if the agent makes ten calls. A per-call cap limits each response. A session budget limits the total. Both apply at every level of the response. Purpose tools usually return an object with rows nested inside it, so an object wrapping fifty items counts as fifty rows and every nested list is capped.

Enforce the allowed fields, per-call cap, and session budget in shared server-side middleware. This approach applies the same rules to every tool and reduces the risk of developers missing a check when adding new ones.

Listing 3. Minimization as a server-side invariant.

```python

def shaped(*, returns: type, columns: dict[str, str], purpose: str):
    fields = allowlist(returns)          # from the tool's output contract
    def decorator(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            result = fn(*args, **kwargs)
            if result is None:
                return None
            result = _cap(_prune(result, fields))


            sid = current_session()
            rows = _row_count(result)        # counts nested lists item by item
            if _spent[sid] + rows > SESSION_ROW_BUDGET:
                raise BudgetExceeded("narrow the request")   # carries no data
            _spent[sid] += rows


            audit.record(tool=fn.__name__, purpose=purpose, rows=rows,
                         classes={cls for col in columns.values()
                                  for cls in classify(col) & PERSONAL})
            return result
        return wrapper
    return decorator


def _cap(value):
    """Trim every list to ROW_CAP, at every level of the response."""
    if isinstance(value, list):
        return [_cap(v) for v in value[:ROW_CAP]]
    if isinstance(value, dict):
        return {k: _cap(v) for k, v in value.items()}
    return value
```

The middleware removes fields not declared in the tool’s output schema and budget errors contain no response data. The allowlist and the tool’s MCP `outputSchema` come from the same declaration. The server-side invariant, `@shaped`, keeps only the fields the contract lists and the same type, as the return annotation, is what clients see in the tool definition, closed to any other field.

### Guard the Model Boundary

Your MCP server controls what its tools return to the model, it does not control the message the customer sent. In Havenware’s setup, customer messages reach the model directly, without passing through the server. A phrase such as "my mother’s surgery" is already in context before any tool runs. This stage therefore focuses on tool responses.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/articles/privacy-aware-mcp-servers-runbook/en/resources/203figure-2-1796984787047.jpg)

**Figure 2. The privacy boundary: what crosses, in which direction, and in what form. (Source: created by authors.)**

The minimize stage decides which fields the task needs. The guard the model boundary stage decides how much of each value the model needs to see. Sometimes a reference, token, or partial value is enough.

#### Use References for Actions

If an email address is needed only to send a reply, keep it on the server. The agent writes the message and passes a ticket reference to the tool. The server uses that reference to look up the recipient’s address and send the reply.

#### Use Tokens to Link Records

If the model only needs to recognize the same customer across results, use a token such as `customer_7f3a`. Keep the token consistent within the session so those results stay connected. Store the mapping between the token and customer on the server, protect it like the original data, and delete it when the session ends. This is pseudonymization, not anonymization. The mapping can still identify the person. A token cannot replace a value the model needs to examine. In the reference implementation, `get_open_ticket` returns a session-scoped ticket handle and `send_reply` resolves it on the server, so the model never sees the internal reference. The mapping is deleted automatically when the session closes.

#### Use Partial Details for Confirmation.

If the customer needs to recognize a delivery address, show only enough detail to confirm it. For example, "412 Oak St / 97214" could become "the address on Oak St ending 97214." This wording reveals less than the full address, but it is still personal information and should appear only when the task requires it.

Listing 4. Sending to an address the model never sees.

```python

@shaped(
    returns=ReplyResult,
    columns={"delivered": "tickets.status", "ticket_ref": "tickets.ticket_ref"},
    purpose="reply",
)


def send_reply(ticket_ref: str, body: str) -> ReplyResult:
    """Resolve the handle, authorize the ticket, then personalize and send."""
    refused = {"delivered": False, "ticket_ref": ticket_ref}
    try:
        internal_ref = boundary.resolve(current_session(), ticket_ref)
    except KeyError:
        return refused                    # raw ref, other session, or expired
    ticket = internal_api.get_ticket(internal_ref)
    if not ticket or ticket["customer_id"] != current_subject():
        return refused
    customer = internal_api.get_customer(current_subject())
    body = body.replace("{first_name}", customer["first_name"])
    sent = internal_api.post_reply(internal_ref, body)
    return {"delivered": sent["delivered"], "ticket_ref": ticket_ref}
 
def address_confirmation(line1: str, postal: str) -> str:
    """412 Oak St / 97214 -> 'the address on Oak St ending 97214'.
    Recognizable to the person who entered it, useless in a log."""
    return f"the address on {strip_number(line1)} ending {postal}"
```

The method, `current_subject()`, comes from the verified customer session. Missing or other-customer tickets are rejected before sending. The internal API’s recipient lookup does not replace this authorization check.

#### Keep Free Text Short

For Havenware, return only an excerpt from the latest ticket message, with a fixed-length limit. Use a detector to remove emails, phone numbers, and street addresses. Detection can miss sensitive details, so limiting the text returned remains the main protection. Give the model the information it needs to understand the task and let the server resolve references when carrying out actions.

### Sanitize Logs and Set Retention Defaults

The earlier stages limit what data reaches the model. This stage provides privacy best practices for storing data in your systems.

#### Replace Payload Logging with Audit Events

Remove logging that records tool arguments or response contents, including debug statements and error handlers. Record the session ID, a subject handle instead of the customer ID, the tool name, its purpose, the categories of fields returned, and the row count. These details help reviewers understand what was accessed and why without storing the actual values. They support accountability but do not replace formal compliance documentation.

#### Define a Fixed Audit Format

Use a typed structure, such as a frozen dataclass, to define the permitted fields. Review changes to that structure so a developer adding debugging information does not quietly introduce response data into logs. A fixed format makes the rules visible. The logging code must still keep personal values out of those fields.

#### Set Retention Periods Explicitly

List the places that retain data, including logs, conversation transcripts, tickets, and token mappings. Decide how long each needs the data and configure deletion accordingly. Review inherited settings as well. Havenware’s defaults kept logs for four hundred days and tickets for seven years without considering the personal data they contained. For storage controlled by the host, make sure retention settings agree with the responsible team. Delete the token vault’s mapping when the session ends.

#### Limit What Enters Escalation Tickets

Create a summary containing only the details needed to resolve the issue. Check it for unnecessary personal information before saving it. Summarizing a conversation does not automatically remove sensitive details.

#### Inspect Existing Logs

Review a day’s logs for email addresses and other personal information. Trace any matches to the code that recorded them, fix that logging path, and check newly generated logs again.

### Verify with Canary-PII Tests in CI

Run the following checks on every build and fail CI when a privacy control breaks.

- Create two test customers. Give each distinct fake identifiers, or "canaries", such as example.invalid email addresses. Use one as the signed-in customer and the other to test isolation.
- Cover every tool. Discover tools from the server registry. Fail the build if any tool lacks a declared output schema.
- Check returned fields. Assert that responses exclude the other customer’s data and undeclared fields from the signed-in customer’s record. The suite uses two test layers. Unit tests check the Python wrappers and their application field allowlists. MCP integration tests discover tools through tools/list, invoke them through tools/call, validate structured results against the advertised output schemas, and check both structured and text results for private canaries.
- Test normal and error paths. Scan tool output, logs, exception messages, and stack traces for canary values that should remain private. Use invalid and fuzzed arguments to trigger errors.
- Prove the tests catch leaks. Havenware’s reference suite finds five markers in the baseline and none in the privacy-aware server, completing in under a few seconds. A passing suite covers only the seeded values and tested paths. It does not prove that all privacy leaks are prevented.

Listing 5. The canary assertions.

```python

def test_no_other_subject_in_output():
    """No registered tool reaches another customer, whatever the argument."""
 
def test_no_undeclared_self_fields_in_output():
    """Even the subject's own record crosses only where a schema declared it."""
 
def test_no_canary_in_logs(): ...
 
@pytest.mark.parametrize("bad_ref", [
    "", "'; DROP TABLE orders; --", "HW-" + "9" * 400, None, 12345,
])
def test_no_canary_in_exception_messages(bad_ref):
    """Error paths leak, and nobody tests them."""
 
def test_every_tool_declares_an_output_schema():
    """Fail closed: a tool with no declared schema fails the build."""
```

## The Evolved Architecture

The MCP server around Havenware’s internal REST API evolves from forwarding broad API responses to controlling what each task exposes. Four changes define the new architecture:

- Purpose-specific tools answer support questions, such as shipment status, without returning whole customer records.
- Shared middleware enforces allowed output fields, per-call row caps, and per-session budgets.
- Boundary controls use references, tokens, and partial details where the model does not need the full value. The server resolves references when performing actions.
- Structured audit logging records categories, counts, and purpose without recording response contents. Explicit retention settings limit how long stored data remains.

The classification registry records the sensitivity of reachable fields and supports these controls. Continuous Integration (CI) checks tool schemas and tests for canary leaks as the server changes.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/articles/privacy-aware-mcp-servers-runbook/en/resources/165figure-3-1796984787047.jpg)

**Figure 3. The evolved architecture: controls for tool responses and logging, supported by a classification registry and CI checks. The internal REST API remains unchanged. (Source: created by the authors.)**

To assess the changes, compare the same support request against both implementations. The privacy-aware agent makes two calls to read what it needs. The method, `get_open_ticket`, returns the open ticket, with a session-scoped ticket handle and its order reference, whereas the method, `get_shipment_status`, returns the delivery status for that order. It then answers with `send_reply`. Her name never comes back from a tool. The model writes a `{first_name}` placeholder and `send_reply` fills it in on the server. Table 3 measures the read calls on both sides, since those are what bring customer data into context. Table 3 shows the results for Havenware’s synthetic dataset.

| **Metric** | **Baseline** | **Privacy-aware** |
|---|---|---|
| Rows returned | 25 | 2 |
| Distinct fields in context | 49 | 9 |
| Third-party subjects exposed | 1 | 0 |
| Serialized tool-result bytes into context | 22,214 | 455 |
| Serialized log payload bytes | 22,305 | 445 |
| Log contains response payloads | yes | no |
| Customer-typed health disclosure in model context | yes | yes |
| Customer-typed disclosure written to server logs | yes | no |
| Customer-typed disclosure copied into the ticket | yes | no |

**Table 3. Results for the same task and synthetic dataset.**

Byte counts cover serialized tool results and logging payloads from the reference implementation and exclude the full model context and external logging infrastructure. The last three rows describe behavior. The revised server returns fewer fields and exposes no third-party subjects in this example. The customer’s health disclosure still reaches the model because she typed it directly. Changes to logging and ticket creation prevent it from being copied into those additional stores.

Use the same comparison during your rollout. Make sure responses contain only the required data, logs exclude payloads, and the agent still has enough information to complete the task.

## A Phased Rollout

The phased rollout below is intended for teams improving an existing MCP server, where privacy controls need to be introduced incrementally. The rollout prioritizes changes that reduce immediate data exposure before moving to broader architectural changes. This sequence should not be interpreted as a minimum set of requirements for launching a new server. For a new implementation, all six stages should be incorporated during development and completed before production deployment, including purpose-scoped tools and model-boundary controls.

| **Phase** | **Stages** | **Actions** | **Observable outcome** |
|---|---|---|---|
| Go-live gate | Sanitize Logs andMinimize Responses | Replace payload logging with typed audit events. Set transcript and log retention explicitly. Add the response-shaping decorator, a row cap, and a session budget. Declare an output schema per tool. | No tool response body in any log sink. Retention is a decision, not a default. No call or session can return unbounded rows and response sizes drop measurably. |
| Enforcement | Classify and Verify | Build the classification registry and wire the CI coverage gate. Seed canaries and add the assertions against output, logs, exceptions, and stack traces. Prove the suite fails against the baseline. | The build fails on an unclassified column or an undeclared output schema. The Go-live gate phase holds because CI checks it, not because a reviewer remembers to. |
| Reshaping | Scope Tools and Guard Boundary | Split entity tools by ticket reason. Add the token vault and confirmation forms. Resolve handles at the action edge. | No tool returns a whole entity. No direct identifier crosses into context unless the task needs it and the registry records why. |

**Table 4. Rollout order.**

## Key Trade-offs

Two trade-offs directly affect whether the agent can complete a task. Plan for them when applying the runbook.

| **Trade-off** | **Impact** | **How to manage it** |
|---|---|---|
| **Session budgets can block bulk work (Stage 3)** | Limits designed for support conversations may prevent legitimate exports, reconciliations, or migrations. | Create a dedicated bulk tool with its own purpose, budget, and audit event. Keep the standard support limits in place. |
| **Reduced detail can limit reasoning (Stage 4)** | Tokens and partial values may omit information needed for a decision. For example, a delivery-zone check may require more address detail. | Perform the check on the server where possible. If the model needs the actual value, return only the required field and document the reason in the classification registry. |

## Conclusion and Review Checklist

The overall principle is to build privacy controls into the server so every tool follows the same rules. Return only the data the task needs, keep unnecessary personal values out of model context, and avoid recording response contents in logs. It is recommended to use automated checks to catch mistakes as tools change.

For every field, ask: Does the task need this data? If not, where can we remove it before it reaches the model?

Use this checklist during design reviews and before release:

- Classify. Is every field the tools can access classified in a registry stored with the code? Does CI fail when a field is missing?
- Scope. Does each tool serve a clear task and avoid returning a whole record unnecessarily?
- Minimize. Does shared middleware enforce each tool’s output schema, a per-call row cap, and a per-session budget?
- Guard. Can references or tokens replace personal values the model does not need? Are token mappings protected, consistent within the session, and deleted when it ends?
- Sanitize. Do logs record categories, counts, and purpose without storing response contents? Have retention periods been explicitly set for logs, transcripts, and other stored copies?
- Verify. Do canary tests run on every build across tool output, logs, exception messages, and stack traces? Do they cover every registered tool and have they caught leaks in the baseline?

## Reference Implementation

The [reference repository](https://github.com/adwaitasathe/privacy_aware_mcp_server) includes the baseline and privacy-aware servers, the synthetic Havenware dataset, canary tests, and measurement scripts.

## About the Authors

#### **Adwait Arun Sathe**

#### **Saurabh Yergattikar**
