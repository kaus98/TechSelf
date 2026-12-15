---
title: "How to use Claude Code in Zed with Docker Sandboxes"
source: "Docker Blog"
source_id: "docker-blog"
category: "company"
url: "https://www.docker.com/blog/docker-sandboxes-claude-code-in-zed/"
author: "@Docker"
published: "2026-12-07"
fetched_at: "2026-12-15T06:05:17+00:00"
tags: []
---

# How to use Claude Code in Zed with Docker Sandboxes

_Original: https://www.docker.com/blog/docker-sandboxes-claude-code-in-zed/_

Zed is great. I use it every day to write and review code, and its Agent panel lets me hand tasks to Claude Code without leaving the editor.

But I want an element of isolation for those agent sessions. I let agents run Docker commands all the time, and I don’t like them doing it against my host Docker, right next to my files and credentials.

Doing that manually is challenging. Running the agent in a plain container means mounting the Docker socket, which hands it my host Docker anyway. Setting up a separate VM for every project is slow and easy to get wrong.

Now, with [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/), that changes. Docker Sandboxes gives each agent session, no matter which agent, a microVM with its own Docker daemon. The agent can build and run applications, but only inside the sandbox, with only the folder I mount and only the network hosts I allow.

And I don’t have to learn anything new, because it integrates easily with Zed. Zed connects to coding agents through the [Agent Client Protocol](https://agentclientprotocol.com) (ACP), and any command that speaks ACP can be an agent in Zed. So I create a sandbox with Docker’s Claude ACP kit and add `sbx exec -i <sandbox> claude-agent-acp` as a custom agent. Zed’s agent panel works the same as before, but with Docker Sandboxes, Claude Code now runs inside a microVM.

That matters because I can let the agent work without approving every command, knowing that whatever it does stays inside the sandbox and never touches my machine.

I’m a Docker Captain. I set this up on macOS with sbx v0.51.0 and the current Zed release, and every command and output below is from that run, including the two things that didn’t work the first time.

## **Key takeaways**

- You can run Claude Code from Zed inside a Docker Sandbox by adding sbx exec -i <sandbox> claude-agent-acp as a custom agent server.
- The agent gets its own Docker daemon inside a microVM, so the images and containers it builds never touch your machine.
- The sandbox blocks all network access by default. You allow only the hosts the agent needs, such as claude.ai to sign in and Docker Hub to pull images.
- The setup is one sbx create, two policy rules, one sign-in and a few lines of Zed settings.

### **What you need**

You need the sbx CLI, Zed, and a Claude account. Docker Desktop isn’t required, because sbx runs sandboxes on its own. On macOS, install both with Homebrew:

```
$ brew install docker/tap/sbx
```

```
$ brew install --cask zed
```

On Windows, install sbx with `winget install Docker.sbx`.

## 1. Create a sandbox with the ACP kit

Docker publishes a kit, [sbx/claude-acp](https://hub.docker.com/r/sbx/claude-acp), that adds Claude Code’s ACP adapter to the built-in `claude` sandbox. Create a project folder and a sandbox for it:

```
$ mkdir -p ~/Dev/zed-sbx-demo && cd ~/Dev/zed-sbx-demo && git init
```

```
$ sbx create --kit docker.io/sbx/claude-acp:latest \
    --name zed-demo claude ~/Dev/zed-sbx-demo
  ✓ Created sandbox zed-demo
```

```
$ sbx ls
SANDBOX    AGENT    STATUS
zed-demo   claude   ● running
```

sbx mounts the folder at the same absolute path inside the sandbox, so the agent edits your real files and you can watch the changes in Zed. Docker, packages and anything else the agent installs stay inside the microVM.

## 2. Open only the network the agent needs

The kit ships with a deny-all network policy that allows eight hosts, mostly Anthropic’s API endpoints. You can check what’s open with `sbx policy ls zed-demo`. That default blocked two things I needed: signing in with my Claude account and pulling base images from Docker Hub. A request to a blocked host fails with a message like this:

```
Approval required for registry-1.docker.io:443.
```

Allow those hosts for this sandbox only:

```
$ sbx policy allow network "claude.ai,console.anthropic.com" \
    --sandbox zed-demo
```

```
$ sbx policy allow network \
    "registry-1.docker.io,auth.docker.io,production.cloudfront.docker.com" \
    --sandbox zed-demo
```

The rules are scoped to `zed-demo`, so your other sandboxes keep their own policy.

## 3. Sign in once

Start Claude Code in the sandbox, run `/login`, finish in your browser, then type `/exit`:

```
$ sbx run --name zed-demo
```

If your browser opens on a blank page, copy the login URL from the terminal and open it yourself. Then confirm the sandbox is signed in:

```
$ sbx exec zed-demo claude auth status
  "loggedIn": true,
  "authMethod": "claude.ai",
```

## 4. Add the sandbox to Zed as an agent

Open Zed’s settings with `cmd + ,` and add a custom agent server:

```
{
  "agent_servers": {
    "Claude (Docker Sandbox)": {
      "type": "custom",
      "command": "/opt/homebrew/bin/sbx",
      "args": ["exec", "-i", "zed-demo", "claude-agent-acp"]
    }
  }
}
```

Use the full path to sbx, which `which sbx` prints, because Zed doesn’t always inherit your shell’s PATH. Pass `-i` and leave out `-t`. ACP runs over plain stdin and stdout, and a TTY corrupts the stream. The adapter binary is `claude-agent-acp`, and it’s already on the sandbox’s PATH.

## 5. Run a task from Zed

Open the folder in Zed and open the Agent panel. Start a new thread with the **+** in the panel’s top bar and pick **Claude (Docker Sandbox)**. The message box changes to “Message Claude (Docker Sandbox)”, which is how you know Zed is talking to the sandbox and not its built-in agent. The **+** in the left sidebar only chooses a branch, which confused me for a minute.

![image1 1](https://www.docker.com/app/uploads/2026/12/image1-1.png)

The demo folder holds a small Node.js server that replies “hello from the sandbox” on port 3000, and a Dockerfile based on `node:22-alpine`. I gave the agent this task:

*Build a Docker image from this folder as hello-sbx2, run it on port 3001, and curl it.*

The agent read both files and ran the whole thing in one terminal call:

```
$ docker build -t hello-sbx2 . 2>&1 | tail -5 \
    && docker run -d --name hello-sbx2 -p 3001:3000 hello-sbx2 \
    && sleep 2 && curl -s http://localhost:3001
#8 naming to docker.io/library/hello-sbx2:latest done
#8 unpacking to docker.io/library/hello-sbx2:latest done
#8 DONE 0.0s
816f240e88ebcc720acf82f666a236fb401a939b90a712ca12ad0f0775a841e1
hello from the sandbox
```

![image2](https://www.docker.com/app/uploads/2026/12/image2.png)

*Zed’s agent panel running Claude Code inside the zed-demo sandbox.*

The thread started in Bypass permissions mode, so the agent [ran commands without asking me](https://www.docker.com/blog/what-is-yolo-mode/) each time. On my laptop that would make me nervous. Inside a sandbox, it’s exactly what I want.

## 6. The containers never touched my machine

The agent’s `docker` commands went to the sandbox’s own Docker daemon. Running `docker ps` in both places shows the difference:

```
$ docker ps
IMAGE     STATUS    PORTS     NAMES
```

```
$ sbx exec zed-demo docker ps
IMAGE        STATUS              PORTS                    NAMES
hello-sbx2   Up About a minute   0.0.0.0:3001->3000/tcp   hello-sbx2
```

My host had nothing running. The image, the container and the build cache all live inside the sandbox, and `sbx rm zed-demo` removes them along with it.

![image4](https://www.docker.com/app/uploads/2026/12/image4.png)

To open the app in your browser, publish the sandbox port to the host:

```
$ sbx port publish zed-demo 3001:3001
Published 127.0.0.1:3001 -> 3001/tcp4
```

```
$ curl localhost:3001
hello from the sandbox
```

![image3](https://www.docker.com/app/uploads/2026/12/image3.png)

## 7. Try it with your own project

Swap the demo folder for a real repository and give the agent a task that needs real tools, such as running the test suite, building an image or starting a database for integration tests. That’s where the sandbox helps most, because you can let the agent work without watching every command. The same setup works with other ACP agents. Docker also publishes [sbx/codex-acp](https://hub.docker.com/r/sbx/codex-acp) for Codex.

Check out the [Docker Sandboxes documentation](https://docs.docker.com/ai/sandboxes/) to learn about policies, kits and secrets, and [try Docker Sandboxes](https://docs.docker.com/ai/sandboxes/get-started/) to isolate your own agents. **For a limited time, [get $250 in cloud sandboxing credit](https://www.docker.com/c/sbx-promo/).**

## Frequently asked questions

### Does Claude Code edit my real files in this setup?

Yes. sbx mounts your project folder at the same path inside the sandbox, so files the agent creates or changes show up in your project and in Zed right away. Other folders on your machine aren’t mounted.

### How do I know Zed is using Docker Sandboxes and not its built-in agent?

The message box in the Agent panel says “Message Claude (Docker Sandbox)” when the thread runs in the sandbox, and “Message the Zed Agent” when it uses Zed’s built-in agent. You can also run `sbx exec <sandbox> docker ps`. Containers the agent starts show up there, not in `docker ps` on your machine.

### Why are Claude sign-in or Docker Hub pulls blocked in my sandbox?

The ACP kit starts with a deny-all network policy that allows only a few hosts, mostly Anthropic and Claude services. Claude sign-in and Docker Hub aren’t on that list, so requests to them fail with “Approval required for <host>”. Allow `claude.ai` and `console.anthropic.com` for sign-in, and `registry-1.docker.io`, `auth.docker.io` and `production.cloudfront.docker.com` for image pulls, with `sbx policy allow network`. Run `sbx policy ls <sandbox>` to see what your sandbox can reach.

### How does Zed talk to an agent inside Docker Sandboxes?

Over the Agent Client Protocol, which is JSON-RPC on stdin and stdout. Zed starts the command from your settings as a child process, and `sbx exec -i` connects that process’s stdin and stdout to `claude-agent-acp` inside the sandbox. Keep `-i` and leave out `-t`. The kit’s docs say not to allocate a TTY, because ACP expects a plain stream.

### Is the agent using my host’s Docker daemon?

No. Each sandbox runs its own Docker Engine inside the microVM. `sbx exec <sandbox> docker version` reports that engine even when Docker Desktop isn’t running on your machine, and images the agent builds show up in `sbx exec <sandbox> docker images`, not in `docker images` on your host.
