# Converter

![The converter's Replace step listing blocks an older version cannot hold](/screenshots/converter.png)

The converter never modifies its input: it writes a new world.

::: warning
Conversion has been checked against sample worlds on disk only. Converted worlds have not been opened in Minecraft yet.
:::

## Supported versions

| Edition | Read | Write |
|---|---|---|
| Java | 1.8 – 26.3, and older numeric-id worlds (before 1.13) | 1.8 – 26.3, every release |
| Bedrock | 1.2.13 and later | 1.17.41 – 1.26.60 |
| Legacy Console | Xbox 360, PS3 (Wii U untested) | Xbox 360, PS3 (Wii U untested) |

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

![The Xbox 360 save window](/screenshots/xbox-save.png)

- **PS3**: a save folder signed for your account (region, Account ID, PSID, User ID), unencrypted for emulators such as RPCS3, or `GAMEDATA` alone. See [PS3 save folder](/formats/console/ps3).
- **Xbox 360**: a `savegame.dat` or a `.bin` package for your profile and console. A `.bin` that could not be signed is rejected by a retail console.

None of this has been tried on a real console. Wii U saves are untested because there is no sample.

## Bedrock output

A Bedrock world is saved as a world folder, a `.mcworld` file, or both.

## How it was checked

On sample worlds only:

| Route | Result |
|---|---|
| Java 26.3 → Bedrock | All 258 million blocks of the sample match their mapping |
| Bedrock → Java | All 2.3 million blocks of a 1.26.60 world match |
| Java ↔ Bedrock round trip | 99.94 % identical (the rest is flowing liquid) |
| Legacy Console → Java → Bedrock | 89 million blocks across a PS3 and an Xbox 360 save match, with all 80 containers and 388 item stacks |
| Older Bedrock worlds | Unit tests only |

## Mapping updates

Block and version tables are built into the app, and it also checks the repository for newer ones at start-up, so new versions can appear without a new release. The command-line tool uses the built-in tables only.
