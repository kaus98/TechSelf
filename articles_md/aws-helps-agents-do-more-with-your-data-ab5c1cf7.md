---
title: "AWS helps agents do more with your data"
source: "AWS News Blog"
source_id: "aws-news-blog"
category: "company"
url: "https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/"
author: ""
published: "2026-12-02"
fetched_at: "2026-12-15T06:04:30+00:00"
tags: []
---

# AWS helps agents do more with your data

_Original: https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/_

| [![Voiced by Polly](https://a0.awsstatic.com/aws-blog/images/Voiced_by_Amazon_Polly_EN.png)](https://aws.amazon.com/polly/) |
|---|

*New AWS innovations in databases, analytics, and business context help agents build and run applications at machine speed, query data quickly and economically, and understand how your business works.*

Agents are built on data. The ones that deliver results in production rely on the right data and on infrastructure that can keep up with them. But most of the systems where that data lives were designed for people.

Agents work with data differently than people do. They move at machine speed, with thousands working at once. Agents that build create databases and change schemas as fast as they push code. Agents that analyze can send hundreds of small queries to answer a single question. And every agent needs to know what the data means, not just where it lives. When the data foundation can’t keep up, it becomes the bottleneck for everything organizations build with agents.  
 Removing that bottleneck pays off. Organizations have spent decades collecting data and building expertise about how their businesses work. With a data foundation ready for agents, they can put more of it to work, testing more ideas, investigating more questions, and acting on more of what they find.

At re:Invent this week, we’re introducing capabilities across three areas of that foundation. In databases, we’re making Amazon Aurora agent-ready. In analytics, we’re bringing DuckDB to AWS, starting with Amazon Athena, to make querying data faster and more economical. With AWS Context, we’re giving agents a shared understanding of how the business works.

### Making databases agent-ready

There are two kinds of agents to plan for: agents that build and agents that run. Agents that build work like developers. They create databases, change schemas, and discard resources, only now it happens at machine speed. Agents that run need fast access to both live transactions and the history behind them. A database designed for traditional applications ends up being the bottleneck for both.

[**Database branching for Amazon Aurora PostgreSQL**](http://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-branching.html), now in preview, gives developers and AI coding agents an isolated, secure copy of a production database without affecting the production database or interfering with other developers. Branches inherit the parent cluster’s security settings access controls, and dynamic data masking policies, so sensitive data stays protected.

**[Data groups for Amazon Aurora PostgreSQ](http://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-data-groups.html)L**, now in preview, let customers place one or more databases in a data group and pack more than a thousand data groups into one cluster. Each data group gets its own encryption key and can be restored from backup or moved to another cluster separately, without disrupting other tenants or applications. Teams building multi-tenant applications, AI services, and many small experiments can share capacity while keeping full control of each one, without building custom tooling.

When an application takes off, its database has to grow with it. [**Database cluster groups**](http://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/databaseclustergroups.html) let customers partition application data across many clusters and operate them as one group, including backup and restore. Teams can move tables between clusters while the application keeps running, so they can scale out without rearchitecting. Database cluster groups are available in preview for Aurora MySQL, with Aurora PostgreSQL coming soon.

Agents that run also need the full picture. A fraud agent has to check a live payment against millions of past transactions, and that usually means building and maintaining pipelines between operational databases and analytics systems. Open formats such as Apache Iceberg remove that work: customers can query the same data using Amazon Athena, Amazon EMR, Amazon Redshift, or other compatible engines, without separate copies for each service. We’re making it easier to bring operational data into that environment.

[**Aurora PostgreSQL integration with Amazon S3 Tables**](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/s3tables-integration.html), now in preview, continuously replicates operational data as Apache Iceberg tables within minutes. The integration handles schema changes, and you can discover registered tables in the AWS Glue Data Catalog. Data written in Aurora lands in your data lake, in open format, ready for Athena, EMR, Redshift, Spark, or any Iceberg-compatible engine to query. Customers can analyze that data without building ETL pipelines or adding analytical query load to the production database.

This builds on a capability we launched earlier this year that lets Aurora PostgreSQL query Iceberg and Parquet data in the lake directly, so applications can use historical and analytical data without first copying it into their database. Together, these capabilities connect operational and historical data in both directions—so applications and agents can work with the data they need, wherever it lives.

With an agent-ready Aurora, the database no longer holds agents back. Teams can try more ideas at lower cost, move faster from experiment to production, and give agents the live and historical data they need to act with confidence.

### Making deeper exploration economical

Agents work with data differently than people do. A person asks a question, looks at the answer, and decides what to ask next. An agent sends dozens of queries at once and follows up on each result, so a single question can turn into hundreds of queries. Most analytics systems were built more than a decade ago to split each query across many servers. Today’s servers are powerful enough that analytics that once required a distributed system can run on a single server, faster and at lower cost.

That’s why AWS chose DuckDB, an open source engine built to get the most out of a single server. DuckDB has become one of the fastest-growing data tools in the world, with more than 100 million downloads a month, and when agents get to pick their own tools, they often pick DuckDB. AWS is building on it with DuckLabs, the team that created DuckDB and is now part of AWS, and which continues to lead DuckDB as an open source project.

[**Amazon Athena powered by DuckDB**](https://aws.amazon.com/athena/), now in preview, is the first AWS analytics service built on DuckDB. Customers query data in Amazon S3 without setting up or maintaining separate infrastructure, and a query written for DuckDB runs the same way in Athena. Amazon Athena, now powered by DuckDB, runs queries up to twice as fast as Athena engine version 3 and costs up to 50% less to query large datasets.

Those gains matter most for agents. When every answer comes back faster and costs less, an agent can explore more of the data, catch its own mistakes, and reach an accurate answer sooner, and people can keep asking follow-up questions without watching costs climb.

**DuckDB Scales**, also in preview in Athena, lets a single query run across multiple servers, processing tens of terabytes of data in seconds. Everyday queries still run on a single server, while larger jobs are spread across servers automatically, so the same query works from everyday questions to the largest workloads. DuckDB Scales will be open sourced in 2027.

DuckDB is also coming to Amazon EMR and will be built directly into Amazon Redshift, with more services to follow throughout 2027. As that happens, DuckDB SQL becomes the universal language for AWS analytics, so customers and their agents can write a query once and run it wherever the job fits best, with fewer chances for error.

### Help agents understand your business

Fast access to data isn’t enough if agents don’t know what it means. A model may know what an active customer is in general, but not that at a particular bank, active means a deposit in the last 90 days. When agents don’t understand how a business works, they fall back on general knowledge. They are less likely to finish a task, and when they do, it takes longer, costs more, and is less accurate.

Today, companies try to give agents that context through Markdown files, steering files, prompts, or agent skills, each written by hand for a single agent and updated as the business changes. Custom context graphs are costly, slow, and require deep expertise to build, and they rarely keep up with the business. Each agent starts from scratch and repeats the same mistakes.

**[AWS Context](https://aws.amazon.com/data/context)**, now generally available, creates a living map of how a company’s data connects and what it means. It connects to data and documents where they already live and maps the business terms, rules, and policies agents need to work effectively. Instead of searching isolated sources, agents query the graph and draw only on what’s relevant to the user and the task, so they reach the right answer faster and at lower cost.

Context gets smarter with every use. As agents query the graph, AWS Context tracks which sources, rules, and relationships lead to correct answers and shares those learnings across the organization. When one agent resolves an ambiguity or an expert corrects a mistake, that fix goes back into the graph, so other agents get it right the first time.

Agents inherit existing AWS Identity and Access Management (IAM) permissions, so they see only the data the person they work for is allowed to access. Each result is traceable to its source, giving audit and compliance teams a clear record of how an agent reached it.

AWS is making it free to create and store context graphs across AWS database and analytics services, including Amazon Aurora, Amazon RDS, Amazon DynamoDB, Amazon Athena, Amazon Redshift, and Amazon S3 Tables. New capabilities in preview include ontologies, so experts can add domain knowledge directly to the graph; support for Snowflake and Databricks catalogs; and automatic discovery of AWS service metadata, business metadata, and data lineage. Context for code, coming early next year, will help software development agents understand how applications are built and how they operate.

Amazon has run an internal version of AWS Context for more than a year. The graph maps structured data across Amazon systems, spanning more than 9 million nodes and over a million dashboards and datasets, and powers millions of queries a day. In an internal test, the context graph helped agents find the right dashboard 40% more often.

BBVA, a global financial services company operating in more than 25 countries, tested AWS Context on one of its most sensitive tasks: assessing applicant default risk during loan processing. “In banking, a confident wrong number is worse than no number at all. Before AWS Context, our agents only had raw data, so just 54% of their answers were right,” said Gregorio Blanco, head of data for AI at BBVA. “In early testing with AWS Context, the agent uses our business rules, asks when something is undefined, and learns from every correction, which raised accuracy to 89% in early testing and up to 97% after corrections, an answer a bank can actually stand behind.”

### A greater return on everything you already know

For decades, organizations have invested in recording transactions, instrumenting applications, understanding customer behavior, and developing expertise about how their businesses work. The ability to accumulate that data has grown much faster than the ability of most organizations to explore it and build on it.

Agent-ready databases, faster and lower-cost queries, and shared business knowledge give each new agent a stronger place to start. They also make each question cheaper to answer and each idea cheaper to test, so organizations can let their agents dig deeper and test more ideas without driving up costs. Employees can ask agents to investigate trends they spot in their own work, and teams can have agents follow up on surprising results without knowing in advance where the analysis will go. As a result, organizations understand their business better and act on more of what they find.

### Get started

Explore the [Agent Toolkit for AWS](https://aws.amazon.com/products/developer-tools/agent-toolkit-for-aws/) for tools and guidance to start building. Visit the [re:Invent News Brief](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates) or all the announcements
