# Meccha Chameleon

A browser-based, 3D multiplayer camouflage hide-and-seek game designed to be shared in a Free4Talk room.

## Play

https://sycophantismsucks-droid.github.io/meccha-chameleon/

- One player selects Create Room and shares the six-character room code in the Free4Talk room.
- Everyone else selects Join a Room and enters that code.
- The host starts when at least two players are connected. Maximum: 8 players.
- The host is the seeker. Other players are hiders.
- Hiders get 45 seconds to paint and hide. The seeker is held until the hiding phase ends.
- The seeker has 3 minutes to find and catch every hider. Move close and press E.
- If at least one hider survives until the timer expires, the hiders win.

## Controls

- WASD / arrows: move
- Mouse: look around (pointer lock where supported; click-drag fallback)
- Shift: sprint
- Space: jump
- P: toggle paint mode; drag across your chameleon to paint
- E: catch a nearby hider when you are the seeker
- Escape: release pointer lock

## Included

- One 3D multi-area map: The Old Estate, with a central hall, library wing, kitchen wing and garden terrace.
- Modular map registry (src/maps/registry.js) so additional maps can be added without rewriting round/network code.
- Paintable chameleon body, head and limbs; brush size, pigment palette and reset.
- Multiplayer lobby, room codes, up to eight players, synchronized positions and paint, role assignment, hiding/search timers, catching, win conditions and round return.
- Responsive interface and performance-conscious rendering settings.

## Multiplayer transport

The game uses PeerJS for WebRTC peer connections and the public PeerJS signaling service. The room creator's browser is the match host; their tab must remain open. Gameplay data is exchanged between browsers. No microphone is requested or used. A connection can fail on networks that block WebRTC or the signaling service; retrying or using another network may be necessary.

## Hosting

This is a static site. GitHub Pages serves the files; Three.js and PeerJS are loaded from public CDNs. No Node.js installation or separate server is required.

## Project structure

- index.html — entry, lobby and HUD
- style.css — interface
- src/game.js — player, paint, networking and round systems
- src/maps/registry.js — map registry
- src/maps/old-estate.js — initial map

## Testing note

The source has been syntax-checked, but a live multi-browser match and the Free4Talk embedded-app flow still need to be tested in the actual browser/room.