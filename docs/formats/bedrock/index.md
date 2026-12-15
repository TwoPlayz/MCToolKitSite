# LevelDB and keys

A Bedrock world's data is a LevelDB database in its `db` folder. All integers here are **little-endian**.

## Block compression

Mojang's LevelDB adds compression types to the standard table format:

| Type byte | Compression |
|---|---|
| 0 | None |
| 2 | zlib |
| 4 | Raw deflate (current Bedrock builds) |

A stock LevelDB library will not read types 2 and 4. MCToolKit has its own pure-Rust reader and writer (`mctk-leveldb`).

## Chunk keys

```text
x: i32, z: i32, [dimension: i32], tag: u8, [subchunk y: i8]
```

The dimension is **omitted for the Overworld** (Nether = 1, End = 2). The subchunk byte is present only for `SubChunkPrefix`. So a chunk key is 9, 10, 13 or 14 bytes.

| Tag | Record | Tag | Record |
|---|---|---|---|
| 43 | Data3D | 55 | ConversionData |
| 44 | Version | 56 | BorderBlocks |
| 45 | Data2D | 57 | HardcodedSpawners |
| 46 | Data2DLegacy | 58 | RandomTicks |
| 47 | SubChunkPrefix | 59 | Checksums |
| 48 | LegacyTerrain | 60 | GenerationSeed |
| 49 | BlockEntity | 61 | GeneratedPreCavesAndCliffsBlending |
| 50 | Entity | 62 | BlendingBiomeHeight |
| 51 | PendingTicks | 63 | MetaDataHash |
| 52 | LegacyBlockExtraData | 64 | BlendingData |
| 53 | BiomeState | 65 | ActorDigestVersion |
| 54 | FinalizedState | 118 | LegacyVersion |

Newer game versions add tags, so keep unknown records as they are.

## Telling chunk keys from names

Named keys can be 9 to 14 bytes long too. MCToolKit treats a key as a chunk key only if the dimension is valid, the coordinates are within a reachable world (±30 million blocks), the subchunk byte matches the tag, and an unknown tag is not part of an all-printable key.

## Other keys

| Key | Content |
|---|---|
| `~local_player` | The local player |
| `player_<uuid>` | Other players |
| `actorprefix` + 8-byte id | One entity |
| `digp` + x, z, [dimension] | The entity ids in a chunk |
| `portals`, `BiomeData`, … | World-wide data |
