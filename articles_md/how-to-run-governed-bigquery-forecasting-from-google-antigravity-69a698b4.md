---
title: "How to run governed BigQuery forecasting from Google Antigravity"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/how-to-run-governed-bigquery-forecasting-from-google-antigravity"
author: "Jeff Nelson"
published: "2026-12-15"
fetched_at: "2026-12-16T20:33:36+00:00"
tags: []
---

# How to run governed BigQuery forecasting from Google Antigravity

_Original: https://cloud.google.com/blog/topics/developers-practitioners/how-to-run-governed-bigquery-forecasting-from-google-antigravity_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/how-to-run-governed-bigquery-forecasting-f.max-2600x2600.jpg)

Forecasting on warehouse data often means switching between your code editor, the BigQuery console, CSV exports, and a custom forecasting script. The shortcut, pasting a sensitive schema into an unmanaged chat, is worse because your data leaves the controls that your organization set up.

This post shows how to keep that whole loop in one governed agent session. You govern access to the BigQuery remote Model Context Protocol (MCP) server with Gemini for business. Then, you add BigQuery agent skills that load on demand. From there, you run an end-to-end SQL forecast from Google Antigravity. You can work in Antigravity 2.0, the Antigravity CLI, or your IDE with an Antigravity Extension. This workflow uses New York City (NYC) taxi data and comes down to three patterns that you can copy. Figure 1 shows the policy and request path.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/how-to-run-governed-bigquery-forecasting-f.max-2000x2000.png)

Figure 1: The governed request path from a developer's agent session to the BigQuery remote MCP server.

## **Governed warehouse access with the BigQuery remote MCP server**

The setup has two parts: one for administrators and one for developers.

An **administrator** goes to **Gemini Enterprise > Settings > AI developer tools** in the Google Cloud console and turns on AI developer tools. Under **Security > MCP servers**, they switch the toggle to the on position and add `bigquery` to the allowed server configuration:

```
{
  "mcpServers": {
    "remote_servers": [{"id": "bigquery"}]
  }
}
```

If a developer registers an MCP server that isn't on this list, then Antigravity blocks it by policy. Access follows least privilege, with three Identity and Access Management (IAM) roles on the target project: `roles/mcp.toolUser`, `roles/bigquery.jobUser`, and `roles/bigquery.dataViewer`.

