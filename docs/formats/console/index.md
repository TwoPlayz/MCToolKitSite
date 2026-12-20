# Save files per platform

A Legacy Console save is **one archive file** holding the world's files (`level.dat`, region files, maps, players). Each platform wraps that archive differently.

| Platform | File | Wrapper | Chunk codec | Byte order |
|---|---|---|---|---|
| Xbox 360 | `savegame.dat` (often inside a [`.bin` package](./stfs)) | 12-byte header + XMem LZX | XMem LZX | Big |
| PS3 | `GAMEDATA` in a [save folder](./ps3) | None | Raw deflate | Big |
| Wii U | `*.wii` + `.ext` companion | 8-byte header + zlib | zlib | Big |
| Windows 64 build | `saveData.ms` | 8-byte header + zlib | zlib | Little |

PS4, Vita and Xbox One archives and regions are little-endian; MCToolKit can parse the byte order but does not offer those platforms.

## PS3 GAMEDATA {#ps3-gamedata}

`GAMEDATA` is the [archive](./archive) as it is, with no wrapper and no compression. Only the chunks inside the region files are compressed. <Badge type="tip" text="Genuine save" />

This was checked on a save an updated PS3 game wrote in 2026: a 20,736,051-byte `GAMEDATA` holding archive version 11 (23 files; the world has shipwrecks and woodland mansions, and `DataVersion` and `ModernEnd` in its `level.dat`). Its first word is the index offset (`01 3C 5B 43`), the encrypted [`METADATA`](./ps3#metadata) records exactly its size and CRC-32, and MCToolKit opens it and writes it back byte for byte. So updated games do not compress `GAMEDATA` either, and MCToolKit always writes it raw.

MCToolKit also reads a compressed form that no genuine save has shown: `u32 0`, the archive length twice, a raw deflate stream, then the Adler-32 of the archive. It tells the two apart because an archive starts with its index offset, which is never a zero word.

## Wii U

| Offset | Type | Content |
|---|---|---|
| 0 | `u32` | 0 |
| 4 | `u32` | Archive length |
| 8 | bytes | zlib stream |

The companion `.ext` file holds the world's name and thumbnail: <Badge type="tip" text="Genuine save" />

| Offset | Size | Content |
|---|---|---|
| 0 | 256 | Name as UTF-16BE ending in a zero, then other data the game writes (a second string, `mcs`, and binary fields); MCToolKit writes the name and zeros |
| 256 | rest | PNG thumbnail |

## Windows 64 `saveData.ms`

`u32 0`, then the archive length as a **little-endian** `u32`, then a zlib stream of the little-endian archive. This build shares its code with the console games, which makes it a way to make test worlds without a console.
