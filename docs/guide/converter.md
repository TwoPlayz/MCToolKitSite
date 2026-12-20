# Converter

![The converter's Replace step listing blocks an older version cannot hold](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/converter.png)

The converter never modifies its input: it writes a new world.

## Supported versions

| Edition | Read | Write |
|---|---|---|
| Java | 1.8 – 26.3, and older numeric-id worlds (before 1.13) | 1.8 – 26.3, every release |
| Bedrock | 1.2.13 and later | 1.17.41 – 1.26.60 |
| Legacy Console | Xbox 360, PS3, Wii U | Xbox 360, PS3, Wii U |

## The replace step

When the target cannot hold a block, the converter lists it before converting and you choose what it becomes: another block, air, or left as it is.

## What is carried over

- Blocks (including waterlogging), biomes, height maps and `level.dat`
- Block entities: containers, signs, spawners, banners, beds, skulls, lecterns, brewing stands and the rest
- Mobs, paintings, item frames and the local player
- Items with enchantments, names, lore, books, potions, armor trims, fireworks, loaded crossbows, block placement and breaking lists and container contents
- Items on the ground, falling blocks, and the contents of chest and hopper minecarts and chest boats (between Java and Bedrock, and between Java and console)
- Between Java and Bedrock, mobs also keep equipment, saddles and chests, tameness, sitting, collar color, variant, villager job, biome, level and trades, status effects, riders and leashes

## Not converted

- Mob AI state: targets, paths, memories, and Java's `NoAI`
- Effects the other game does not have (such as Glowing and Luck)
- Pets owned by other players
- Item details with no equivalent (Bedrock's item lock and keep-on-death, Java's attribute modifiers on Bedrock items)

The report at the end of a conversion lists what was left out.

## Bedrock to Java: your account

A Bedrock world does not know your Java account. Give your account's UUID (in the converter's options, or `--java-uuid`) and the Bedrock player's inventory and pets become yours.

## Console saves

![The Xbox 360 save window](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/xbox-save.png)

- **PS3**: a save folder signed for your account (region, Account ID, PSID, User ID), unencrypted for emulators such as RPCS3, or `GAMEDATA` alone. See [PS3 save folder](/formats/console/ps3).
- **Xbox 360**: a `savegame.dat` or a `.bin` package for your profile and console. A `.bin` that could not be signed is rejected by a retail console.

Reading was checked against real saves: one Wii U save (3,312 chunks), one Xbox 360 save and two PS3 saves all open, and the Wii U and Xbox 360 saves convert to Java. A converted PS3 save was loaded in the RPCS3 emulator. A Java world written as a Wii U save (`.wii` and `.ext`) was read back with a separate checker: the header, zlib archive, 2,592 chunks and `.ext` are all well formed, and it converts back to Java. A Tutorial world made by the current Wii U game in the Cemu emulator uses the same layout (Version 12 chunks in a zlib archive), and a Java world we wrote as a Wii U save loads in the game in Cemu and looks right at first glance (not yet inspected closely). A Java world written as an Xbox 360 `savegame.dat` has the same checks (the frame rule, 2,592 flagged Version 12 chunks, the XMem terminator) and loads in the game in the Xenia emulator, where it looks right at first glance (not yet inspected closely). Console saves were tried in emulators, which should behave like a console apart from emulator-specific details. See [what is still unverified](/formats/open-questions).

### Trying a save in an emulator

Emulators need a little more than the save file itself, because the game keeps its own list of saves.

- **PS3 (RPCS3)**: write the save unencrypted (`--unencrypted`) and put the folder in the emulator's save data folder.
- **Wii U (Cemu)**: copy the `.wii` and `.ext` into the game's save folder (`mlc01\usr\save\00050000\101d9d00\user\80000001`), named like the game's own files (a timestamp such as `261215160000`).
- **Xbox 360 (Xenia)**: Xenia lists a save only if it has a header file with the save's own folder name. Copy a genuine save's header (`Headers\00000001\<name>.header`), change the folder name stored at offset `0x971A` and the display name at `0x411` (UTF-16, big-endian), and put `savegame.dat` in a folder of that name under `00000001`. Close Xenia while you do this: the game rewrites the save list when it exits. The world's picture shows as a black square in the emulator, as it does for a world the emulator made itself.

## Bedrock output

A Bedrock world is saved as a world folder, a `.mcworld` file, or both.

## How it was checked

On sample worlds only:

| Route | Result |
|---|---|
| Java 26.3 → Bedrock | All 258 million blocks of the sample match their mapping |
| Bedrock → Java | All 2.3 million blocks of a 1.26.60 world match |
| Java ↔ Bedrock round trip | 474.8 million blocks of a 26.3 world: 99.86 % identical. All but 173 of the rest are cave air, which Bedrock does not have (it comes back as air, which the game treats the same), and leaf distances, which Bedrock does not store. Those are worked out again by Java's own rule, so leaves near a log never decay. The 173 include floor buttons, whose turn Bedrock does not keep |
| Legacy Console → Java → Bedrock | 89 million blocks across a PS3 and an Xbox 360 save match, with all 80 containers and 388 item stacks |
| Older Bedrock worlds | Unit tests only |

## Mapping updates

Block and version tables are built into the app, and it also checks the repository for newer ones at start-up, so new versions can appear without a new release. The command-line tool uses the built-in tables only.
