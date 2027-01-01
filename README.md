# Saydesk

**Speak, and your computer does it.** Say it, and your desktop does it. Saydesk opens apps, scrolls, clicks and types when you ask, by voice or text. It’s free and open source.

<img src="docs/screenshots/saydesk-setup.png" width="560" alt="The first setup screen, with a sound wave behind a sample request" />

> **This is an early version.** It passes its automated tests on Linux with simulated input. It hasn’t been tried on Windows or Mac yet. It can click and type on your computer, so watch what it does and keep **Stop** within reach.

## Install

There are no ready-made downloads yet. You need [Node.js 24](https://nodejs.org) and [Git](https://git-scm.com/downloads). Copy this project’s address from the **Code** button on GitHub, then run:

```sh
git clone <the address you copied> saydesk
cd saydesk
npm ci --ignore-scripts
npm start
```

| Your computer | Before you start |
| --- | --- |
| **Windows 10 or 11** | In PowerShell, type `npm.cmd` instead of `npm` |
| **Linux** | Install `xdotool`. On KDE Plasma, choose “Plasma (X11)” on the login screen |
| **Mac** | Allow the permissions that setup asks for |

Type `label Hello` in the bar and press Enter. A label appears on your screen.

**To speak instead of type**, install CMake and a C++ compiler, then run `npm run whisper` once.

[All steps for Windows, Linux and Mac, including how to build an installer](docs/install.md)

## What you can say

| Say | What happens | Needs an AI |
| --- | --- | --- |
| “Scroll down”, “next tab”, “zoom in” | Right away | No |
| “Open downloads”, “open calculator” | Opens it | No |
| “Take a screenshot” | Copies the screen | No |
| “Where do I turn on captions?” | Points to it | Yes |
| “Reply to Sam that I’m running late” | Writes it, then asks before sending | Yes |
| “Stop” | Stops everything | No |

Connect ChatGPT, an API key or your own server in **Settings → Your AI**. You can also turn on “Hey Saydesk” in **Settings → Voice**. [All commands](docs/commands.md)

## Your privacy

Speech becomes text on your computer by default. Built-in commands send nothing. Other requests send your words and a picture of your screen to the AI you chose. Saydesk asks before it sends, buys, deletes or shares something. [What leaves your computer](SECURITY.md)

## Publish your own builds

Set your GitHub repository in [app/project.js](app/project.js). Until then, Saydesk never looks for updates.

## Based on Opensky

Saydesk is a modified version of [Opensky](https://github.com/saadkamal/opensky) 0.9.22 by Saad Kamal and contributors. The desktop control, speech and AI connections come from there. The name, look, setup, website, wake phrase and update rules are different. It’s a separate project, and Opensky’s authors don’t endorse or support it.

The benchmarks, the files in `demo` and a few other documents were written for Opensky. They say so at the top.

[MIT license](LICENSE). Keep the copyright notice when you share it.
