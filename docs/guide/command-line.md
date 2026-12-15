# Command line

`mctk` covers the same conversions as the app (every route, option and save setting), pruning, and NBT and game rule editing. The World Explorer is in the app only.

## Commands

| Command | Purpose |
|---|---|
| `mctk convert <route>` | Convert a world into a new folder |
| `mctk prune <edition> <world> <out>` | Write a pruned copy |
| `mctk nbt dump/get/set/remove/rename/keys` | Read and edit NBT, console entries, Bedrock records and `.grf` |
| `mctk world info/block` | Inspect a Java world |
| `mctk region list/dump` | Inspect Java region files |
| `mctk bedrock info/rewrite` | Inspect a Bedrock world or rewrite it with a compacted database |
| `mctk console ...` | Inspect, extract, convert and sign console saves |

Routes: `java-to-java`, `java-to-bedrock`, `java-to-console`, `bedrock-to-java`, `bedrock-to-bedrock`, `bedrock-to-console`, `console-to-java`, `console-to-bedrock`, `console-to-console`.

`mctk convert <route> --help` lists a route's options.

## Examples

```powershell
mctk convert java-to-bedrock "New World" out-bedrock --mcworld
```

```powershell
mctk convert bedrock-to-java "My World.mcworld" out-java
```

```powershell
mctk convert console-to-java savegame.dat out-java --java-version 1.21.1
```

```powershell
mctk convert java-to-console "New World" out-ps3 --platform ps3 --account-id 0123456789abcdef
```

```powershell
mctk convert java-to-bedrock "New World" out --list-replacements
```

```powershell
mctk world info "path/to/world"
```

## Common conversion options

| Option | Meaning |
|---|---|
| `--java-version`, `--bedrock-version` | Version written (default: newest) |
| `--no-overworld`, `--no-nether`, `--no-end` | Leave out a dimension |
| `--no-entities`, `--no-block-entities` | Leave out mobs and items, or empty containers and signs |
| `--keep-partial` | Keep chunks the game had not finished generating |
| `--depth clip-bedrock\|clip\|raise` | What to do below y 0 when the target starts there |
| `--game-mode`, `--difficulty` | Override the source's |
| `--center-spawn`, `--center X,Z` | Move the world |
| `--java-uuid` | Make a Bedrock player's inventory and pets yours |
| `--replace FROM=TO` | Replace a block the target cannot hold (`air` and `keep` are allowed) |

## Console tools

| Command | Purpose |
|---|---|
| `console info` | Platform, files and chunk counts |
| `console extract` | Write every file in the save archive to a folder |
| `console sign-ps3` | Write a signed PS3 save folder around a save |
| `console verify-ps3` | Check PFD hashes and METADATA |
| `console resign-ps3` | Re-sign after `GAMEDATA` changed |
| `console unprotect-ps3` | Make a folder readable by RPCS3 (a real console will reject it; keep a copy) |
