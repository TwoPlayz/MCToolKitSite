# Version 12 chunks

<Badge type="tip" text="Genuine save" />

The layout newer console game versions store, recognised by its first two bytes (`00 0C`). [Bit 30 of the region record](./regions#chunk-record) is set on some of these chunks, but not on all. All 3,024 chunks of each of three genuine saves (a Wii U save from Cemu, a Wii U DLC save and a PS3 save) read with this layout. MCToolKit's writer does not reproduce the game's bytes, though, and cannot from the blocks alone: re-encoding the chunks of the Cemu save gave the same bytes for 2 of 3,024, mostly a shorter stream. The game does not always pick the narrowest palette for a cell. In the first 300 chunks of that save, 17% of the 68,046 palette cells use a wider code than their blocks need (a `0x70`/`0x570` Nether cell with two values stored with 3-bit indices, for one), and 11% hold palette entries that no block refers to, as if a cell kept the palette it grew while the game edited it. That history is not in the saved blocks, so a writer can only choose its own (narrowest) encoding, which every reader of the layout accepts.

## Stream

| Part | Content |
|---|---|
| Header | `u16` version (12), `i32` x, `i32` z, `i64` last update, `i64` inhabited time |
| Directory | `u16` **LE** total section bytes, 16 × `u16` section start, 16 × `u8` section size in 256-byte units |
| Sections | One per 16-tall slice that holds anything |
| Sky light | Two halves |
| Block light | Two halves |
| Tail | Height map (256), `u16` terrain populated flags, biomes (256), NBT compound |

Section starts are relative to the end of the directory.

## Block values

A block value is `(id << 4) | data` in 16 bits. Every block also has a second **liquid layer** in the same encoding. Ids above 255 are possible.

## Sections

A section is a table of **64 `u16` LE cell headers** (4×4×4 cells of 4×4×4 blocks) followed by cell data. Cells are ordered `x * 16 + z * 4 + y`, and blocks within a cell `x * 16 + z * 4 + y` as well.

The section is zero-padded to a multiple of 256 bytes. An exact fit still gets another 256.

### Cell header

| Header | Meaning |
|---|---|
| `< 0x1000` | All 64 blocks are this value, no liquid, nothing else stored |
| otherwise | `code << 13 \| has_liquid << 12 \| offset / 4` |

| Code | Cell data |
|---|---|
| 1–4 | A palette of `1 << code` `u16` LE entries, padded with `0xFFFF`, then `code` 64-bit words |
| 7 | 64 plain `u16` LE values |

With `has_liquid`, the same again follows for the liquid layer (indices into the same palette, or 64 more values).

The palette indices are stored **bit-planar**: the 64-bit words are big-endian, word `j` holds bit `j` of every index, and block `i` is at bit `63 - i`.

```python
def index(words: list[int], i: int) -> int:
    return sum(((word >> (63 - i)) & 1) << j for j, word in enumerate(words))
```

## Light

Each of sky and block light is two halves of the world (y 0–127, then 128–255). A half is:

| Part | Content |
|---|---|
| `u32` | Number of stored layers |
| 128 bytes | One entry per y layer |
| count × 128 bytes | The stored layers |

| Entry | Meaning |
|---|---|
| `0x80` | All 0 |
| `0x81` | All 15 (sky light only) |
| other | Index of a stored layer |

A stored layer has one nibble per column, columns ordered `x * 16 + z`, the even one in the low bits.

## Water

Bit 15 of a block value means the block **sits in water**, with the water in the liquid layer (`0x80`).

| Value | Meaning |
|---|---|
| `0x8352` | Oak stairs, data 2, in water |
| `0x8000` | Just water |
| `0x9020`, `0x90E0`, … | Other blocks that live in water, under ids above 255 |

## A trap in the tail NBT

Entity attribute compounds can hold **two tags with the same name and different types** (a `Base` double and a `Base` float were seen). A name-keyed map cannot represent that, so keep the tail bytes as read unless you actually edit them.
