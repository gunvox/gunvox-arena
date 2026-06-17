<div align="center">

# GUNVOX Arena

**The browser game client for GUNVOX — Three.js voxel artillery, no install.**

[![Three.js](https://img.shields.io/badge/Three.js-r160-000000?logo=threedotjs&logoColor=white)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

[Play](https://gunvox.fun) · [Foundry](../gunvox-foundry) · [Relay](../gunvox-relay) · [Docs](../gunvox-codex)

</div>

---

## What is this

`gunvox-arena` is the browser client: the voxel battlefield renderer, the HUD, the wallet connection, and the play hub. It renders the world and captures inputs. It holds **no authority** over match outcome. For online play it sends inputs to [gunvox-relay](../gunvox-relay) and plays back authoritative state.

The MVP versus AI is already playable at [gunvox.fun](https://gunvox.fun): 4 mobiles, 6 biome maps, the 10-turn wind cycle, set-and-lock power, fuel-limited movement, destructible terrain with knockback and fall damage, a ballistic AI, procedural audio, and a full HUD.

---

## Screens

| Route | Screen |
|-------|--------|
| `/` | Play hub: Battle vs AI, Wager Duel, Ranked, Tournaments, Spectate, Locker |
| `/play` | The game canvas (vs AI or matched PvP) |
| `/wager` | Stake select + escrow + matchmaking |
| `/ladder` | Season ELO leaderboard + rewards |
| `/cups` | Tournament brackets + battle pass |
| `/spectate` | Live matches + spectator betting |
| `/locker` | Cosmetics + equipped loadout |
| `/docs` | How to play + tokenomics + fairness |

> Screenshots: `docs/screenshots/` _(placeholder)_

---

## Controls

```
A/D move (MOVE FUEL) · W/S aim · Q/E power · tap SPACE fire
hold SPACE charge sweep · scroll zoom · drag pan
```

---

## Quick Start

```bash
git clone https://github.com/gunvox/gunvox-arena.git
cd gunvox-arena
npm install

npm run dev       # local dev server
npm run build     # production bundle
npm run preview   # preview the build
```

Set the relay/API endpoints via env:

```bash
# .env
VITE_API_URL=https://api.gunvox.fun
VITE_WS_URL=wss://relay.gunvox.fun
```

---

## Tech Stack

| Concern | Choice |
|---------|--------|
| Rendering | Three.js (voxel battlefield, shells, craters) |
| Build | Vite |
| Language | TypeScript |
| Shell UI | React |
| Wallet | Solana wallet adapter (Phantom / Solflare / Backpack) |
| Networking | `@gunvox/sdk` (HTTP + WSS) |

---

## Deploy

Static bundle. Deploy `dist/` to any CDN/edge host (the live game runs on `gunvox.fun`). Run a Safe-Browsing scan on the live domain before each deploy.

---

<div align="center">
<sub>

`$GUNVOX` is a utility and access token for a skill-based game. Not an investment or financial advice. You can lose staked tokens. The token never buys aim.

</sub>
</div>
