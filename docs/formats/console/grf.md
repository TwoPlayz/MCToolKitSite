# Game rules (.grf, .loc)

::: info Credit
[Project Lodestone's documentation](https://github.com/Team-Lodestone/Documentation) (CC BY 4.0) of the `.grf` format helped bring GRF support to MCToolKit. This page describes our implementation.
:::

Only the **PS3** wrapping has been checked against real files. All integers are big-endian.

## Header

| Offset | Type | Field |
|---|---|---|
| 0 | `u16` | Version (1) |
| 2 | `u8` | Compression level (0–4) |
| 3 | `u32` | CRC |
| 7 | 4 bytes | Reserved |

::: warning The CRC is unsolved
We do not know what the game computes it over: it is not a CRC-32 of any part of the file. MCToolKit keeps a file's own value.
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
| Xbox 360 | XMem LZX <Badge type="warning" text="Not verified" /> |
| Wii U | zlib <Badge type="warning" text="Not verified" /> |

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

MCToolKit writes 4 in the last reserved byte for PS3, 2 for Xbox 360 and 3 for Wii U. <Badge type="warning" text="Not verified" /> for the last two.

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
