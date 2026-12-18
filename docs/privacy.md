---
title: Privacy Policy
---

# Privacy Policy

*Last updated: 18 December 2026*

MCToolKit is a program that runs on your own computer, on your own files. It has no accounts, no analytics and no server of ours. This page says what it does with your information, which is very little.

## What stays on your computer

- **Your worlds and files.** MCToolKit reads and edits the worlds you open, on your computer. They are never uploaded by the app.
- **Settings.** Your choices (language, theme, folders, key bindings and so on) are kept in `%APPDATA%\MCToolKit` (`~/.config/MCToolKit` on Linux and macOS).
- **Backups and working copies.** Copies made before saving, and temporary conversion files, are kept in your own folders. Temporary files are removed after about a week.
- **Crash notes.** If the app closes unexpectedly it writes a short log on your computer. It is not sent anywhere.

We do not collect, receive or store any of this.

## What the app contacts on the internet

The app only makes these requests, each to fetch something. None carries your worlds, your name or an identifier of yours.

| To | Why |
|---|---|
| GitHub (`api.github.com`, `github.com`, `raw.githubusercontent.com`) | Check for a newer release (**Settings → Check for Updates on Startup** turns this off), download an update you accept, and fetch updated block and item tables |
| `assets.mcasset.cloud` | Download the game's textures and models that the 3D view draws with, once per game version |
| Mojang (`sessionserver.mojang.com`) | Look up a player's name from the player's UUID, so the lists show names. Only the UUID is sent. |

These services see your IP address as any website does, and have their own privacy policies. We do not run them and cannot see their logs.

The app never reads Minecraft launcher account or sign-in files.

## Discord Rich Presence

If the Discord app is running on your computer, MCToolKit can show on your Discord profile what you are doing (for example "Exploring a world" with "Java Edition") and how long the app has been open. It talks to the Discord app on your own computer, which shares it on your profile as Discord does for any game or program. It never includes a world's name, a file path or a player. Turn it off in **Settings → Discord Rich Presence**; the status is cleared. Discord's own policies apply to what Discord does with it.

## AI assistants (MCP)

MCToolKit can run as an MCP server so an AI app you choose can use it. This is off unless you set it up. Whatever the AI reads from a world (signs, books, names, blocks) is sent to that AI app, under that app's own terms and privacy policy. The connection with the running window is only on your own computer, protected by a token kept in your settings folder.

## Children

MCToolKit does not collect personal information from anyone, including children.

## Changes

If this changes, the new version will be on this page with a new date.

## Contact

Questions or concerns: ask on [Discord](https://discord.gg/wC6zC93fTS) or open an issue on [GitHub](https://github.com/TwoPlayz/MCToolKit/issues).
