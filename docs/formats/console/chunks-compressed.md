# Compressed chunks

Saves from **version 8** on store chunks in the game's own binary form instead of NBT. This is what remains after the [codec and RLE](./regions) are removed.

## Stream

| Part | Type |
|---|---|
| Version | `i16` |
| x, z | `i32`, `i32` |
| Time | `i64` |
| Block storage: lower half (y 0–127), upper half | 2 × block storage |
| Data: lower, upper | 2 × nibble storage |
| Sky light: lower, upper | 2 × nibble storage |
| Block light: lower, upper | 2 × nibble storage |
| Height map | 256 bytes |
| Terrain populated flags | `i16` |
| Biomes | 256 bytes |
| NBT compound | `Entities`, `TileEntities`, `TileTicks` |

## Block storage

`i32` size, then that many bytes: **512 little-endian `u16` indices** (one per 4×4×4 cell) followed by the cells' data. A size of 0 means all air.

For each cell index `idx`, with `kind = idx & 3` and `offset = (idx >> 1) & 0x7FFE` into the cell data:

| Case | Meaning |
|---|---|
| `kind == 3`, bit 2 set | All 64 blocks are `idx >> 8` |
| `kind == 3`, bit 2 clear | 64 plain bytes at `offset` |
| `kind` 0, 1, 2 | 1, 2 or 4 bits per block: a palette of `1 << bits` bytes at `offset`, then `8 * bits` bytes of packed indices |

For block `j` (0–63) of a packed cell:

```text
shift = 3 - kind
byte  = packed[(j >> shift) & (62 >> shift)]
bit   = (j & (7 >> kind)) * bits
id    = palette[(byte >> bit) & ((1 << bits) - 1)]
```

Where cell `c` (0–511) and block `j` land in the 32,768-byte half (which is in the [XZY order](./chunks-nbt#block-index)):

```text
index = ((c & 0x180) << 6) | ((c & 0x060) << 4) | ((c & 0x01F) << 2)
      | ((j & 0x30) << 7)  | ((j & 0x0C) << 5)  |  (j & 0x03)
```

Writing every cell as 64 plain bytes is valid and simple: size `1024 + 32768`, with `idx = 3 | ((cell * 64) << 1)`.

## Nibble storage (data and light)

`i32` plane count, then `128 + planes × 128` bytes: a **plane index per y** (128 bytes), then the stored planes, each 256 nibbles.

| Plane index | Meaning |
|---|---|
| `128` | The whole layer is 0 |
| `129` | The whole layer is 15 (light storages) |
| other | Number of a stored plane |
