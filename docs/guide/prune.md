# Prune

![The Prune tab with a box picking chunks on the map](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/pruner.png)

Prune removes chunks from a world, or keeps only the chunks you select. Draw shapes on the map; layers combine as a union.

| Shape | Command-line form |
|---|---|
| Box | `--box X,Z,WIDTH,HEIGHT` |
| Circle | `--circle X,Z,RADIUS` |
| Split | `--split X,Z,ANGLE` (keeps the right side of a ray heading `ANGLE` degrees, 0 = east) |
| Polygon | `--polygon "X,Z;X,Z;X,Z"` |
| Time | `--time ">=1200"` on `InhabitedTime` ticks (Java and console) |

`--invert` keeps only the selection, and `--dimension` limits pruning to the Overworld (`0`), Nether (`-1`) or End (`1`).

```powershell
mctk prune java world pruned --circle 0,0,500 --time ">=1200"
```

The command line writes a pruned **copy**. Each shape and its inverse were checked to keep exactly the expected chunks, byte for byte.
