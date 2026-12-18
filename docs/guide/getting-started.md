# Getting started

MCToolKit is a Minecraft world toolkit written in Rust. It works on **saved worlds**, not inside a running game or on a server.

1. [Download](/download) the latest release (the page picks the build for your system) and run `MCToolKit`.
2. Back up the world you want to work on, and close it in the game.
3. Pick a tool.

| Tool | What you can do |
|---|---|
| [Converter](/guide/converter) | Move a world between Java, Bedrock and Legacy Console |
| [World Explorer](/guide/world-explorer) | See and change a world in 3D or on a flat map |
| [Prune](/guide/prune) | Remove chunks, or keep only some |
| [NBT and GRF editors](/guide/editors) | Edit data files and console game rules |
| [AI (MCP)](/guide/ai) | Let an AI app use all of the above |

Press `?` in the app to list its shortcuts. They can be changed in **Settings → Keyboard Shortcuts**.

While you work, the app can show on your Discord profile what you are doing (the kind of work and the edition, never a world's name). It is on by default, and **Settings → Discord Rich Presence** turns it off.

## Where things are stored

Settings are under `%APPDATA%\MCToolKit` (`~/.config/MCToolKit` elsewhere). Working copies and unsaved conversion results are removed after a week.

## Languages

The app ships with US English and follows the system language when a translation exists. To add one, copy `crates/mctk-gui/lang/en_US.json` to `<code>.json`, translate the values (keep the keys and `{placeholders}`), add a line to `LANGUAGES` in `crates/mctk-gui/src/i18n.rs`, and run `cargo test -p mctk-gui i18n`.
