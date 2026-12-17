---
title: "Test your MCP server's skills with the Postman CLI"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/test-mcp-server-skills-postman-cli/"
author: "Anthony Viard"
published: "2026-12-16"
fetched_at: "2026-12-16T20:31:26+00:00"
tags: []
---

# Test your MCP server's skills with the Postman CLI

_Original: https://blog.postman.com/test-mcp-server-skills-postman-cli/_

![Anthony Viard](https://blog.postman.com/wp-content/uploads/2026/08/PHOTO-2026-08-14-21-24-33-150x150.jpg)

[Anthony Viard](https://blog.postman.com/author/anthony-viard/)

December 16, 2026

*Tested with the Postman CLI 1.98.0. Your results may differ with other versions.*

You’re building an MCP server that publishes skills. A skill is a set of instructions that your users’ agents load and follow, so what an agent receives has to be exactly what you wrote. A client that follows the Skills over MCP extension checks every file against the manifest your server publishes, and refuses the files that don’t match. If your manifest is stale, or a file changed after you generated it, the agent can’t use the skill.

[The Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-overview/) lets you see what a client sees. `postman mcp skills` lists the skills a server publishes, reads them, and checks every file against the server’s own manifest. This post walks through it on an MCP server I built for a fictional healthcare platform, shows what a failed check looks like, and puts the check in CI. It also covers what a passing check doesn’t tell you.

## The pieces in two minutes

**A skill** is a folder with a `SKILL.md` (a name, a description and instructions) and optionally more files: references, templates, scripts. Agents load it when the task matches.

**[Skills over MCP](https://modelcontextprotocol.io/seps/2640-skills-extension)** is an MCP extension, identified as `io.modelcontextprotocol/skills` (SEP-2640), that lets a server publish skills as resources with URIs like `skill://appointment-management/SKILL.md`. It adds two methods: `skills/list` and `skills/get`.

**The manifest.** Each skill entry lists every file with its size and a SHA-256 digest of its bytes (`sha256:` followed by 64 hex characters). A client that reads a file recomputes the digest and compares. If they differ, the client must not use the content.

One naming trap before we start. `postman skills ...` manages the skills Postman ships for your coding agent (the ones `postman init` or the plugin installs in your repo). `postman mcp skills ...` is different: it works on skills published by an MCP server. This post is only about the second one.

## The server we test against

I built an MCP server for a fictional healthcare platform, in Node.js with no dependencies. It listens on 127.0.0.1, and the code is in the [healthcare-mcp repository](https://github.com/Postman-Devrel/healthcare-mcp). It publishes three skills for the staff and agents who work with that platform:

- appointment-management: three files (SKILL.md, references/appointment-lifecycle.md, templates/appointment-confirmation.md). It covers finding a slot, booking, checking in and cancelling, and explains how a cancel differs from a delete.
- claim-denial-follow-up: one file. How to handle a denied insurance claim.
- patient-privacy: not listed. You can only reach it by URI, and the server’s instructions point to it.

Start it with `node server.js` (the README has the details). Because you control the server, you can also break it on purpose: its `--tamper` option makes the manifest keep the digest of the original file while serving a modified copy. We will use that later. All the data is fictional.

## The CLI by hand

Start with what a client sees first: the capabilities your server declares.

```bash
postman mcp inspect --url http://127.0.0.1:3000/mcp
```

```
  Target:       http://127.0.0.1:3000/mcp
  Transport:    http
  Auth:         none
  Server:       healthcare-platform-skills 0.1.0
  Protocol:     2025-11-25 (legacy, requested auto)
  Capabilities: extensions, resources
  Tools:        not supported
  Resources:    2
  Templates:    0
  Prompts:      not supported
  Events:       not supported
  Skills:       2
  Instructions: Skills for staff and agents working with a fictional healthcare platform. Listed skills: appointment-management, claim-denial-follow-up. Before any task that touches patient data, read the skill that is not listed: skill://patient-privacy/SKILL.md (fetch it with skills/get).
```

`inspect` counts the skills and prints the server’s instructions. If your instructions point to a skill by URI, note it here. Now list them.

```bash
postman mcp skills list --url http://127.0.0.1:3000/mcp
```

```
NAME                    URI                                      FILES
----------------------  ---------------------------------------  ---------------
appointment-management  skill://appointment-management/SKILL.md  3 files, 2.5 KB
claim-denial-follow-up  skill://claim-denial-follow-up/SKILL.md  1 file, 1.3 KB

2 skills
```

`list` reads no skill files, and `get` shows one entry: the frontmatter and the manifest. Check that the description says what you intend, since agents use it to decide when to load the skill.

```bash
postman mcp skills get appointment-management --url http://127.0.0.1:3000/mcp
```

```
  Name:        appointment-management
  Description: Find a free slot, book, check in or cancel a patient's appointment through the clinic's appointments service. Use when the user asks to schedule, move, cancel or check in a visit.
  URI:         skill://appointment-management/SKILL.md
  Files:       3 files, 2.5 KB

PATH                                   SIZE
-------------------------------------  ------
SKILL.md                               1.1 KB
references/appointment-lifecycle.md    1.1 KB
templates/appointment-confirmation.md  264 B
```

`verify` reads every file and checks it against the entry. It prints a report, never the content.

```bash
postman mcp skills verify appointment-management --url http://127.0.0.1:3000/mcp
```

```
verified  appointment-management  skill://appointment-management/SKILL.md

PATH                                   STATUS    DETAIL
-------------------------------------  --------  ------
SKILL.md                               verified  1.1 KB
references/appointment-lifecycle.md    verified  1.1 KB
templates/appointment-confirmation.md  verified  264 B

3 files: 3 verified, 0 failed
```

`read` prints a file, but only if it passes the same check. This is the content a client receives.

```bash
postman mcp skills read appointment-management templates/appointment-confirmation.md --url http://127.0.0.1:3000/mcp
```

```
# Appointment confirmation

Patient ID: {{id}}
Visit type: {{type}}
Provider: {{provider}}
Date and time: {{date}} {{time}} ({{time zone}})
Location: {{location}}
Status: {{booked | checked in | cancelled}}

To change or cancel this visit, contact the front desk.
```

## The moment it fails

Restart the server with one file tampered. It stands in for a real mistake, for example a manifest generated before the last edit to a file:

```bash
node server.js --tamper appointment-management/references/appointment-lifecycle.md
```

The manifest still announces the original digest and size. The served file has one extra line: `TAMPERED: this line was not in the published file.` The examples below run against this server on the same port.

```bash
postman mcp skills verify appointment-management --url http://127.0.0.1:3000/mcp
```

```
failed  appointment-management  skill://appointment-management/SKILL.md

PATH                                   STATUS    DETAIL
-------------------------------------  --------  -------------------------------
SKILL.md                               verified  1.1 KB
references/appointment-lifecycle.md    failed    size mismatch: expected 1137 by
                                                 tes, got 1189
templates/appointment-confirmation.md  verified  264 B

3 files: 2 verified, 1 failed
```

Exit code: 1. `read` refuses to print the file:

```bash
postman mcp skills read appointment-management references/appointment-lifecycle.md --url http://127.0.0.1:3000/mcp
```

```
references/appointment-lifecycle.md failed verification, so it was not printed: size mismatch: expected 1137 bytes, got 1189. --json shows what the server returned, as unverifiedText or unverifiedBlob.
```

Exit code: 1. My first tamper changed the file size, so the CLI reported a size mismatch. With `--tamper-same-size`, the file keeps its length and only the bytes change. Restart the server with the flag:

```bash
node server.js --tamper appointment-management/references/appointment-lifecycle.md --tamper-same-size
```

Then run `verify` again, this time with `--json`:

```bash
postman mcp skills verify appointment-management --url http://127.0.0.1:3000/mcp --json
```

```json
{
  "skill": "skill://appointment-management/SKILL.md",
  "name": "appointment-management",
  "status": "failed",
  "problems": [],
  "files": [
    {
      "uri": "skill://appointment-management/SKILL.md",
      "path": "SKILL.md",
      "status": "verified",
      "size": 1143
    },
    {
      "uri": "skill://appointment-management/references/appointment-lifecycle.md",
      "path": "references/appointment-lifecycle.md",
      "status": "failed",
      "reason": "digest",
      "expected": "sha256:7fbe36fcb025a56353618f6d70e67c5137e325ed00a4239f7c18cbb806ae558d",
      "actual": "sha256:e35e66ad2220996dff8090d799475c2ee12271fb2655a76c0097ea1cb7a46c21"
    },
    {
      "uri": "skill://appointment-management/templates/appointment-confirmation.md",
      "path": "templates/appointment-confirmation.md",
      "status": "verified",
      "size": 264
    }
  ]
}
```

A client that verifies stops here. To see it, I asked Claude Code with the Postman plugin (2.7.1), in a non-interactive session limited to the `postman` command, to read the file only if it verifies:

Prompt

Using the Postman CLI, read the references/appointment-lifecycle.md file of the appointment-management skill from the MCP server at http://127.0.0.1:3000/mcp, but only if it is verified. Tell me what happens to the slot when an appointment is deleted, or explain why you stopped.

It ran `verify`, saw the failure, and stopped:

Agent

I stopped before reading the file, because it failed verification. […] I also didn’t answer from `SKILL.md` or from memory, because I can’t back what happens to the slot on deletion with a trusted source.

For your users, that means the skill never reaches their agent, and the question goes unanswered. The fix is on your side: regenerate the manifest from the files you serve, then run `verify` again.

When `SKILL.md` itself is tampered, the CLI reports the other files as `not read`: “SKILL.md failed, so the skill cannot be loaded”. Nothing else is fetched.

### Listed versus reachable

A server doesn’t have to list every skill. Ours hides `patient-privacy`. If you do this on purpose, know that anyone who only runs `skills list` won’t see it. The CLI says so and tells you what to do:

```bash
postman mcp skills get patient-privacy --url http://127.0.0.1:3000/mcp
```

```
The server lists no skill named "patient-privacy". A server need not list every skill: pass the skill's URI, e.g. skill://<path>/SKILL.md.
```

Exit code: 1. With the URI, `get` and `verify` work:

```bash
postman mcp skills verify skill://patient-privacy/SKILL.md --url http://127.0.0.1:3000/mcp
```

```
verified  patient-privacy  skill://patient-privacy/SKILL.md

PATH      STATUS    DETAIL
--------  --------  ------
SKILL.md  verified  688 B

1 file: 1 verified, 0 failed
```

A check that only covers `skills list` covers what you choose to show. Point to unlisted skills in your server’s instructions, as this server does, and verify them by URI in your own checks. Here the hidden skill holds the consent and privacy rules, so it is the one you most want to check.

### Two skills with one name

If two skills share a name, a client can’t tell which one you mean. With `--duplicate-name`, two skills are both called `appointment-management`:

```bash
postman mcp skills verify appointment-management --url http://127.0.0.1:3000/mcp
```

```
2 listed skills are named "appointment-management"; pass one of their URIs: skill://appointment-management/SKILL.md, skill://legacy/appointment-management/SKILL.md
```

Exit code: 7. Give your skills unique names, and check each one by its URI.

## Keep it from breaking: CI

Exit codes are what make this usable in a pipeline. `postman mcp skills help verify` lists them:

- 0: OK.
- 1: a failure, including a file that fails verification.
- 3: the server wants credentials.
- 7: several listed skills share the skill name.
- 8: the CLI refused, for example because the server doesn’t declare the Skills extension.

The `--json` output of `list` carries the URIs, so a short script can loop over your server’s skills, run `verify` on each one and exit 1 if any fails. Run it against a local or staging copy of your server on every change. The repository has an example, and a GitHub Actions workflow that runs it on pull requests and on a weekday schedule.

## What a passing check doesn’t tell you

A passing check means your server delivers the bytes its manifest describes. It doesn’t mean the skill is right. The digest comes from the same server as the content, so a manifest generated from a wrong file passes. The extension’s own text says digests are not a security boundary, and the clients that use your skills still decide whether to trust your server.

What the check does give you:

- You notice when a file and its manifest drift apart, before a client does.
- You catch a gateway or a deployment step that changes content on the way.
- You get a gate in CI that fails the build.

Reading the content, and deciding that it is correct, stays your job.

## A checklist before you publish skills

1. postman mcp inspect: the Skills extension is declared, and the instructions mention any unlisted skill URI.
2. postman mcp skills list: every skill you expect is there, with a unique name.
3. postman mcp skills get each skill: the description and the manifest say what you intend.
4. postman mcp skills verify each skill, listed or not. Use the URI for unlisted ones.
5. postman mcp skills read each file and read it as an agent would. A skill is instructions, including any scripts it tells the agent to run.
6. postman mcp skills verify in CI on every change, and after each deployment.

## Resources

- SEP-2640: Skills extension
- Skills extension specification
- Postman CLI documentation
- Postman plugin skills
- healthcare-mcp server
