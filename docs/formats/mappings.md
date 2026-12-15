# How the mappings are made

A converter is only as good as its tables. MCToolKit's are generated **from the games themselves**, with no third-party mapping data, by `mctk-gen`.

## Java ↔ Bedrock block states

| Input | Source |
|---|---|
| Java blocks, properties and defaults | The `--reports` output of the Java 26.3 server |
| Bedrock blocks and states | Probed on the real Bedrock Dedicated Server 1.26.61 |

**The trick for relating them:** both servers upgrade the same pre-flattening blocks (numeric id and data value). Feeding both the same old world shows which Java state is which Bedrock state, through their shared ancestor.

What the old blocks cannot teach (directions, doors, beds, signs, and blocks added since) is written as rules, and every result is checked against the Bedrock registry.

## Items and entities

- **Items:** the Java 26.3 item list with each item's Bedrock name. Most match; renames and color data values are rules.
- **Entities:** the Bedrock server summons every entity type, as it spawns and as a baby, and the `definitions` it saves are recorded as they are. Projectiles cannot be summoned, so they have none.
- **Biomes:** the numeric ids the Bedrock server saved for each biome; legacy ids are the same numbers in both editions.

## Old worlds

For worlds from before Java 1.13 or Bedrock 1.2.13, a real Java server and a real Bedrock server each upgraded a world holding every id and data value, and the results were read back. Old string ids (`minecraft:log`) and pre-1.11 entity names (`Pig`) come from the Java game's own data fixers.

## Item data across Java versions

The same method applies to item formats. Rules were checked against what a real server does when upgrading:

| Rules | Checked against |
|---|---|
| Item components | A 26.3 server upgrading a 1.20.1 world |
| Entities | A 26.3 server upgrading a 1.20.1 world |
| 1.20.5 – 1.21.4 item forms | A 1.21.11 server upgrading chests filled by 1.20.5, 1.21.1, 1.21.3 and 1.21.4 servers |

Full provenance is in [`NOTICE.md`](https://github.com/TwoPlayz/MCToolKit/blob/main/crates/mctk-mapping/data/NOTICE.md).
