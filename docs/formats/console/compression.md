# RLE and XMem LZX

## Run-length encoding

Console chunk data is run-length encoded **before** it is compressed. `0xFF` is the escape byte.

| Bytes | Meaning |
|---|---|
| `FF n` with `n < 3` | `n + 1` literal `0xFF` bytes |
| `FF n v` with `n ≥ 3` | `n + 1` copies of `v` |
| anything else | A literal |

```python
def rle_decode(data: bytes) -> bytes:
    out, i = bytearray(), 0
    while i < len(data):
        b = data[i]; i += 1
        if b != 0xFF:
            out.append(b)
            continue
        n = data[i]; i += 1
        if n < 3:
            out += b"\xff" * (n + 1)
        else:
            out += bytes([data[i]]) * (n + 1); i += 1
    return bytes(out)
```

## XMem LZX

The Xbox 360's XCompress framing around a standard LZX bitstream, with a **128 KiB window**. Each frame decompresses to 32 KiB, except possibly the last.

| Frame starts with | Header |
|---|---|
| Not `0xFF` | `u16` compressed block size |
| `0xFF` | `0xFF`, `u16` decompressed frame size, `u16` compressed block size |

The LZX decoder state carries over from frame to frame.

### The terminator <Badge type="tip" text="Genuine save" />

Streams written by the real compressor end with **5 zero bytes**, and a chunk record's length includes them. All 3,564 chunk streams of a genuine Xbox 360 save ended this way (as did 2,588 from another converter).

## The Xbox 360 `savegame.dat` header {#the-xbox-360-savegame-dat-header}

<Badge type="tip" text="Genuine save" />

| Offset | Type | Field |
|---|---|---|
| 0 | `u32` | Count of bytes after this word: `8 + frames + 5` |
| 4 | `u32` | Reserved (0) |
| 8 | `u32` | Decompressed length |
| 12 | bytes | XMem frames, then the 5-byte terminator |

So the word is `frames + 13`, and the meaningful data ends at `4 + word`. A genuine save had 284 bytes of padding after that point, so treat the word as a lower bound on the file length and ignore the rest.

| File measured | Frame bytes | First word | Padding |
|---|---|---|---|
| Genuine console save | 9,429,715 | 9,429,728 | 284 |
| Converter output | 9,258,551 | 9,258,564 | 0 |
