# Install Saydesk

There are no ready-made downloads yet. You get the source code, start the app from it and, if you like, build your own installer. Saydesk is an early version. It has been started on Linux, and its Windows and Mac versions haven’t been tried yet.

[Windows](#windows) · [Linux](#linux) · [Mac](#mac) · [First steps](#first-steps) · [If something goes wrong](#if-something-goes-wrong) · [Remove it](#remove-it)

## Get the code

Install [Node.js 24](https://nodejs.org) and [Git](https://git-scm.com/downloads). Then open a terminal:

```sh
git clone https://github.com/garvbhanot990-source/saydesk.git
cd saydesk
```

You can also open [the project on GitHub](https://github.com/garvbhanot990-source/saydesk), press **Code → Download ZIP**, unpack it and open a terminal in that folder.

## Windows

You need 64-bit Windows 10 or 11.

1. In PowerShell, in the project folder, run:

   ```powershell
   npm.cmd ci --ignore-scripts
   npm.cmd start
   ```

   You can now type commands.

2. To speak, install [CMake](https://cmake.org/download/) and [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/#build-tools-for-visual-studio-2022) with **Desktop development with C++**. Open a new PowerShell window in the project folder, then run this once:

   ```powershell
   npm.cmd run whisper
   npm.cmd start
   ```

### Build a Windows installer

Do step 2 first, then run:

```powershell
npm.cmd run dist -- --publish never
```

Open the file ending in `Setup.exe` in the `dist` folder. It installs Saydesk for your user, without administrator rights.

The installer isn’t signed, so Windows may show “Windows protected your PC”. Only continue with a file you built yourself or got from someone you trust. Smart App Control can block it completely. In that case, start Saydesk from the source code.

## Linux

Saydesk works on X11, GNOME and Hyprland. **On KDE Plasma, log out and choose “Plasma (X11)” on the login screen.** KDE on Wayland isn’t supported.

1. Install the tools. On Debian and Ubuntu with X11:

   ```sh
   sudo apt install xdotool at-spi2-core python3-dbus python3-xlib
   ```

   For GNOME on Wayland, Hyprland and other distributions, see [Linux and Omarchy](linux.md#1-install-the-desktop-tools).

2. In the project folder, run:

   ```sh
   npm ci --ignore-scripts
   npm start
   ```

   You can now type commands.

3. To speak, build the speech program once:

   ```sh
   sudo apt install git cmake g++ binutils
   npm run whisper
   npm start
   ```

### Build a Linux package

After step 3, run `npm run dist:linux`. The `dist` folder then has an AppImage and a tar.gz archive. They run on systems as new as yours or newer.

## Mac

1. In the project folder, run:

   ```sh
   npm ci --ignore-scripts
   npm start
   ```

   Allow Accessibility, Screen Recording and the microphone when setup asks.

2. To speak, install [CMake](https://cmake.org/download/) and Apple’s tools, then build the speech program once:

   ```sh
   xcode-select --install
   npm run whisper
   npm start
   ```

## First steps

1. Type `label Hello` in the bar and press Enter. A label appears on your screen.
2. Press the microphone and say “Scroll down”.
3. To ask for more than the [built-in commands](commands.md), connect an AI in **Settings → Your AI**. An online AI gets your words and pictures of your screen.
4. Turn on **Hey Saydesk** in **Settings → Voice** if you want to start by speaking.

**Stop** in the bar or tray ends everything. Keep private windows closed while an AI is working.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `npm` isn’t found | Install Node.js 24, then open a new terminal |
| PowerShell says running scripts is disabled | Type `npm.cmd` instead of `npm` |
| Voice isn’t there, or can’t start | Build the speech program with `npm run whisper`, then restart Saydesk |
| `cmake is required` | Install the tools listed for your system, then open a new terminal |
| Typing works in the bar, but nothing is clicked on Linux | Check that you use a [supported session](linux.md) and that `xdotool` is installed |

## Update it

Saydesk doesn’t look for updates yet. In the project folder, run `git pull`, then `npm ci --ignore-scripts` and `npm start`.

## Remove it

If you used an installer on Windows, remove Saydesk in **Settings → Apps**. Otherwise quit Saydesk and delete the project folder.
