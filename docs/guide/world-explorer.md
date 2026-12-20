# World Explorer

![The World Explorer in 3D](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/world-explorer.png)

A 3D view and flat map of a Java, Bedrock or Console world. Orbit a point with **Fixed Cam**, fly with **Free Cam**, or drop to the flat map with **Top-down**.

The **Edit** tab changes the world and the [**Prune**](/guide/prune) tab removes chunks. Tools are down the left of the view and the chosen tool's settings on the right. Every change can be undone (Ctrl+Z, or right-click Undo for the list of steps) and is written back, with a backup, when you save.

## Tools

| Tool | What it does |
|---|---|
| Select and edit | Click a block, mob or box; move, turn, set block states, change or delete |
| Brush, fill, replace | Spheres, cubes and whole chunks with mixed palettes; paint anywhere, over blocks, or on terrain |
| Copy and paste | Move boxes with a hologram, turn and mirror them |
| Place | A block, armor stand, item frame, minecart, boat or mob |
| Mobs and riders | Add, unmount or delete riders |
| Players and signs | Every saved player stands where they were left, with their name and inventory on hover; right-click to edit their file, or drag the turn handle to face them another way. Signs show their text on both faces |
| Armor stands and frames | Set equipment, pose stands, turn frame items, make frames invisible or fixed |
| Mob menus | Gear, inventory, villager occupation and trades, whole-mob defaults |
| Containers and beacons | Lock containers; set any beacon power and activate or disable it |
| Biome | Paint the game's own 4×4×4 biome cells |
| Potion clouds | Place and edit lingering clouds and mob effects |
| Schematics | Import `.schem`, `.schematic`, structure `.nbt` or `.mcstructure`; export a selection |
| Find | Search for blocks and mobs by name and fly to them |
| Locate | In the NBT Editor, right-click a player, mob, item or block entity (or a player in the Files list) and choose **Locate in Explorer**: the free camera starts a few blocks away, looking at it |
| View | Day or night, full bright, render distance, slicer, free camera, map overview |

## Flat map

![The flat map of a Java world](https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/chunk-locator.png)

## Edition differences

Every edition can place mobs, armor stands, item frames, minecarts, boats, riders and potion clouds, and edit mob gear, villager jobs and trades, armor stand poses, beacons and locks. What an edition does not keep is not offered: Bedrock and the newer console games pose armor stands only in their 13 numbered poses, Bedrock potion clouds cannot hide their particles, and the older console games allow one rider per mount.
