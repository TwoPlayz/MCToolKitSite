# Subchunks and 3D biomes

All integers are **little-endian**.

## SubChunkPrefix

| Version | After the version byte |
|---|---|
| 1 | One block storage |
| 8 | `u8` storage count, storages |
| 9 | `u8` storage count, `i8` y index, storages |
| 0, 2–7 | Pre-palette layouts (MCToolKit keeps them verbatim) |

When there is a second storage it is the water layer for waterlogged blocks.

## Block storage

| Part | Content |
|---|---|
| Header | `u8`: `bits_per_block << 1 \| runtime_flag` (the flag is 0 on disk) |
| Words | `u32` words, `32 / bits` indices each, low bits first |
| Palette size | `i32` |
| Palette | Little-endian NBT block states `{name, states, version}` |

Widths used: 1, 2, 3, 4, 5, 6, 8 and 16 bits. Words are not spanned: unused high bits are padding.

Blocks are in **XZY order**: `(x * 16 + z) * 16 + y`.

### Zero width

With 0 bits there are no words and one palette entry. Newer files still write a palette size of 1 and older data may not; look for `01 00 00 00` followed by `0x0A` (a compound tag).

## Data3D {#data3d}

| Part | Content |
|---|---|
| Height map | 256 × `i16` |
| Biomes | One storage per subchunk, to the end of the record |

A biome storage differs from a block storage:

| Header byte | Meaning |
|---|---|
| `0xFF` | Same as the subchunk below |
| `bits << 1 \| 1` | Note the **low bit is set**, unlike block storages |

With `bits > 0`: words, `i32` palette size, `i32` biome ids. With 0 bits: a single `i32` biome id and **no size**.
