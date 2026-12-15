---
layout: home

hero:
  name: MCToolKit
  text: Your Minecraft world, on any edition
  tagline: Convert between Java, Bedrock and Legacy Console, prune chunks, edit NBT, and explore and edit a world in 3D. Written in Rust, free and open source.
  image:
    src: /screenshots/world-explorer.png
    alt: The World Explorer showing a world in 3D

features:
  - title: Converter
    details: Java 1.8 to 26.3, Bedrock, Xbox 360 and PS3, with a replace step for blocks the target cannot hold.
    link: /guide/converter
  - title: World Explorer
    details: A 3D view and flat map with real blocks, lighting and mobs, plus brushes, fill, copy, paste and undo.
    link: /guide/world-explorer
  - title: Prune
    details: Remove or keep chunks by box, circle, polygon, split or time spent in them.
    link: /guide/prune
  - title: NBT and GRF editors
    details: A typed tree with undo, a hex editor, and editing for console game rules files.
    link: /guide/editors
  - title: AI (MCP)
    details: Let an AI app build, inspect and convert worlds through MCToolKit.
    link: /guide/ai
  - title: File format notes
    details: What we worked out about console saves, chunk layouts, game rules and Bedrock records.
    link: /formats/
---

::: warning Early and untested
World conversion has been checked against sample worlds on disk, but converted worlds have **not** been opened in Minecraft yet. Keep a backup of your world and expect missing or broken parts. Found a problem? Tell us on [Discord](https://discord.gg/wC6zC93fTS).
:::
