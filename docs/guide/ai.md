# Using it with an AI (MCP)

MCToolKit is also an [MCP](https://modelcontextprotocol.io) server, so an AI app such as Claude Code or Claude Desktop can use it: "build a stone watchtower at 120 70 -40 in my survival world", "fill that room with chests of food", "convert this PS3 world to Java".

`MCToolKit.exe --mcp` runs the server on standard input and output, with no window.

## Set up

In the app, **Settings → AI Assistant** has buttons that copy either of these with your path filled in.

Claude Code:

```powershell
claude mcp add mctoolkit -- "C:\path\to\MCToolKit.exe" --mcp
```

Claude Desktop (**Settings → Developer → Edit Config**), then restart it:

```json
{
  "mcpServers": {
    "mctoolkit": { "command": "C:\\path\\to\\MCToolKit.exe", "args": ["--mcp"] }
  }
}
```

## The `mctk` skill

[`skills/mctk/SKILL.md`](https://github.com/TwoPlayz/MCToolKit/blob/main/skills/mctk/SKILL.md) tells an AI how to use the tools well. **Settings → AI Assistant → Add the MCToolKit skill to Claude Code** installs it (click again after an update).

## Watching the AI work

Turn on **Settings → AI Assistant → Let AI work in this window** and the AI opens and edits worlds in the running app: you see each change and can undo it with Ctrl+Z. The app listens on this computer only, and only to a program that reads the token it keeps in `%APPDATA%\MCToolKit`.

## Tools

| Area | Tools |
|---|---|
| Worlds | `list_worlds`, `open_world`, `open_worlds`, `close_world`, `save_world`, `undo`, `redo`, `list_backups`, `restore_backup` |
| Look | `world_info`, `get_block`, `get_region`, `get_surface`, `map_image`, `view_3d`, `show_3d`, `find`, `get_entities`, `get_block_entities` |
| Build | `build`, `replace_blocks`, `set_block_properties`, `set_biome`, `delete_chunks` |
| Move around | `copy`, `cut`, `paste`, `move_box`, `turn_box`, `create_chunks`, `import_schematic`, `export_schematic` |
| Entities and containers | `spawn_entity`, `update_entity`, `delete_entities`, `set_block_entity`, `set_sign_text` (lines with `&c` color and `&l` style codes, the dye and glow) |
| Mobs and special blocks | `get_mob`, `edit_mob`, `ride`, `potion_cloud`, `edit_block` |
| World settings | `get_world_settings`, `set_world_settings` (game mode, difficulty, hardcore, cheats, weather, spawn and game rules of Java and Bedrock worlds, by any edition's name for a rule) |
| NBT | `nbt_documents`, `nbt_get`, `nbt_set`, `nbt_remove`, `nbt_revert` |
| Hex editor | `hex_read`, `hex_write` |
| Names | `list_blocks`, `block_info`, `list_items`, `list_entities`, `list_biomes` |
| Whole worlds and files | `run_command` (the converter, pruner, NBT, `.grf` and console saves) |
| App | `get_settings`, `set_setting`, `check_for_updates`, `install_update`, `update_mappings`, `resource_pack` |

## Safety

- Changes are held until `save_world`; the whole world is copied to `%APPDATA%\MCToolKit\mcp-backups` before the first save, and every save keeps the files it replaces beside them (`_MCTBackup_2026-12-19_23-45-12`). These backups are not removed automatically.
- Nothing is written while a game has the world open, or if the world changed on disk since it was read. Seeing a game's lock works on Windows only, and some emulators take none, so close the game first anyway.
- Converting, pruning, copying and restoring never write over an existing world.
- The AI never uses the Xbox 360 signing keyvault: it cannot write or edit a `.bin`.
- Whatever the AI reads from a world (signs, books, names) is sent to the AI app you connected.

## What the AI cannot do

- Create a new world (it can add empty or layered chunks, not natural terrain)
- Act inside a running game or on a server
- Click the app's own screens; `view_3d` draws simple shapes in map colors, not game textures
- Pose armor stands limb by limb on Bedrock and newer console games (they store 13 numbered poses)
- Edit editions the app cannot open (Switch, Vita, PS4 and so on)
