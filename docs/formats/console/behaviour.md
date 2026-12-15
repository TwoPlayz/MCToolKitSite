# Lighting, world size, attributes

Things that matter when writing a world the console game will load.

## Lighting

The console games **keep the light they are given**. A chunk with wrong light stays wrong until its blocks change, so a converter has to compute it. Light reaches at most 15 blocks, so a chunk and its eight neighbours are all one chunk's light depends on.

Some values differ from Java. They were fitted to the light in a world the game saved: <Badge type="tip" text="Genuine save" />

| Block | Console behaviour |
|---|---|
| Water | Takes 2 levels (Java takes 3) |
| Ice, frosted ice | Takes 3 |
| Leaves, cobweb | Takes 1 |
| Stairs, slabs, farmland | Block all light (drawn with the light of their neighbours) |
| Blue ice | Glows, level 4 |
| Sea pickle | Glows only under water: `6 + 3 × data` |

## World sizes

`level.dat` records the width in chunks (`XZSize`) and how much smaller the Nether is (`HellScale`).

| `XZSize` | `HellScale` | Status |
|---|---|---|
| 54 | 3 | <Badge type="tip" text="Genuine save" /> Wii U |
| 64 | 3 | Small, for the PS4, Xbox One and Switch games. From the [Minecraft Wiki](https://minecraft.wiki/w/World_size) |
| 192 | 6 | Medium, same games |
| 320 | 8 | Large, the biggest world (not on Switch) |

Only the Xbox One, PS4 and Switch games offer more than the classic size. The Xbox 360, PS3, Vita and Wii U games make classic worlds only, which matches every save we have, so MCToolKit writes the classic 54 / 3 world and leaves out chunks beyond it. Fitting a larger class is optional (`--fit-size`) and is meant for those newer games.

The Wii U game derives the Nether's width as `XZSize / HellScale`. <Badge type="tip" text="Genuine save" />

The End is **18 chunks across** (−9 to 8): its four regions held 81 chunks each in genuine Wii U and Xbox 360 saves. <Badge type="tip" text="Genuine save" />

## Numbered attributes

Current console games record mob attributes by number (`ID`) instead of by name. Checked against a genuine Xbox 360 save by the values each number holds. <Badge type="tip" text="Genuine save" />

| ID | Attribute | ID | Attribute |
|---|---|---|---|
| 0 | `max_health` | 6 | `spawn_reinforcements` |
| 1 | `follow_range` | 7 | `attack_speed` |
| 2 | `knockback_resistance` | 8 | `armor` |
| 3 | `movement_speed` | 9 | `armor_toughness` |
| 4 | `attack_damage` | 10 | `luck` |
| 5 | `jump_strength` | 11 | `flying_speed` |