The server exposes nine tools. One of them, `execute_sql_readonly`, rejects data manipulation language (DML), data definition language (DDL), and Python user-defined functions (UDFs). This tool also supports configurable query timeouts and returns results in pages of up to 3,000 rows. To keep agents read-only, add an [IAM deny policy](https://docs.cloud.google.com/mcp/control-mcp-use-iam) that blocks non-read-only tools (`execute_sql` and `cancel_job`). You can also enable Model Armor to inspect MCP traffic, including prompt injection checks where payloads carry natural language. Every query that's sent through the BigQuery remote MCP server carries the `goog-mcp-server:true` job label, so you can audit the query in Cloud Audit Logs.

**Developers** then add the server to the `.agents/mcp_config.json` file and authenticate locally with Application Default Credentials (the `gcloud auth application-default login` command):

```
{
  "mcpServers": {
    "bigquery": {
      "serverUrl": "https://bigquery.googleapis.com/mcp",
      "authProviderType": "google_credentials",
      "tools": {
        "execute_sql_readonly": {"eager": true}
      }
    }
  }
}
```

Antigravity lazy-loads MCP tool schemas by default. It writes each schema to disk and reads the schema when the agent calls the tool. To keep the most-used tool in context, set `"eager": true`.

## **On-demand SQL context with BigQuery agent skills and**`AI.FORECAST`

Tool schemas are one part of the context budget. SQL knowledge is the other. Loading full manuals on every turn wastes tokens and degrades multi-step reasoning.

The official BigQuery agent skills in the `google/skills` repository use the same progressive disclosure pattern. At startup, the agent loads roughly 200 to 300 tokens of YAML frontmatter combined. It opens the reference files for the `AI.FORECAST` function, the bq command-line tool, or IAM security only when a task calls for them. Install both skills into your workspace:

```bash
npx skills add google/skills --skill bigquery-basics
npx skills add google/skills --skill bigquery-ai-ml
```

Pair these skills with the Google Developer Knowledge MCP server. The agent then checks the current GoogleSQL syntax against Google Cloud documentation ([https://docs.cloud.google.com](https://docs.cloud.google.com)) before the agent writes a query. If your organization enforces a strict MCP allowlist, then administrators must also add the Developer Knowledge server to the `remote_servers` field.

The [companion video walkthrough](https://www.youtube.com/watch?v=sI17j1bG87o) shows how to ask Antigravity to forecast December demand from 2022 NYC Yellow Taxi trips. The forecast is a single query against a public dataset. The query calls the built-in TimesFM 3.0 foundation model, so there's no `CREATE MODEL` training pipeline to maintain. To forecast daily December 2022 demand, run the following query:

```
-- Forecast 31 days of daily NYC Yellow Taxi trips with TimesFM
SELECT
  DATE(forecast_timestamp) AS trip_date,
  ROUND(forecast_value) AS expected_trips,
  ROUND(prediction_interval_lower_bound) AS lower_95,
  ROUND(prediction_interval_upper_bound) AS upper_95
FROM
  AI.FORECAST(
    (
      SELECT
        TIMESTAMP_TRUNC(pickup_datetime, DAY) AS pickup_day,
        COUNT(*) AS daily_trips
      FROM
        `bigquery-public-data.new_york_taxi_trips.tlc_yellow_trips_2022`
      WHERE pickup_datetime >= TIMESTAMP('2022-01-01')
        AND pickup_datetime < TIMESTAMP('2022-12-01')
      GROUP BY pickup_day
    ),
    model => 'TimesFM 3.0',
    horizon => 31,
    confidence_level => 0.95,
    timestamp_col => 'pickup_day',
    data_col => 'daily_trips'
  )
ORDER BY trip_date;
```

The query returns a 31-day December forecast (Dec 1 to 31) with 95% prediction intervals. You then ask the agent to stress-test a 3-day winter storm that cuts volume by 50% from December 15 to 17. The agent quantifies about 177,000 lost trips and builds an interactive HTML report.

## **Task-tier model routing and upstream SQL verification**

Schema discovery is high-frequency work that doesn't need frontier reasoning tokens. Use the following tiered approach:

- Route `list_dataset_ids`, `list_table_ids,` and `get_table_info` calls to a Gemini 4 Hydrogen subagent.
- Define the subagent in the `.agents/agents/schema-scout.md` file with the `model: flash` setting and the `mcpServers` field pointed at BigQuery.
- Keep Gemini 4 Neon on the harder work: `join` design, dimensional fan-out fixes, and interactive Jupyter notebooks or HTML artifacts. Fan-out happens when a `LEFT JOIN` operation to a one-to-many table multiplies rows and inflates your totals. The fix is to pre-aggregate that table before the join.

A stronger model can still write a join that fans out. To move review upstream, perform the following tasks:

- Write your invariants in the `AGENTS.md` file: primary-key uniqueness, row-count conservation, and a dry-run byte cap.
- Before the agent reports a number, enforce those invariants with deterministic hooks or CI checks
- Pair dryRun: true parameter with BigQuery daily byte quotas because the execute_sql_readonly tool doesn't expose the `maximumBytesBilled` parameter.

## **Get started**

- **Administrators:** Turn on AI developer tools and add the `bigquery` server to the allowlist; see [Configure AI developer tools settings](https://docs.cloud.google.com/gemini/enterprise/docs/ai-developer-tools-settings). Then grant the three IAM roles.
- **Developers:** Add the endpoint to the `.agents/mcp_config.json` file using the [BigQuery MCP server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp) and the [Google Antigravity MCP documentation](https://antigravity.google/docs/mcp). Then install the [BigQuery agent skills](https://docs.cloud.google.com/bigquery/docs/agent-skills-overview).
- **Hands-on resources:** Watch the [video walkthrough](https://www.youtube.com/watch?v=sI17j1bG87o), and then run the `AI.FORECAST` query from this post against the public taxi dataset.

Posted in
