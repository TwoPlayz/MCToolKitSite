# PS3 save folder

A save is a folder named `<TitleID>--<yyMMddHHmmss>`.

| File | Content |
|---|---|
| `GAMEDATA` | The [save archive](./#ps3-gamedata), unprotected and uncompressed |
| `ICON0.PNG` | Menu icon (genuine saves: 320×176) |
| `THUMB` | World thumbnail (genuine saves: 64×64) |
| `PARAM.SFO` | Standard SFO metadata; the world name is `SUB_TITLE` |
| `METADATA` | 256 bytes: sizes and CRC-32s, encrypted |
| `PARAM.PFD` | Version 4 protected-file database signing `PARAM.SFO` and `METADATA` |

Genuine saves do not case file names consistently (`ICON0.PNG`), so match them case-insensitively.

| Region | Title ID |
|---|---|
| US digital | `NPUB31419` |
| US disc | `BLUS31426` |
| EU digital | `NPEB01899` |
| EU disc | `BLES01976` |
| JP digital | `NPJB00539` |

## Account, console and user

All three live in `PARAM.SFO`:

| Field | Content |
|---|---|
| `ACCOUNT_ID` | 16 hex digits, stored as text |
| `PARAMS` offset 24 | User number, `u32` little-endian |
| `PARAMS` offset 28 | PSID, 16 bytes |
| `PARAMS` offset 44 | User number again |

A console that checks these may refuse a save without them.

## METADATA

Plaintext is five big-endian `u32` words followed by zeros:

| Word | Content |
|---|---|
| 0 | Version (2 in a genuine 2013 save, 3 in one a PS3 wrote in 2026; MCToolKit writes 3) |
| 1 | `GAMEDATA` size |
| 2 | `THUMB` size |
| 3 | CRC-32 of `GAMEDATA` |
| 4 | CRC-32 of `THUMB` |

It is encrypted with AES-128, using the first 16 bytes of the file's entry key `K`. For each 16-byte block `n`:

```text
cipher[n] = E(K, plain[n] XOR E(K, u64_be(n) || 8 zero bytes))
```

## PARAM.PFD layout

32,768 bytes (`0x8000`). <Badge type="tip" text="Genuine save" />

| Offset | Size | Content |
|---|---|---|
| `0x00` | 8 | Magic `PFDB` (as a `u64`) |
| `0x08` | 8 | Version 4 |
| `0x10` | 16 | IV of the encrypted header |
| `0x20` | 64 | Encrypted: bottom hash (20), top hash (20), hash key (20), tail (4) |
| `0x60` | 24 + 57×8 | Hash table: capacity 57, reserved 114, used 2, then 57 bucket indices |
| `0x240` | 114×`0x110` | Entries |
| `0x7B60` | 57×20 | Bucket hashes |

`PARAM.SFO` is in bucket 8 and `METADATA` in bucket 40.

Each entry: `u64` index, name (65), padding (7), encrypted key (64), four HMAC-SHA1 hashes (80), padding (40), `u64` file size.

The hashes are HMAC-SHA1: a real key is derived from the stored hash key, then used for the per-bucket hashes, the top hash (over the table) and the bottom hash (over the bucket hashes). The 4-byte tail of the header block is not a fixed value (MCToolKit writes `79 9d 3f e1`; a save the PS3 wrote had `ef 34 4e ba`), so do not require one there.

::: info Keys
The fixed keys of the PFD scheme are not reproduced here. They are published in community PS3 save-tool documentation.
:::

## Emulators

For RPCS3 a folder can be written unencrypted: plain `METADATA` and no `PARAM.PFD`. A real console will not accept it.

```powershell
mctk console unprotect-ps3 "path\to\save folder"
```

This changes the folder in place, so keep a copy.
