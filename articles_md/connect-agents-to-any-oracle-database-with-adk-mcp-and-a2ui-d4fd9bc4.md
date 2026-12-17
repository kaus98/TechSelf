---
title: "Connect agents to any Oracle database with ADK, MCP, and A2UI"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/connect-agents-to-any-oracle-database-with-adk-mcp-and-a2ui"
author: "Anwar Belayachi"
published: "2026-12-17"
fetched_at: "2026-12-16T20:32:05+00:00"
tags: []
---

# Connect agents to any Oracle database with ADK, MCP, and A2UI

_Original: https://cloud.google.com/blog/topics/developers-practitioners/connect-agents-to-any-oracle-database-with-adk-mcp-and-a2ui_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/Connect-Gemini-Hero-Image.max-2500x2500.jpg)

Most AI demos assume your data sits neatly in one modern database behind one modern API. Anyone running production systems knows better. Enterprise records often span [Oracle Autonomous AI Database](https://www.oracle.com/autonomous-database/), Exadata, Exascale, and Base Database Service on [Oracle AI Database@Google Cloud](https://www.oracle.com/cloud/google/oracle-database-at-google-cloud/). Many teams also run self-managed [Oracle Database](https://www.oracle.com/database/) 19c on [Compute Engine](https://docs.cloud.google.com/compute/docs/memory-optimized-machines) virtual machine (VM) instances.

This post complements our Oracle AI World session, [Autonomous agents: Gemini on Oracle databases with MCP.](https://reg.rf.oracle.com/flow/oracle/oaiw26/catalog/page/catalog/session/1787927444656001QdFi) Here is the architecture we built so you can reproduce it. A single Gemini orchestrator built with the open-source [Agent Development Kit (ADK)](https://adk.dev/) coordinates four subagents. Using the [Agent2Agent (A2A) protocol](https://a2a-protocol.org/) and five [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) options, it queries Oracle databases in place and delivers rich UIs with [A2UI](https://a2ui.org/) and [MCP Apps](https://modelcontextprotocol.io/docs/extensions/apps).

### Why live multi-database agents matter

Teams want Gemini agents over operational Oracle data, but often stall whenever AI projects mean copying tables into a separate store or waiting months for database upgrades. That extra copying slows delivery and forces engineers to rebuild access rules that database admins already enforce.

We built this multi-industry showcase across retail, banking, healthcare, and sports to show what teams unlock when agents query live databases in place. Business analysts turn plain-language questions into interactive charts and governed updates from one chat window instead of waiting on ticket queues. Organizations get faster answers across existing 19c systems and Oracle AI Database@Google Cloud workloads while avoiding duplicate storage costs and sync lag.

### Demo system architecture diagram

To keep each layer simple to swap and test, we organized the platform into three clear tiers.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/1_c91g4lT.max-1900x1900.png)

Slide 8 architecture diagram from our Oracle AI World session, linking Gemini, ADK, A2A, A2UI, and MCP Apps to five Oracle MCP options.

Requests flow from left to right across the architecture:

1. **Interface and AI experience layer**: Business analysts sign in to [Gemini](https://cloud.google.com/gemini), where an Oracle Marketplace agent and our ADK coordinator sit side by side. A2UI and MCP Apps render interactive forms, KPI cards, charts, and tables inside chat.
2. **Multi-agent control plane**: Deployed on [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale) inside your Google Cloud project and VPC, the coordinator screens prompts with [Model Armor](https://cloud.google.com/security/products/model-armor). It then delegates work across four subagents and five configurable MCP backends.
3. **Data execution layer**: Queries run directly in place on Oracle AI Database@Google Cloud, procured through [Google Cloud Marketplace](https://cloud.google.com/marketplace). It also queries Oracle Database 19c on Compute Engine M4 and M4N VM instances.

This matters for businesses running mixed Oracle environments that cannot pause operations for database migrations. Analysts stay in one familiar chat interface to inspect charts and trigger approved updates instead of switching between BI tools and ticketing queues. Platform teams and database admins keep sensitive data inside private VPC boundaries while retaining existing database role controls.

### Orchestrate four subagents with ADK and A2A

Splitting responsibilities across a coordinator and four focused subagents keeps prompts short and predictable. An analyst asks one plain-language question, and the coordinator routes every step automatically.

- **A2A subagent (Marketplace bridge)**: Calls Oracle's [Oracle AI Database Agent](https://console.cloud.google.com/marketplace/product/oracle-public-488519/oracle-ai-db-agent) over A2A with OAuth 2.0 identity propagation. Inside the Autonomous AI Database, [Oracle Select AI](https://www.oracle.com/autonomous-database/select-ai/) converts English into SQL directly in the database kernel under the caller's role.
- **MCP Data subagent (SQL and governed writes)**: Executes parameterized reads and controlled updates, deletes, and one-click rollbacks across every Oracle version, including 19c workloads on Compute Engine.
- **Custom visualization subagent**: Converts live query results and write receipts into co-branded A2UI and MCP Apps views, avoiding broken markdown image links.
- **Live web grounding subagent**: Uses [Grounding with Google Search](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/grounding/grounding-with-google-search) and live public feeds to blend breaking news with stored Oracle records.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/2_LrXHIQp.max-1300x1300.jpg)

Typing @ in Gemini Enterprise lets analysts target either the custom ADK coordinator or Oracle's Marketplace A2A agent from one conversation.

### Connect any database with five MCP options

Callbacks govern what enters and leaves the coordinator, yet the MCP Data Subagent still has to cross different network boundaries to reach each database. One team requires a managed Google Cloud endpoint with Cloud IAM. Another exposes only HTTPS port 443 behind a Web Application Firewall (WAF), or keeps Oracle 19c inside a private VPC subnet. Because those boundaries require different network transports, relying on one hardcoded connector stalls rollout in firewall reviews or makes teams maintain separate agents.

Instead of forcing one connector on everyone, we built a YAML router (`config/database_config.yaml`) supporting five MCP backends. You map each schema to its best transport and switch options without changing agent code:

```
schema_mcp_backends:
  # Autonomous AI DB 26ai -> Google Cloud Remote MCP
  SPORTS_NFL: "gcp_managed_oracle_mcp"
  # BaseDB 26ai -> FastMCP + python-oracledb
  INDUSTRY_RETAIL: "custom_fastmcp"
  # Autonomous AI DB 26ai -> ORDS HTTPS + Cloud Armor
  INDUSTRY_BANKING: "oracle_ords_mcp"
  # Curated: MCP Toolbox | Ad-hoc: oracle_db_mcp_java_toolkit
  INDUSTRY_HEALTHCARE: "mcp_toolbox_cloud_run"
```

Each MCP server option fits a distinct production requirement:

| **MCP server option** | **Transport and auth** | **Best fit in production** | **Demo workload** |
|---|---|---|---|
| [Custom FastMCP](https://gofastmcp.com/) | Python + [`python-oracledb`](https://python-oracledb.readthedocs.io/) (TLS or mTLS) | Custom Python tools, alias cleanup, and SQL checks | Retail (`BaseDB 26ai`) |
| [Google Cloud Remote MCP](https://docs.cloud.google.com/oracle/database/docs/use-oracledatabase-mcp) | Managed HTTPS (`oracledatabase.googleapis.com/mcp`) + Cloud IAM | Zero-ops pooling via `ExecuteSql` over private networking | Sports NFL (`ADB 26ai`) |
| [MCP Toolbox for Databases](https://github.com/googleapis/genai-toolbox) | [Cloud Run](https://cloud.google.com/run) + [Direct VPC Egress](https://docs.cloud.google.com/run/docs/configuring/vpc-direct-vpc) | Parameterized YAML SQL tools reaching private VPC subnets | Healthcare (`19c` VM) |
| [Oracle DB MCP Java Toolkit](https://github.com/oracle/mcp/blob/main/src/oracle-db-mcp-java-toolkit/README.md) | Java ojdbc17 + Streamable HTTP over TLS + Bearer auth | Least-privilege tool allowlists (read-query, db-ping, explain-plan) via Cloud Run | Ad-hoc Healthcare SQL |
| [Oracle ORDS HTTPS MCP](https://docs.oracle.com/en/database/oracle/oracle-rest-data-services/25.3/orrst/index.html) | [ORDS](https://www.oracle.com/database/technologies/appdev/rest.html) REST-Enabled SQL (`443`) + [Cloud Armor](https://cloud.google.com/armor) | Zero port `1521` exposure with Layer 7 WAF rules | Banking (`ADB 26ai`) |

When an analyst asks for retail store rankings, the coordinator routes through FastMCP to Base Database Service. Ask about curated hospital capacity next, and it routes through Cloud Run and MCP Toolbox to Oracle 19c on Compute Engine. For ad-hoc healthcare SQL, requests use Oracle DB MCP Java Toolkit over TLS with Bearer tokens and a read-only allowlist, replacing SQLcl while keeping it optional. Nobody has to pick a connection string or switch chat threads.

### Build interactive chat UIs under human control

Accurate query results lose value when analysts must copy raw rows into spreadsheets. Pairing **A2UI** with **MCP Apps** puts interactive applications directly inside Gemini Enterprise chat.

- **Rich dashboards with A2UI**: Our visualization subagent emits declarative A2UI v0.9 messages (`createSurface`, `updateDataModel`, `updateComponents`). Gemini Enterprise renders a summary header, a four-card KPI ribbon, Vega-Lite charts, and a sortable `RichTable` right above the text summary.
- **Embedded workflows with MCP Apps**: Using the [MCP Apps](https://github.com/modelcontextprotocol/ext-apps) (`ext-apps`) extension, MCP tools return interactive HTML views inside sandboxed iframes. Analysts get dynamic forms, filter controls, and action buttons wired to your MCP server without deploying a custom frontend.

Try this prompt: "Show me the top eight records from the retail industry and plot via vibrant pie chart their % vs their corresponding field." Gemini Enterprise renders the resulting A2UI dashboard directly inside chat:

Just as important, your team stays in control of every read and write operation. Database queries run under least-privilege application roles that have zero DDL rights, so agents can never drop tables. Before any write commits, confirmation hooks pause for human approval. Every change records before-and-after JSON snapshots in an audit table (`*_AUDIT_LOG`) and renders an A2UI transaction receipt card with one-click rollback.

### Get started with your multi-database agent

You don't need to wait for a database update or build custom ETL pipelines to bring Gemini agents to your Oracle data. Combining ADK, A2A, A2UI, MCP Apps, and pluggable MCP servers lets you meet every Oracle database right where it runs today.

Take these next steps to explore and build:

- **Review our session**: Visit the [Oracle AI World session catalog page](https://reg.rf.oracle.com/flow/oracle/oaiw26/catalog/page/catalog/session/1787927444656001QdFi) for session details.
- **Explore Oracle on Google Cloud**: Read the [Google Cloud Oracle solutions overview](https://cloud.google.com/solutions/oracle) and [Oracle Database@Google Cloud documentation](https://docs.cloud.google.com/oracle/database/docs/overview).
- **Start orchestrating and connecting**: Build with [ADK](https://adk.dev/), enable the [Remote MCP server](https://docs.cloud.google.com/oracle/database/docs/use-oracledatabase-mcp), deploy [MCP Toolbox for Databases](https://github.com/googleapis/genai-toolbox), or try the [Oracle DB MCP Java Toolkit](https://github.com/oracle/mcp/blob/main/src/oracle-db-mcp-java-toolkit/README.md).
- **Try prebuilt agents and interactive UIs**: Launch the [Oracle AI Database Agent on Marketplace](https://console.cloud.google.com/marketplace/product/oracle-public-488519/oracle-ai-db-agent), and design rich views with [A2UI](https://a2ui.org/) and [MCP Apps](https://modelcontextprotocol.io/docs/extensions/apps).

Databases

##### Powering the agentic enterprise with latest innovations in Oracle AI Database@Google Cloud

Oracle AI Database@Google Cloud adds Gemini integration, MCP Server in GA, BigQuery federation, and Iceberg lakehouse access.

By Kiran Shenoy • 9-minute read

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/cloud_databases_channel_hero_option1_2436x12.max-900x900.png)

Posted in
