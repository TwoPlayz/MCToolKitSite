# The save archive

What you get after removing the [platform wrapper](./). Three parts: a 12-byte header, the file data, and an index at the end.

## Header

| Offset | Type | Field |
|---|---|---|
| 0 | `u32` | `index_offset` |
| 4 | `u32` | `file_count` |
| 8 | `u16` | `original_version` |
| 10 | `u16` | `version` |

## Index entry (144 bytes)

| Offset | Type | Field |
|---|---|---|
| 0 | 128 bytes | Name, UTF-16, zero-padded |
| 128 | `u32` | Size |
| 132 | `u32` | Offset from the start of the archive |
| 136 | `u64` | Timestamp |

The index ends exactly at the end of the file.

## Gaps and overlaps

Do not assume files are packed back to back. An earlier save we measured held **overlapping entries and gaps**, but the five saves we checked most recently (Wii U, Xbox 360, two PS3 and a copy) have neither: every entry follows the last. Parse by each entry's offset and size, and if you rewrite an archive you have not changed, keep the data area verbatim.

## Names

| Name | Content |
|---|---|
| `level.dat` | World data |
| `r.X.Z.mcr` | Overworld [region](./regions) |
| `DIM-1r.X.Z.mcr` | Nether region (no slash) |
| `DIM1/r.X.Z.mcr` | End region (with slash) |
| `requiredGameRules.grf` | A world's [game rules](./grf), when it has them |

## Byte order

Big-endian on Xbox 360, PS3 and Wii U; little-endian on Windows 64, PS4, Vita and Xbox One. To detect it, parse both ways and take the one whose index fits the file.

## `level.dat`

The console games use McRegion storage (`version` = 19132, not Anvil's 19133). The world size is in [`XZSize` and `HellScale`](./behaviour#world-sizes).
