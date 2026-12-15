---
title: "Why git blame is not enough to trace a production bug - Stack Overflow"
source: "Stack Overflow Engineering"
source_id: "stack-overflow-engineering"
category: "company"
url: "https://stackoverflow.blog/2026/12/07/why-git-blame-is-not-enough-to-trace-a-production-bug/"
author: ""
published: "2026-12-07"
fetched_at: "2026-12-15T06:08:00+00:00"
tags: []
---

# Why git blame is not enough to trace a production bug - Stack Overflow

_Original: https://stackoverflow.blog/2026/12/07/why-git-blame-is-not-enough-to-trace-a-production-bug/_

In November 2025, on the Stack Overflow podcast, Ryan Donovan asked: "So, the most important command of the future is gonna be git blame?" I hope not. The command shows who last changed a line, and that change is often not the one that caused the bug. To trace a production bug, you need the pull request that caused it, who or what wrote it, and who approved it.

His guest, Matias Madou, had just said it will be very important to know "who or what created the software". One command cannot tell you that. In [a 2026 study of about 2,100 bug fixes](https://arxiv.org/abs/2602.02934) with a recorded cause, git blame on the fixed lines returned 57% of those causes.

### **What git blame shows, and what it leaves out**

[Git's documentation](https://git-scm.com/docs/git-blame) describes git blame in one line: "Show what revision and author last modified each line of a file". The same page states a limit: "The report does not tell you anything about lines which have been deleted or replaced".

Run a code formatter over a file, and the formatter's commit becomes the last change to every line it rewrapped. Move a function, and the commit that moved it can take the place of the commit that wrote it.

Git has flags for these cases:

```
git blame -w -M -C --ignore-revs-file .git-blame-ignore-revs path/to/file
```

`-w` ignores changes in whitespace. `-M` and `-C` follow lines that were moved or copied, inside one file or from other files changed in the same commit. `--ignore-revs-file` skips the commits listed in a file, for example the commit of a formatter run. [GitHub's blame view](https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files) reads a file of that name from the root of the repository.

With these flags, blame skips cosmetic changes. The harder problem stays, and no flag fixes it.

### **The fixed line is often not the line that caused the bug**

A fix often changes a different line from the one that introduced the bug, and sometimes it changes no existing line at all. Niklas Risse and Marcel Böhme are researchers at the German institutes MPI-SP and CISPA. [Their 2026 paper on finding the commit that introduced a bug](https://arxiv.org/abs/2603.29378) gives a common case. A commit adds a function that fails to validate its inputs, and the fix adds the validation check. The faulty code is unchanged, so there is no changed line to trace back.

The study of about 2,100 fixes shows how common this is. Its authors, at Queen's University in Canada, took fixes from the Linux kernel and from open-source projects on GitHub and at Apache. For each fix, the developers themselves had recorded which change introduced the bug.

Most of the causes that blame missed were of 2 kinds. About 28% of all the causes were commits that blame did not return, earlier or later in the history. For 14%, the fix had only added new code, so there was nothing to run blame on.

Even a hit needs a person. Where the cause was in the blame results, more than a third of the cases returned several commits, and someone had to choose among them. All of these projects are open source, written in C or Java. A private codebase in another language may show different shares.

When blame has nothing to offer, Git has a second command, git bisect. It "uses a binary search algorithm to find which commit in your project's history introduced a bug", says [its documentation](https://git-scm.com/docs/git-bisect). You give it a version that works and one that fails, and it halves the range until one commit is left. It works only if you can show the bug on an old version.

### **How often is an automatic trace right?**

On Linux kernel fixes, the classic automatic method is right about half the time. A 2026 AI agent is right in about 3 cases in 4.

Researchers automated this trace in 2005. Śliwerski, Zimmermann and Zeller published a method that starts from a fix, takes the lines the fix deleted, and asks version control which commits last changed them. It is automated git blame. Most later methods build on it.

Risse and Böhme tested it again, on fixes from the Linux kernel. Since 2013, kernel developers have written the commit that introduced a bug into the fix itself, on a line that starts with "Fixes:". So for the kernel, the right answer is on record.

On a sample of 200 fixes, about half of the commits that the 2005 method named were real causes, and it found 60% of the causes on record. The method they call the state of the art before theirs, from 2025, adds an AI model that judges each candidate. About 65% of the commits it named were real causes, and it found 64% of the causes on record.

Then the 2 researchers built an agent on Claude Code that reads each fix and searches the candidate commits. Of the commits it named, 78% were real causes, and it found 76% of the causes on record. It beat all 8 methods they compared it with. A simpler version of the agent did slightly better.

So about 1 answer in 4 was still wrong, on a project whose developers record causes as a habit. The samples are small, between 75 and about 240 fixes each, and all the code is C, C++ or Java.

A fix tells you for certain which lines did not last. Which change caused the bug is a judgment, and these studies measure how often a program gets that judgment right. I think an automatic trace is good enough to show where fixes cluster, by repository or by kind of change. I would not name one change as the cause of one bug before a person has read it.

### **The commit on the main branch may not be the commit that was reviewed**

After a squash merge or a rebase merge, the commits on the main branch are new commits with new identifiers. [GitHub's documentation on merge methods](https://docs.github.com/en/pull-requests/reference/pull-request-merges) says that a squash merge "turns all commits in the pull request into one commit on the base branch". A rebase merge on GitHub, the same page says, "Always updates the committer information and creates new commit SHAs".

So blame on the main branch gives you a commit, and the review happened on the pull request. A squash commit stands for the whole pull request. If 2 people and an agent each pushed commits to it, the main branch no longer shows which of them added a line.

Your Git host keeps the link. On GitHub, [one API endpoint](https://docs.github.com/en/rest/commits/commits) "Lists the merged pull request that introduced the commit to the repository":

```
gh api repos/OWNER/REPO/commits/COMMIT_SHA/pulls
```

The pull request holds what the commit lacks: the discussion, the reviews, and who approved.

The other large hosts differ in the details. On GitLab, [a fast-forward merge without squashing](https://docs.gitlab.com/user/project/merge_requests/methods/) adds the commits of the source branch "directly to the target branch". On Azure DevOps, [a squash commit](https://learn.microsoft.com/en-us/azure/devops/repos/git/merging-with-squash?view=azure-devops) "doesn't have a reference to the topic branch". [GitLab](https://docs.gitlab.com/api/commits/), [Bitbucket](https://developer.atlassian.com/cloud/bitbucket/rest/api-group-pullrequests/) and [Azure DevOps](https://learn.microsoft.com/en-us/rest/api/azure/devops/git/pull-request-query/get?view=azure-devops-rest-7.1) each have an API call that goes from a commit to its pull request.

### **The author of a commit can now be an AI agent**

The author field of a commit no longer always names a person, because AI agents now commit under their own names.

On the podcast, Madou described how his company, Secure Code Warrior, trains developers who work with AI. A trainer shows them an AI answer and asks whether they would check it in. "This is going to be your code," [he said](https://stackoverflow.blog/2025/11/11/ai-code-means-more-critical-thinking-not-less/). "Your name at checkin is there. It's not gonna say GPT-3,4,5, whatever."

On responsibility, he is right. As a description of the commit record, his sentence no longer always holds. [GitHub's description of its Copilot agents](https://docs.github.com/en/copilot/responsible-use/agents) says: "The cloud agent's commits are authored by Copilot, with the human who started the task marked as the co-author."

Agents open pull requests in large numbers. [AIDev](https://arxiv.org/abs/2602.09185), a public data set from February 2026, holds more than 900,000 pull requests that AI coding agents produced on GitHub. The 5 agents are OpenAI Codex, Devin, GitHub Copilot, Cursor and Claude Code.

So a trace that stops at the author field can stop at a tool, or at 2 names. The same GitHub page says who has to act: "You should review all outputs generated by the agent thoroughly prior to merging." For an agent's pull request, the trace has to reach 2 people: the one who started the task and the one who approved the result.

### **Why the reviewer belongs in the trace**

The reviewer belongs in the trace because approving a change is a decision, and the pull request records who made it. On GitHub, [an approving review](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) "Signals that the changes are ready to merge." [Google's public guide to code review](https://google.github.io/eng-practices/review/reviewer/standard.html) goes further: "a reviewer has ownership and responsibility over the code they are reviewing." A trace that stops at the author leaves that decision out.

The strongest objection comes from the practice of blameless postmortems. [The chapter on postmortems in Google's book on site reliability engineering](https://sre.google/sre-book/postmortem-culture/) warns about "a culture of finger pointing and shaming". In such a culture, it says, "people will not bring issues to light for fear of punishment". A list of names next to bugs can look like exactly that.

I think the answer is in the same chapter: "You can't 'fix' people, but you can fix systems and processes". A code review is one of those processes, and the reviewer's name is how you find the review. Once you have it, you can see how large the change was and how long the review took. You can also see how many other pull requests were waiting for the same reviewer.

The name is in the trace to improve the next review. I would never use it to shame a person.

### **What to record after every production fix**

I would record it in 5 steps, after every production fix.

1. Run git blame on the lines the fix changed, with the flags that skip formatting commits and follow moved code. Treat each commit it returns as a candidate.
2. Go from each candidate commit to its pull request through your Git host, and read the pull request before you call it the cause. If the fix only added code, search the history of the file, or use git bisect.
3. Write down who or what wrote the change: a person, an agent, or an agent and the person who started its task.
4. Write down who approved it, and what the review looked like.
5. Record the cause in the fix itself, as the Linux kernel does with its "Fixes:" line. The person who fixes a bug often knows the cause, and the fix is the cheapest place to keep that knowledge.

By hand, each step takes time, for every fix, in every repository.

I led R&D teams for 20 years, and I founded [Aidealy](http://aidealy.ai/), which makes software that measures the work engineering teams ship. It measures how long merged code lasts in production with a method we developed ourselves, which combines several approaches and works across merge commits, squash merges and rebase merges. It connects each fix to the pull request that added the lines, its author and its approver, on GitHub, GitLab, Bitbucket and Azure DevOps.

With software or by hand, one step stays the same. It is my answer to Donovan's question about the most important command: open the pull request, and read it before anyone names a cause.

These articles are licensed under a Creative Commons Attribution-ShareAlike 4.0 International license.

creativecommons.org/licenses/by-sa/4.0/deed.en
