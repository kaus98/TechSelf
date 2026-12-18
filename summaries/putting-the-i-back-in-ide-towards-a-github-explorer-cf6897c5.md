---
title: "Putting the I back in IDE: Towards a Github Explorer"
article: "putting-the-i-back-in-ide-towards-a-github-explorer-cf6897c5.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/putting-the-i-back-in-ide-towards-a-github-explorer/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:35:02+00:00"
---

# Summary: Putting the I back in IDE: Towards a Github Explorer

## Summary
The article describes a workflow, implemented at Jane Street using "Feature Explorer," that integrates code review and development directly into the editor, moving beyond the inconvenience of browser-based reviews. This system allows engineers to view a global overview of all branches and pull requests and immediately dive into editing any file within a feature's sandbox. This seamless integration effectively blends the concepts of Git revision control, file system navigation, and editor functionality, allowing engineers to think in terms of "features" rather than disparate repositories and branches.

## Key points
- **Sandboxed Directories:** Every branch of every repository gets its own sandboxed directory, persisting revision history and build artifacts.
- **Global View:** Engineers can view a global list of all branches and assigned pull requests (called "features") from one central location.
- **Seamless Review:** Code review happens entirely within the editor, allowing users to approve, edit, and comment on diffs with minimal keystrokes.
- **Workflow Integration:** The system blends Git-esque checkout, file system `cd`, and editor loading into a single, fluid experience.
- **Feature Lifecycle:** Features progress through states: private work-in-progress, under review (yellow), ready to release (green), and failing build (red).
- **Implementation Stack:** The system is built using Mercurial (for revision control), Iron (the code review system written in OCaml), and Feature Explorer (the UI built on Emacs).
- **Workspace Management:** Workspaces are managed by creating distinct directories (`~/workspaces/REPO/BRANCH/+share+/`) that point to a central repository clone.
- **Context Switching:** Users can switch contexts (e.g., from their feature to a coworker's PR in another repo) without leaving the editor.

## Why it matters
Software engineers and data practitioners should care because this workflow drastically reduces context switching overhead, enabling deeper engagement with code during reviews and development. It shifts the mental model from managing repository/branch/directory states to focusing purely on the unit of functionality—the feature.
