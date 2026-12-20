# NBT and GRF editors

## NBT Editor

![The NBT Editor showing a world's level.dat](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/nbt-editor.png)

- Open worlds, players, maps and single NBT files
- A typed tree with undo, and a hex editor for byte, int and long arrays
- Find by name or value (Ctrl+F, then Enter)
- Copy and paste tags as SNBT text
- Search every record of a Bedrock database by text or hex
- **Edit Sign** and **Edit Book** screens: right-click a sign, or a book and quill or signed book. Each line or page is edited within the game's own limits (90 pixels a sign line, 1024 characters a page), with buttons for the 16 colors, bold, italic, underline, strikethrough and the scrambled text that animates in the game, so no codes need typing. Signs also have a text color and glowing text (the glow ink effect: full brightness, readable in the dark).
- **Locate in Explorer** on players, mobs, items and block entities opens the World Explorer in Free Cam, a few blocks away and looking at them
- **World settings and game rules** of a Java or Bedrock world as switches and boxes: game mode, difficulty, hardcore, cheats, weather, spawn and every game rule, with any rule the world does not hold yet ready to add. Open it from **Settings and game rules** in the Files list, or right-click a `level.dat`. (Java 26 keeps its rules in `data/minecraft/game_rules.dat`, which opens the same screen.)

```powershell
mctk nbt dump level.dat
```

```powershell
mctk nbt set level.dat Data/LevelName '"New name"'
```

`set`, `remove` and `rename` change the file where it is and keep what was there before, named with the date and time (`..._MCTBackup_2026-12-19_23-45-12`).

## GRF Editor

![The GRF Editor showing a PlayStation 3 world's game rules](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/grf-editor.png)

Read, edit and create console game rules files: their rules, boxes, schematics and files, and add one to a console world. The layout is described in [Console game files](/formats/console/grf).

```powershell
mctk nbt set my-ps3-save Rules/0/Name '"MapOptions"' --entry requiredGameRules.grf
```
