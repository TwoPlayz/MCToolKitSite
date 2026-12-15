# Game rules (.grf, .loc)

::: info Credit
[Project Lodestone's documentation](https://github.com/Team-Lodestone/Documentation) (CC BY 4.0) of the `.grf` format helped bring GRF support to MCToolKit. This page describes our implementation.
:::

The PS3, Xbox 360 and Wii U wrappings were each checked against a real save's `requiredGameRules.grf`. All integers are big-endian.

## Header

| Offset | Type | Field |
|---|---|---|
| 0 | `u16` | Version (1) |
| 2 | `u8` | Compression level (0–4) |
| 3 | `u32` | CRC |
| 7 | 4 bytes | Reserved |

::: tip The CRC field is zero
In all 24 genuine files we checked, the field is `00 00 00 00` (the `requiredGameRules.grf` of a Wii U, an Xbox 360 and a PS3 save, and 21 shipped `GameRules.grf` files), and so are the four reserved bytes of the shipped ones. <Badge type="tip" text="Genuine save" /> MCToolKit writes zero, and keeps a value a file already carried.
:::

## Packed body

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

## Body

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

## A world's `requiredGameRules.grf`

A saved world wraps it once more.

| Part | Content |
|---|---|
| Header | Level byte 0; the last reserved byte holds the real level |
| Sizes | `u32` **packed** size first, then `u32` plain size |
| Payload | Packed body, followed by zero bytes |

The unpacked body is a `u32` language file size, the pack's [`languages.loc`](#languages-loc), an 11-byte inner header, and then the body above.

The last reserved byte is 4 in the PS3 save (version 11), 2 in the Xbox 360 save and 3 in the Wii U save. <Badge type="tip" text="Genuine save" /> Each file's packed and plain sizes matched what the header said (432 and 383 packed, 1,024 plain).

## `languages.loc` {#languages-loc}

| Part | Content |
|---|---|
| Version | `u32` (2) |
| Language count | `u32` |
| Flag | `u8`, 0 |
| Keys | `u32` count, strings |
| Language table | Per language: string name (such as `en-EN`), `u32` block size |
| Blocks | Per language: `u32`, `u8`, string name, `u32` count, texts in key order |

## `.pck`

A console pack: `u32` version; the property names (count, then `id`, a UTF-16 text and four zero bytes each); the file list (count, then size, type, name and four zero bytes each); then each file's properties and data.
