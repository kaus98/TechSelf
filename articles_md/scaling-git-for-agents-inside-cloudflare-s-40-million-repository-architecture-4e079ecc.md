---
title: "Scaling Git for Agents: Inside Cloudflare’s 40 Million Repository Architecture"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/cloudflare-git/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Matt Foster"
published: "2026-12-16"
fetched_at: "2026-12-16T10:32:37+00:00"
tags: ["cloudflare git", "Architecture & Design", "Agentic Development Lifecycle", "Git", "Source Control", "Agentic AI Architecture"]
---

# Scaling Git for Agents: Inside Cloudflare’s 40 Million Repository Architecture

_Original: https://www.infoq.com/news/2026/12/cloudflare-git/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Scaling Git for Agents: Inside Cloudflare’s 40 Million Repository Architecture

[Architecture & Design](https://www.infoq.com/architecture-design/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 16, 2026 2 min read

by

- [Matt Foster](https://www.infoq.com/profile/Matt-Foster/)

#### Follow us on

Cloudflare has shared the [engineering work](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/) behind scaling Artifacts, its Git hosting service, to more than 40 million repositories following a fivefold increase in just 90 days. The company now handles approximately 1.5 billion operations per month, with its growth driven largely by development platforms creating small, short-lived repositories on demand.

The workloads present a different scaling challenge from traditional software development. Platforms and coding agents frequently create repositories for individual projects, sessions, or tasks. Cloudflare reports a median repository size of just 120 KB, with more than 500,000 repositories created and 60,000 forks performed daily.

Maintaining dedicated compute resources for each of these repositories would be expensive, particularly when many remain inactive for much of their lifetime. Cloudflare instead uses its Durable Objects platform, assigning each repository its own execution context and embedded SQLite database.

Inactive repositories retain their data without incurring active compute charges, while competing writes are coordinated within the repository itself, removing the need for a separate locking service.

The choice of SQLite also accommodates two distinct patterns of repository access. While coding agents use conventional Git commands within their development environments, Cloudflare has seen growing demand for applications to access individual files, directory trees, and commits without cloning an entire repository.

To support both access patterns, Cloudflare stores compressed Git objects alongside structured SQL tables representing commits, directory trees, and commit history. Standard Git clients operate against the compressed objects, while direct API calls and Workers bindings query the structured data. Cloudflare reports that these direct reads now exceed 30 million operations per day.

During a push, the engine incrementally decompresses and verifies objects from the incoming Git packfile before writing them to SQLite in small batches. Incoming objects remain hidden until the complete push has been received and verified.

Cloning follows a similar approach in reverse. Rather than constructing the complete response in memory, the engine streams compressed objects directly from SQLite at the rate the client can consume them.

Cloudflare introduced the replacement engine across tens of millions of repositories without migrating their data.

Netlify has encountered [similar pressures](https://www.netlify.com/blog/how-we-built-git-storage-for-millions/) as development moves towards platforms that create and manage projects directly. In September, the company reported a fourteenfold increase in projects arriving without an existing Git host, prompting it to build integrated repository storage.

Rather than implementing its own Git engine, Netlify runs conventional Git against disposable local repository caches, using Amazon S3 as its durable storage layer. Git objects are uploaded before branch references are updated through conditional writes, preventing competing writers from overwriting one another's changes.

GitHub's [Project Rubicon](https://blog.github.com/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/) addresses another dimension of Git scalability: concurrent activity within individual repositories. The architecture separates immutable Git objects stored in Azure Blob Storage from mutable reference states, reducing the amount of coordination required between writers. GitHub reports achieving 7,200 pushes per second against a single repository during internal testing.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/cloudflare-git/en/resources/1Screenshot 2026-12-14 at 8.14.10 PM-1797308112879.png)

Source: Github

The approaches illustrate two dimensions of scaling Git for an increasingly automated development workflow future.

## About the Author

#### **Matt Foster**
