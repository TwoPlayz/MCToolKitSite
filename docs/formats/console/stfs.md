# Xbox 360 package (STFS)

The `.bin` files an Xbox 360 writes to a USB stick start with `CON `, `LIVE` or `PIRS`. A Minecraft one holds `savegame.dat`. After the header come 4 KiB blocks, with a table of block hashes before every 170 data blocks.

## Header fields used

| Offset | Type | Field |
|---|---|---|
| `0x340` | `u32` BE | Header size; round up to `0x1000` for the first hash table |
| `0x37B` | `u8` | Block separation flags |
| `0x37C` | `u16` LE | Number of file table blocks |
| `0x37E` | `u24` LE | First file table block |
| `0x395` | `u32` BE | Allocated data blocks |

Tables have **two copies** when the first table is not at `0xB000` and bit 0 of the separation byte is clear; otherwise one.

## Hash table entry (24 bytes)

| Offset | Size | Content |
|---|---|---|
| 0 | 20 | SHA-1 of the block |
| 20 | 1 | Status |
| 21 | 3 | Next block of the same file (BE), `0xFFFFFF` for none |

## File table entry (64 bytes)

| Offset | Type | Field |
|---|---|---|
| `0x00` | 40 bytes | Name |
| `0x28` | `u8` | Low 6 bits: name length. `0x40`: blocks are consecutive. `0x80`: folder |
| `0x29` | `u24` LE | Block count |
| `0x2C` | `u24` LE | Block count again |
| `0x2F` | `u24` LE | First block |
| `0x34` | `u32` BE | File size |

## Finding a data block

Hash tables are interleaved with the data, so block `n` is not at `n × 0x1000`. With `shift` = 1 for two copies and 0 for one, the position in blocks from the first table is:

```python
def data_position(n: int, shift: int) -> int:
    at = n + (((n + 170) // 170) << shift)
    if n >= 170:
        at += ((n + 170 * 170) // (170 * 170)) << shift
    if n >= 170 * 170:
        at += 1 << shift
    return at
```

## Signatures

The header is signed by the console that made it. Changing a file means rebuilding every hash, and without a valid signature only emulators and modified consoles accept the result; a retail console rejects it.
