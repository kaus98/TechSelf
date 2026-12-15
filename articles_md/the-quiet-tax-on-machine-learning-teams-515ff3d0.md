---
title: "The Quiet Tax on Machine Learning Teams"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/the-quiet-tax-on-machine-learning-teams-43d71bd539c7?source=rss----38998a53046f---4"
author: "Gianpi Colonna"
published: "2026-10-20"
fetched_at: "2026-12-15T06:06:50+00:00"
tags: []
---

# The Quiet Tax on Machine Learning Teams

_Original: https://medium.com/expedia-group-tech/the-quiet-tax-on-machine-learning-teams-43d71bd539c7?source=rss----38998a53046f---4_

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--43d71bd539c7------------------------------------------)

[Mlops](https://medium.com/tag/mlops?source=post_page---header_tags--43d71bd539c7------------------------------------------)

[Developer Tools](https://medium.com/tag/developer-tools?source=post_page---header_tags--43d71bd539c7------------------------------------------)

[ML Engineering](https://medium.com/tag/ml-engineering?source=post_page---header_tags--43d71bd539c7------------------------------------------)

[Data Science](https://medium.com/tag/data-science?source=post_page---header_tags--43d71bd539c7------------------------------------------)

## [Expedia Group Technology — Data](https://medium.com/expedia-group-tech/subpage/data)

## **Building a command-line interface to standardize machine learning model delivery at Expedia Group**

[Gianpi Colonna](https://medium.com/@gianpiero.colonna?source=post_page---byline--43d71bd539c7------------------------------------------)

11 min read

·

Oct 20, 2026

--

Press enter or click to view image in full size

Photo by Gianpi Colonna — Montserrat, Barcelona

At [Expedia Group](https://www.expediagroup.com)™, machine learning (ML) teams design, build, and deploy models that use optimization techniques and artificial intelligence to help travelers find the best option for every trip.

In practice, a **significant share of time goes to everything *around* models**: continuous integration and continuous delivery (CI/CD) pipelines, automated retraining, inference setup, access permissions, environment targeting, and cluster and resource sizing on Databricks and Kubernetes. These tasks can’t be skipped, and every moment a model waits on them is time that model isn’t helping travelers. This phenomenon isn’t specific to Expedia Group; it shows up in any growing organization that runs several ML teams.

Inside these ML teams, ML scientists, on the one hand, want to iterate on optimization techniques, features, architectures, and training strategies. ML engineers, on the other hand, want to work on novel engineering initiatives, challenging problems, and partner closely with the scientists they support to serve ML models at scale. This organisation and split, although easy to define, is not perfect. Often, teams spend their time running repetitive, ad-hoc deployment work one model at a time. Both groups **end up doing the same setup work again and again, on every new model**.

This repetitive setup work is called the ***quiet tax,***and eventually, it becomes a structural cost. Without standardisation, the engineering effort required to deploy and maintain N models grows roughly linearly with N. In other words, every new model brings its own workflow setup, environment alignment, debugging cycle, among other efforts and tasks.

Press enter or click to view image in full size

A figure comparing the engineering effort and time taken for ML models with and without standardised setups. When no standard is in place, teams pay the **quiet tax,**where effort and time grow linearly with the number of ML models. When standards are in place, teams spend sublinear effort and time after a certain number of ML models. This figure is for illustration purposes only and does not constitute measured data.

This article describes a problem space many ML teams will recognise, the trade-offs in solving it, and one pattern that works well: **a command-line interface (CLI) that standardises the setup work that is the same for every model, while leaving the model itself, i.e., code, dependencies, and framework, fully in the hands of the scientist.**

## A familiar but taxed workflow

To make the problem concrete, it helps to walk through a workflow that will be familiar to most ML practitioners. The exact shape varies by team, by model, by personal preference and seniority; however, the general pattern is broadly familiar across the industry.

An ML scientist typically starts in a notebook environment, working interactively against a cluster configured ad hoc for their use case. They load data, prototype features, train models, and iterate until they have something worth promoting. Up to this point, the experience is fast and interactive, which is exactly what notebook development is good at.

The friction begins on the way to production. The working notebook has to be migrated into a version-controlled repository, restructured into importable code, and wired to run outside the interactive cluster. Cluster configurations drift between environments, so settings that worked in development do not always work in staging or production. The list of things that need to be aligned is long and rarely documented in one place. For instance, identity and access management (IAM) roles, service accounts, secrets, and table permissions.

On top of that, the ML scientist has to set up a workflow orchestrator for training and inference, and decide how it will be scheduled. For models that require hyperparameter optimisation, there is the additional problem of running the search in parallel across multiple executors. This, for example, is something most platforms support, but that teams rarely set up because the implementation effort is not worth it for a single model. None of these tasks are conceptually hard. However, their context must be reconstructed from memory, institutional knowledge, or another model’s repository, every time.

The outcome is predictable: a gap of days to weeks between *“the model works in the notebook”* and *“the model is running reliably in production”*, with most of that gap spent on setup work rather than on the model. And that gap is paid twice. Once in engineering time, and again in deferred impact: a finished model that is not yet in production is delivering nothing.

## Three common classes of failure

Without a standardised setup, the same categories of problem recur across models, more often quietly, but sometimes loudly. Any one of these is manageable. When all three happen at once, across, for example, thirty models, it is a tax.

**Silent failures.** The dangerous ones. For instance, version mismatches in ML frameworks or dependencies could silently corrupt predictions. Another example: Spark configuration drifting between development and production, altering data processing behaviour in ways that passed initial testing.

**Visible failures.** The time-consuming ones. These failures are loud, which makes them tractable; however, the cumulative cost of debugging them, model by model, is significant. For instance, runtime errors from forgotten version pins; authentication failures from misconfigured IAM roles or service accounts; or incompatible package combinations.

**Operational inefficiencies.** The slow-burn ones. These cause friction for both new and experienced ML teams, where the friction can slow down processes for weeks at times. For instance, configuration drift between models without a single source of truth; knowledge silos where certain engineers understand specific deployment patterns; or manual approval bottlenecks for routine tasks.

## The tension to resolve: standardisation against flexibility

The naive solution of “everyone uses the same template” constrains legitimate scientific variation. ML scientists work in different ML frameworks, including TensorFlow, PyTorch, and custom in-house frameworks. Business logic also varies significantly across use cases. Compute profiles differ from one model to the next. A rigid template collapses that variation into a lowest common denominator, which is not a victory. A more useful question is: **which components should be standardised, and which should remain flexible?**

**The components that should remain flexible are the ones where variation is the source of value:**the model code, framework choice, dependencies, business logic, compute requirements. **The components that should be standardised are the ones where variation is only a source of drift:**CI/CD pipelines, development quality standards, testing frameworks, deployment configurations, and governance integration. Put differently, the differentiator is the model, not the deployment pipeline.

## A command-line interface, not a platform

A pattern that works well at this scale is a CLI that scaffolds and manages production-ready ML project structures. The syntax of the CLI is deliberately uniform: every command follows the shape `<resource> <operation>`, where the operation is one of `create`, `update`, `validate`, or `delete`. A scientist starting a new model runs two commands to get a working setup generated for them: one to bootstrap the repository, one to add a model to it.

### Drawing the line: project versus model

The CLI is built around a deliberate split between the **business domain a repository serves** (the *project*) and the **individual ML model inside it** (the *model*).

A **project** is a repository scoped to a business domain. It owns the shared infrastructure, CI/CD, and environment configuration. It is expected to hold multiple models over its lifetime.

A **model** lives inside a project. It owns its own config, dependencies, notebooks, and orchestration workflows, and inherits the project’s shared infrastructure.

This split matters for two reasons. First, it prevents repo sprawl; i.e., adding a new model to an existing domain is strictly preferred over creating a new project. Second, it simplifies the organization of business domains, i.e., a project is the single place where all the models and configurations of a business domain are located.

The rule that follows: a new project is justified only when a new model belongs to a genuinely different business domain than anything in any existing project.

### **Resources**

Everything the CLI manages is modelled as a *resource*. Some resources are scoped to a model, some to the project, and most are created by default; a few are optional and only added when a team opts in. A representative catalogue covers:

- Project and model containers: the top-level scoping primitives.
- Training and inference entry points: generated notebook templates, source modules for testable code, and bindings to a workflow orchestrator.
- Workflow files: auto-generated orchestration definitions for each model, regenerated whenever config or resources change.
- Model registry integration: uploading and loading model artefacts from a model store.
- Experiment tracking integration: built-in hooks into a tracking server.
- Table writer utilities: a standardised path for persisting outputs with consistent schemas and governance defaults.
- Notebook bootstrap utilities: so notebooks behave consistently across clusters and environments.
- Config schema and interface contracts: the loaders and contracts that make model code pluggable.
- Validation step: automated acceptance checks (metric thresholds, schema checks, distribution drift) between training and inference that fail the workflow when the model regresses.
- Human-in-the-loop gate: a configurable gate baked into training and inference that pauses execution before persistence, notifies a reviewer with the run artefacts, and only saves the result on approval.
- Hyperparameter search: a standardised parallel search harness wired to the experiment tracker.

Each resource is documented individually, and the list grows over time. Crucially, every new resource inherits the same lifecycle: **create**, **update**, **validate**, **delete.**ML scientists do not have to learn a new set of commands every time the platform gains a capability.

Press enter or click to view image in full size

A figure showing the ownership of responsibilities between ML scientists and a CLI tool. A CLI can standardise several processes without jeopardizing scientific variability and discoverability. Moreover, standardising those processes helps ML Scientists to focus on addressing more complex problems.

### Two non-obvious design choices

**Shared infrastructure code is copied into each project, not hidden behind a package.** The alternative, i.e., publishing shared code as an internal dependency, would make updates trivial. The heavier path is the right one at small-to-medium scale because *visibility* matters more than *update ergonomics*. When an ML scientist hits an error in shared code, they can read it, add print statements, and debug it themselves. Stack traces point to local files, which shortens the feedback loop and reduces the support burden on engineers. Past a certain scale, the trade-off inverts and a published package becomes the right answer; until then, visibility wins.

**The CLI retains ownership of infrastructure files after scaffolding.** Running **update** pulls the latest templates for managed files while respecting local changes to user-owned files. This means **the CLI is not a one-shot code generator; it is the durable owner of the undifferentiated parts of every project**, with a clear boundary around the parts the team owns.

The result is that standardisation applies where it should, and flexibility survives where it should.

Press enter or click to view image in full size

A figure showing how the CLI updates different kinds of files in a project. Some files are always user-owned, so the CLI never changes them, e.g., shared modules. Some files are CLI-scaffolded, then user-owned, e.g., source code for training or inference. Lastly, the remaining files are CLI-managed, meaning the CLI creates or updates their contents via its commands, e.g., CI/CD pipelines.

## What comes next

The resource model is explicitly open-ended. Several capability classes sit naturally on the roadmap of any tool of this shape:

- Real-time model deployments: Some models need to run as microservices behind an HTTP or gRPC endpoint rather than as scheduled batch workloads. Built-in support for serving frameworks (KServe and similar) is a natural extension for teams moving in that direction.
- Multi-model orchestration: Production-grade real-time ML pipelines rarely runs a single model in isolation. They typically run an orchestrator that routes traffic across multiple models, run experiments, and call feature stores. The CLI can add project-scoped resources to manage orchestrator configuration alongside the models it serves.
- Hooks for downstream monitoring: The CLI itself does not need to manage monitoring dashboards, but there are upstream prerequisites worth standardising: consistent training-baseline tagging, run-id propagation, schema fingerprints, among others. Monitoring tools can consume them without bespoke per-model wiring. Getting these hooks right makes monitoring setup a configuration task rather than an integration project.
- Feature cataloguing: A standard format for declaring the features a model consumes, alongside lineage and ownership metadata, would make cross-model reuse practical rather than aspirational.
- Automated profiling and bottleneck identification: Model training and inference code regularly hides performance problems that only surface in production, slow data loaders, unnecessary collects, inefficient joins, memory blow-ups. Standardised profiling hooks that run alongside training and inference, surface the hot paths, and flag likely bottlenecks would turn performance work into a routine output of every run rather than an ad-hoc investigation triggered by an incident.

The pattern across all of these is the same one that drives the tool in the first place: identify a capability that every team would benefit from, standardise the setup, and leave the modelling to the scientist.

## What changes when this works

The change is best described in terms of the people the tool serves.

**For the ML scientist: initialisation in minutes, not days.** A scientist starts a new model by running two commands, gets a production-ready project, and is iterating on the model itself within minutes. Production setup is no longer a multi-day project that competes with modelling time; it is a small step that happens once and is then taken for granted.

**For the new joiner: one structure to learn, not many.** Every project the team owns shares the same skeleton. A new team member who learns one project effectively understands all of them. Onboarding stops being a survey of historical decisions across many repositories and becomes the much shorter task of learning a single, current standard.

**For everyone: silent drift goes away.** Because the code running during development is generated from the same source of truth as the code running in deployment, configuration drift between environments stops being a recurring class of bug. The “silent failure” category — where dev and prod look the same to the eye but behave differently in subtle ways — shrinks materially.

### The compound advantage

The first-order benefits are what sell the tool. The second-order effects are what make it pay back over years.

- Maintenance compounds: A bug discovered in shared infrastructure is fixed once, in the CLI, and propagates to every project on the next update. Without the CLI, the same fix is repeated by hand across N repositories — and missed in some of them.
- Improvements compound: A new capability becomes available to every model the moment it ships in the CLI. The fixed cost of building the capability is amortised across the entire portfolio.
- Reasoning compounds: A reviewer, an on-call engineer, or a new joiner who looks at one project recognises the patterns in all of them. Operational reasoning is no longer a per-project skill; it is a team-wide one.
- Scaling compounds: Adding a model no longer adds proportional engineering load.

The hypothesis worth betting on is that these second-order effects matter more than the first. If the tool works as intended, every new model joins a standardised baseline instead of starting from a blank page; **every CLI update propagates across the portfolio at once; and every engineering improvement lands on every model rather than just one**. That is the outcome the investment is for, and the reason standardisation compounds over time.

## Final thoughts

The broader principle is worth extracting. **A template is a one-shot starting point; a CLI is a durable tool that continues to own the infrastructure it generates.** Every fix, every new capability, every updated default propagates across the portfolio on the next `update`. **Maintenance and improvements compound.**

The approach assumes a bounded number of projects, on the order of ten, not hundreds. At larger scale, the shared-code visibility argument inverts, and the right answer becomes a published package. Knowing that the architecture can evolve in that direction is part of the case for starting with a CLI.

For any team carrying the quiet tax described above, the useful exercise is simple: look at your ML delivery pipeline and separate what is genuinely differentiated from what is undifferentiated plumbing. The differentiated work is why your team exists. The plumbing is the tax, and it does not have to be paid model by model.

## Acknowledgements

Thanks to the Expedia Group engineers and scientists who provided their feedback, code, reviews, and design input to the CLI. Special thanks to our manager, Marco Rodrigues, for backing the initiative, and to [Fernando B. Pérez Maurera](https://medium.com/@FernandoBPerezM), who will lead the project going forward.

*Edited by Anantharaman Janakiraman from Expedia Group Technology editorial team*

[*Learn about life at Expedia Group*](https://careers.expediagroup.com/life/)
