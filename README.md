# Meccha Chameleon

A browser-first 3D hide-and-seek game prototype, built with Three.js.

## Current build
- A single detailed, explorable mansion interior with an overgrown courtyard glimpse.
- Third-person movement, mouse camera, sprinting and jumping.
- A paintable character with a small camouflage pigment palette.
- Procedural environment geometry and lighting; no external model downloads required.

## Run
Open the repository through GitHub Pages, or serve the folder with any static HTTP server. Three.js is imported from jsDelivr as an ES module, so opening `index.html` directly as a local file may be blocked by browser module security.

## Controls
- **WASD / arrows:** move
- **Mouse:** look around (click the world to capture the pointer)
- **Shift:** sprint
- **Space:** jump
- **Paint panel:** select a pigment and drag over the character

## Architecture direction
The map is being kept as a separate world-building layer so future environments can be registered without changing player, painting, or round systems. Multiplayer rounds, seeker logic, map selection and Free4Talk integration are not implemented yet.

## Roadmap
1. Improve the mansion map and character/painting tools.
2. Add hide and seek round states, timers, seeker and hider roles.
3. Add multiplayer synchronization and room integration.
4. Add a map registry and additional maps.
