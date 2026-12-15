# Region files

`.mcr` files inside the [archive](./archive) keep McRegion's layout: a 4 KiB location table, a 4 KiB timestamp table, then 4 KiB sectors. Each location word is `(sector_offset << 8) | sector_count`. **The chunk record differs from Java's.**

## Chunk record

| Offset | Type | Field |
|---|---|---|
| 0 | `u32` | Flags and payload length |
| 4 | `u32` | Decompressed length, **after** RLE expansion |
| 8 | bytes | Payload |

First word:

| Bits | Meaning |
|---|---|
| 31 | [RLE](./compression#run-length-encoding) was applied before the codec |
| 30 | Set on some [Version 12](./chunks-v12) chunks |
| 0–29 | Payload length |

Bit 30 <Badge type="tip" text="Genuine save" />: it is **not** a reliable marker of the layout. In one PS3 save every Version 12 chunk has it (2,592 of 2,592); in another, only 493 of 2,922 do, and the other 2,429 are the same layout without it. A Tutorial world created by the current Wii U game (run in Cemu) has the same mix: 493 of 3,024 flagged. We found nothing in the chunks (ids, liquid layer, entities, population) that tells flagged from unflagged. The older Wii U and Xbox 360 saves we have hold only NBT chunks, none flagged. Read the layout from the first bytes of the decompressed chunk (see below), and keep the bit as it was when rewriting.

## Payload per platform

| Platform | Payload |
|---|---|
| PS3 | `u32` length of the RLE data, then raw deflate |
| Xbox 360 | [XMem LZX frames](./compression#xmem-lzx), ending in 5 zero bytes |
| Wii U, Windows 64 | A zlib stream |

## Telling the codecs apart

1. First byte `0xFF`: XMem (a short first frame).
2. Otherwise, a frame chain whose sizes land exactly on the end of the payload, or on the 5-byte zero terminator: XMem. Full 32 KiB first frames happen with Version 12 chunks, and deflate or zlib streams do not pass this walk.
3. First byte `0x78` with a valid zlib header: zlib.
4. Otherwise: PS3 deflate.

## Which chunk layout?

After decompressing:

| Starts with | Layout |
|---|---|
| `0A 00 00` (compound with an empty name) | [NBT chunk](./chunks-nbt) |
| `00 0C` | [Version 12](./chunks-v12) |
| Anything else (saves from version 8 on) | [Compressed chunk](./chunks-compressed) |
