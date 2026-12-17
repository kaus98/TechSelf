---
title: "6 Lesser-Known Heroku CLI Commands You Probably Aren’t Using"
article: "6-lesser-known-heroku-cli-commands-you-probably-aren-t-using-2671d2c7.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/6-lesser-known-heroku-cli-commands/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:23:58+00:00"
---

# Summary: 6 Lesser-Known Heroku CLI Commands You Probably Aren’t Using

## Summary
The article highlights six lesser-known Heroku CLI commands designed to boost developer productivity by minimizing context switching away from the terminal. Key commands include `heroku config` for exporting environment variables, `heroku pg:ps` for tracking active database queries, and `heroku ps:exec` for secure live debugging. By utilizing these tools, engineers can significantly reduce workflow interruptions, allowing them to maintain focus on coding tasks.

## Key points
- **`heroku config`**: Prints active configuration variables as shell key-value pairs, allowing direct piping to `.env` files using `-s`.
- **`heroku pg:ps`**: Inspects the active Heroku Postgres replica to list currently executing queries, showing duration and process ID.
- **`heroku ps:exec`**: Establishes a secure SSH tunnel into a specific running dyno, enabling live inspection and debugging.
- **`heroku run:detached`**: Executes heavy tasks (like database migrations) in the background, decoupling the process from the local terminal session.
- **`heroku autocomplete`**: Configures native shell autocomplete to dynamically suggest commands, flags, and app names as the user types.
- **`heroku addons:open`**: Directly opens the web dashboard for a specific add-on (e.g., Papertrail) in the browser from the terminal.

## Why it matters
Software engineers and data practitioners should care because these commands allow them to perform complex operational tasks without leaving the terminal, drastically reducing cognitive load and improving engineering velocity.
