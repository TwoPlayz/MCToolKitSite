# Building from source

## Prerequisites

- **Rust 1.85 or newer** (stable), from [rustup](https://rustup.rs/)
  - Windows: [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with *Desktop development with C++*
  - Linux: `build-essential` plus windowing and file-dialog packages, e.g. `sudo apt install build-essential pkg-config libgtk-3-dev libxkbcommon-dev libwayland-dev libx11-dev`
  - macOS: `xcode-select --install`
- **Git**

Developed and tested on Windows. The Linux and macOS builds come from the same sources and have had little use.

## Build

```powershell
git clone https://github.com/TwoPlayz/MCToolKit.git
```

```powershell
cd MCToolKit
```

```powershell
cargo build --release
```

The programs are written to `target/release/`: `MCToolKit.exe` (the app) and `mctk.exe` (command line). Use `--release`; conversion and rendering are many times slower in a debug build.

## Crates

| Crate | Purpose |
|---|---|
| `mctk-nbt` | NBT codec (big and little endian), compression detection, SNBT |
| `mctk-anvil` | Java Anvil region files |
| `mctk-java` | Java world model: `level.dat`, dimensions, chunks of every era |
| `mctk-leveldb` | Pure-Rust LevelDB reader and writer with Mojang's compression |
| `mctk-bedrock` | Bedrock folders and `.mcworld`, chunk keys, subchunks, biomes |
| `mctk-console` | Xbox 360, PS3 and Wii U saves |
| `mctk-mapping` | Block, biome, item and entity tables |
| `mctk-convert` | Edition conversion, every path on the shared multi-core scheduler |
| `mctk-par` | The one scheduler every converter, the database writer and the scans use to spread work over the cores |
| `mctk-prune` | The pruner |
| `mctk-registry` | Block and state registries of every Java and Bedrock version |
| `mctk-replace` | Finding and replacing blocks across editions |
| `mctk-gen` | Generates the data tables from the games' own files |
| `mctk-world` | Edition detection and chunk listing |
| `mctk-cli` | The command-line tool |
| `mctk-gui` | The desktop app |

## Contributing

Bug reports, conversion problems, mappings and pull requests are welcome. Read [CONTRIBUTING.md](https://github.com/TwoPlayz/MCToolKit/blob/main/CONTRIBUTING.md) and run `cargo test --workspace --release` before opening a pull request.
