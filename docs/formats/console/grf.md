# Console game files (.mcs, .arc, .pck, .grf, .loc, .fui)

Besides the save itself, the console games ship and save a few files of their own. This page describes the ones MCToolKit reads or writes. All integers are big-endian.

| File | What it is | Section |
|---|---|---|
| `.mcs` | A world, as the same archive a save holds, in a zlib wrapper. Not specific to one console | [below](#mcs) |
| `.arc` | The game's media archive: interface skins, pictures, structures | [below](#arc) |
| `.pck` | A pack: a list of files with properties | [below](#pck) |
| `.grf` | Game rules | [below](#grf) |
| `.loc` | Texts in each language | [below](#languages-loc) |
| `.fui` | The game's interface skin; the button pictures are in it | [below](#fui) |

## `.mcs` {#mcs}

<Badge type="tip" text="Genuine save" />

A world file: the [save archive](./archive) of a world, wrapped as follows. Three `.mcs` files were measured (a tutorial world from three versions of the game).

| Offset | Type | Content |
|---|---|---|
| 0 | `u32` | 0 |
| 4 | `u32` | Archive length |
| 8 | bytes | zlib stream (`78 9C`) |

This is the same wrapper a [Wii U save](./#wii-u) has, but the file is not tied to that console: the layout is told from the bytes, not from the name, so MCToolKit reads any such file the same way (the app does not open `.mcs` worlds for editing yet). The archive inside holds the usual `level.dat` and region files. The game packs keep the worlds new games start from as `.mcs` files.

## `.arc` {#arc}

<Badge type="tip" text="Genuine save" />

The game keeps its interface and media in one archive per platform, such as `Common/Media/MediaPS3.arc` or `MediaWiiU.arc`, and each texture or mash-up pack has its own `Data/media.arc`. It is a plain list of files, with no compression and no checksum.

| Part | Content |
|---|---|
| Count | `u32` number of files |
| Index | Per file: `u16` name length, the name (paths use `\`), `u32` offset from the start of the archive, `u32` size |
| Data | The files, one after another |

The data starts right after the index, and the last file ends at the end of the archive. This was checked on all 38 `.arc` files of the Wii U game (two copies of `MediaWiiU.arc`, with 256 and 596 files, and 36 pack `media.arc` files with 8 each). The files inside include `.fui` skins, `.swf` menus, PNG pictures, `.col` colour tables and structure templates.

MCToolKit reads the player's own `MediaPS3.arc` to find `skinPS3.fui` (see [below](#fui)). It does not ship or rewrite `.arc` files.

## `.grf` {#grf}

The PS3, Xbox 360 and Wii U wrappings were each checked against a real save's `requiredGameRules.grf`.

### Header

| Offset | Type | Field |
|---|---|---|
| 0 | `u16` | Version (1) |
| 2 | `u8` | Compression level (0–4) |
| 3 | `u32` | CRC |
| 7 | 4 bytes | Reserved |

::: tip The CRC field is zero
In all 24 genuine files we checked, the field is `00 00 00 00` (the `requiredGameRules.grf` of a Wii U, an Xbox 360 and a PS3 save, and 21 shipped `GameRules.grf` files), and so are the four reserved bytes of the shipped ones. <Badge type="tip" text="Genuine save" /> MCToolKit writes zero, and keeps a value a file already carried.
:::

### Packed body

| Level | After the header |
|---|---|
| 0 | The body, uncompressed |
| 1 | `u32` plain size, `u32` packed size, packed body |
| 2 and up | The same, with the body [run-length encoded](./compression#run-length-encoding) before compression |

| Platform | Codec |
|---|---|
| PS3 | `u32` size of the RLE data, then raw deflate |
| Xbox 360 | XMem LZX (the payload starts with the `FF` short-frame header) <Badge type="tip" text="Genuine save" /> |
| Wii U | zlib (the payload starts with `78 9C`) <Badge type="tip" text="Genuine save" /> |

### Body

A "string" is a `u16` length and UTF-8 bytes. The body is zero-padded.

| Part | Content |
|---|---|
| String table | `u32` count, strings |
| Files | `u32` count, then per file: string name, `u32` size, bytes |
| Rules | `u32` count, rules |

Each rule, recursively:

| Part | Content |
|---|---|
| Name | `u32` index into the string table |
| Parameters | `u32` count, then per parameter: `u32` key index, string value |
| Children | `u32` count, rules |

### A world's `requiredGameRules.grf`

A saved world wraps it once more.

| Part | Content |
|---|---|
| Header | Level byte 0; the last reserved byte holds the real level |
| Sizes | `u32` **packed** size first, then `u32` plain size |
| Payload | Packed body, followed by zero bytes |

The unpacked body is a `u32` language file size, the pack's [`languages.loc`](#languages-loc), an 11-byte inner header, and then the body above.

The last reserved byte is 4 in the PS3 save (version 11), 2 in the Xbox 360 save and 3 in the Wii U save. <Badge type="tip" text="Genuine save" /> Each file's packed and plain sizes matched what the header said (432 and 383 packed, 1,024 plain).

## `.loc`: `languages.loc` {#languages-loc}

| Part | Content |
|---|---|
| Version | `u32` (2) |
| Language count | `u32` |
| Flag | `u8`, 0 |
| Keys | `u32` count, strings |
| Language table | Per language: string name (such as `en-EN`), `u32` block size |
| Blocks | Per language: `u32`, `u8`, string name, `u32` count, texts in key order |

## `.pck` {#pck}

A console pack: `u32` version; the property names (count, then `id`, a UTF-16 text and four zero bytes each); the file list (count, then size, type, name and four zero bytes each); then each file's properties and data.

## `.fui` {#fui}

The game's interface skins. Each skin is one .fui file inside the game's [media archive](#arc) (MediaPS3.arc, for the PS3 game). The pictures in skinPS3.fui (the controller button images, 30 by 30 pixels) are whole PNG files stored one after another, so they can be cut out by looking for the PNG signature and the IEND chunk. MCToolKit does this on the player's own copy of the game to show button names as pictures, and never ships them. The rest of the .fui layout is not documented here.
