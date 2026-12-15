# NBT and GRF editors

## NBT Editor

![The NBT Editor showing a world's level.dat](/screenshots/nbt-editor.png)

- Open worlds, players, maps and single NBT files
- A typed tree with undo, and a hex editor for byte, int and long arrays
- Find by name or value (Ctrl+F, then Enter)
- Copy and paste tags as SNBT text
- Search every record of a Bedrock database by text or hex

```powershell
mctk nbt dump level.dat
```

```powershell
mctk nbt set level.dat Data/LevelName '"New name"'
```

`set`, `remove` and `rename` change the file where it is and keep what was there first as `..._MCTBackup`.

## GRF Editor

![The GRF Editor showing a PlayStation 3 world's game rules](/screenshots/grf-editor.png)

Read, edit and create console game rules files: their rules, boxes, schematics and files, and add one to a console world. The layout is described in [Game rules (.grf, .loc)](/formats/console/grf).

```powershell
mctk nbt set my-ps3-save Rules/0/Name '"MapOptions"' --entry requiredGameRules.grf
```
