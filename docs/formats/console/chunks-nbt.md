# NBT chunks

Older console saves store each chunk as big-endian NBT: a McRegion-style `Level` compound with full-height block columns.

| Tag | Content |
|---|---|
| `xPos`, `zPos` | Chunk position |
| `Blocks` | One numeric id per block (32,768 bytes for 128 tall, 65,536 for 256 tall) |
| `Data`, `SkyLight`, `BlockLight` | One nibble per block |
| `HeightMap` | 256 bytes |
| `Biomes` | 256 bytes, indexed `z * 16 + x` |
| `Entities`, `TileEntities`, `TileTicks` | Lists |

## Block index <Badge type="tip" text="Genuine save" />

The column is stored as **two 128-tall halves**, each in XZY order:

```text
index = (y / 128) * 32768 + (y % 128) + z * 128 + x * 2048
```

Checked against bedrock at y = 0 and the `HeightMap` on Xbox 360 and PS3 saves.

In the nibble arrays, an even index is the low nibble and an odd index the high one.
