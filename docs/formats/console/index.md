# Save files per platform

A Legacy Console save is **one archive file** holding the world's files (`level.dat`, region files, maps, players). Each platform wraps that archive differently.

| Platform | File | Wrapper | Chunk codec | Byte order |
|---|---|---|---|---|
| Xbox 360 | `savegame.dat` (often inside a [`.bin` package](./stfs)) | 12-byte header + XMem LZX | XMem LZX | Big |
| PS3 | `GAMEDATA` in a [save folder](./ps3) | None, or raw deflate | Raw deflate | Big |
| Wii U | `*.wii` + `.ext` companion | 8-byte header + zlib | zlib | Big |
| Windows 64 build | `saveData.ms` | 8-byte header + zlib | zlib | Little |

PS4, Vita and Xbox One archives and regions are little-endian; MCToolKit can parse the byte order but does not offer those platforms.

## PS3 GAMEDATA {#ps3-gamedata}

Older game versions store the [archive](./archive) as it is. Newer ones use: <Badge type="warning" text="Not verified" />

| Offset | Type | Content |
|---|---|---|
| 0 | `u32` | 0 |
| 4 | `u32` | Archive length |
| 8 | `u32` | Archive length again |
| 12 | bytes | Raw deflate stream (zlib level 6) |
| end | `u32` | Adler-32 of the archive |

To tell them apart: an uncompressed archive starts with its index offset, which is never a zero word.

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
