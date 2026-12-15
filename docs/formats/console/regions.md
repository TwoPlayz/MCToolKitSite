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
| 30 | The chunk is in the [Version 12 layout](./chunks-v12) |
| 0–29 | Payload length |

Bit 30 <Badge type="tip" text="Genuine save" />: a genuine Wii U save mixes 1,770 unflagged NBT chunks with 599 flagged Version 12 ones. Keep the bit when rewriting.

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
