# About these notes

These pages record what we worked out about Minecraft's save formats while building MCToolKit, so that other people writing tools do not have to start from nothing.

## How much to trust each part

Not everything was checked the same way. Pages and sections carry these labels:

| Label | Meaning |
|---|---|
| <Badge type="tip" text="Genuine save" /> | Measured on, or checked against, a file a real game or console wrote |
| <Badge type="info" text="Converter output" /> | Checked against files written by another, existing converter |
| <Badge type="warning" text="Not verified" /> | Implemented from inference or published sizes; not checked against a real file |

A section with no label describes what MCToolKit's code reads and writes, and has no recorded check against a genuine file.

## Highlights

- Xbox 360 `savegame.dat`'s first word is **not** the compressed length: it is [`frames + 13`](/formats/console/compression#the-xbox-360-savegame-dat-header).
- Newer PS3 games compress `GAMEDATA` with a [16-byte wrapper and Adler-32](/formats/console/#ps3-gamedata).
- A [Version 12 chunk](/formats/console/chunks-v12) is recognised by its first bytes; region record **bit 30** is set on only some of them, and one save can mix layouts.
- Console games **trust stored light**: [wrong light stays wrong](/formats/console/behaviour#lighting) until a block changes.
- Bedrock `Data3D` biome headers [set the low bit](/formats/bedrock/subchunks#data3d), unlike block storages.

## Corrections

Found something wrong, or have a sample we could check against (especially a second Wii U save, or one from a newer game version)? Tell us on [Discord](https://discord.gg/wC6zC93fTS) or open an [issue](https://github.com/TwoPlayz/MCToolKit/issues).

Integers on these pages are **big-endian** unless a page says otherwise.
