# Version 12 chunks

<Badge type="tip" text="Genuine save" />

The layout newer console game versions store, recognised by its first two bytes (`00 0C`). [Bit 30 of the region record](./regions#chunk-record) is set on some of these chunks, but not on all, so tell the layout from the bytes. All 3,024 chunks of each of three genuine saves (a Wii U save from Cemu, a Wii U DLC save and a PS3 save) read with this layout, and MCToolKit writes every one of them back **byte for byte**, also after reading it into an editable chunk and back. How that works is in [Matching the game's bytes](#matching-the-game-s-bytes).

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

The cells' data follows the table in table order, with no gaps. The section is then zero-padded to a multiple of 256 bytes; a section that fits exactly gets no padding (83 of the 3,565 sections measured did).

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

Stored layers are not always in y order, and a layer that is all 0 or all 15 can still be stored (see below).

## Water

Bit 15 of a block value means the block **sits in water**, with the water in the liquid layer (`0x80`).

| Value | Meaning |
|---|---|
| `0x8352` | Oak stairs, data 2, in water |
| `0x8000` | Just water |
| `0x9020`, `0x90E0`, … | Other blocks that live in water, under ids above 255 |

## Matching the game's bytes

The encoding of a cell is not a function of its blocks. The game keeps each cell as it grew while the world was built and played:

- A palette is often in the order blocks were placed rather than the order they appear: the terrain's blocks first, ores and later edits after them.
- A palette can be wider than its blocks need (a cell of two values with 3-bit indices), and hold entries no block uses any more.
- A section that became all air again stays stored.
- Light keeps the same kind of history: layers in the order they were stored, and layers that are now all dark or all lit still stored.

A save the game wrote again keeps all of this: in a play session that re-saved 493 chunks, every one of their 3,565 sections came back byte-identical, with only the light, entities and times changed.

So the way to match the game is to keep what it stored. MCToolKit keeps each section and light half as read, writes a cell back as it was while its blocks are unchanged, and changes only what was edited:

| Case | Written as |
|---|---|
| Cell unchanged | Its stored bytes |
| Cell changed | Its palette kept (unused entries too); a new value takes the first `0xFFFF` entry, and the palette widens only when it is full. A cell left with one value becomes that value |
| Cell never stored (a new section) | Palette in order of first appearance, as narrow as it can be |
| Light layer changed | Rewritten in its own tile; a layer that had none gets a new tile at the end |

Nothing in the saves shows how the game changes a cell when a block is placed, so the second row is a best guess; the unchanged cases are measured.

## A trap in the tail NBT

Entity attribute compounds can hold **two tags with the same name and different types** (a `Base` double and a `Base` float were seen). A name-keyed map cannot represent that, so keep the tail bytes as read unless you actually edit them.
