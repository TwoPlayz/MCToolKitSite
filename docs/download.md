---
title: Download
---

# Download

<Downloads />

The button above picks the build for the system you are using, and **Other downloads** lists every file in case it guessed wrong (a Mac's chip, or a 32-bit Windows, cannot always be told from a web page).

| File | For |
|---|---|
| `windows-x64.zip` | Windows 10 and 11, 64-bit (most PCs). The in-app update installs this one. |
| `win32-x86.zip` | Windows 7 and later: older PCs that cannot run the 64-bit build. A 32-bit program can use only about 2 to 4 GB of memory, so big worlds need more care. |
| `linux-x64.tar.gz` | Linux 64-bit (needs GTK 3 and a recent glibc). |
| `macos-arm64.tar.gz` | macOS on Apple silicon (M1 and newer). |
| `macos-x64.tar.gz` | macOS on Intel. |

Each holds the app (`MCToolKit`) and the [command-line tool](/guide/command-line) (`mctk`).

## Windows

1. Download the zip and extract it anywhere.
2. Run `MCToolKit.exe`. It is a single file that carries its own fonts and icons.

On start-up the app checks GitHub for a newer release. On Windows it downloads it, replaces the running program and starts it. You can turn this off in **Settings → General → Check for Updates on Startup**.

## Linux and macOS

Unpack with `tar -xzf` and run `./MCToolKit`. These builds are not signed or notarized, and they have had little use: reports are welcome. On macOS, if the system says the program cannot be opened, remove the quarantine mark once with `xattr -dr com.apple.quarantine MCToolKit mctk`, or allow it in **System Settings → Privacy & Security**. Updates are manual: the app opens the release page.

## If the window does not open

The window is drawn through the graphics card. Choose another graphics API in **Settings → Graphics** (Vulkan, DirectX 12, DirectX 11 or OpenGL), or start the app with `--renderer vulkan`, `dx12`, `dx11` or `gl`. DirectX 11 is the choice for old graphics cards on Windows, and needs nothing installed.
## Before you convert or edit

- Keep your own backup of the world.
- Close the world in Minecraft (or your emulator) first.
- Conversion is not perfect: the report at the end lists what could not be carried over.
