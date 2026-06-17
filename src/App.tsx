/**
 * GUNVOX Arena — app shell.
 *
 * The React shell hosts the play hub and mounts the Three.js battlefield into
 * a canvas. The renderer is authoritative for nothing: online matches relay
 * inputs to gunvox-relay and play back canonical state. See ../README.md.
 *
 * This is a documented skeleton wiring the menu, HUD, and canvas mount points.
 */

import { useEffect, useRef, useState } from "react";
import { GunvoxClient } from "@gunvox/sdk";
import { mountBattlefield } from "./game/battlefield"; // Three.js renderer (skeleton)

type Screen = "hub" | "play" | "wager" | "ladder" | "cups" | "spectate" | "locker";

const gunvox = new GunvoxClient({
  baseUrl: import.meta.env.VITE_API_URL ?? "https://api.gunvox.fun",
  wsUrl: import.meta.env.VITE_WS_URL ?? "wss://relay.gunvox.fun",
});

export default function App() {
  const [screen, setScreen] = useState<Screen>("hub");
  const [wallet, setWallet] = useState<string | null>(null);

  return (
    <div className="gunvox-root">
      <TopBar wallet={wallet} onConnect={setWallet} />
      {screen === "hub" && <PlayHub onSelect={setScreen} />}
      {screen === "play" && <PlayCanvas />}
      {screen === "wager" && <WagerScreen connected={!!wallet} />}
      {screen === "ladder" && <Ladder />}
      {/* cups / spectate / locker mount their own screens */}
    </div>
  );
}

function TopBar({
  wallet,
  onConnect,
}: {
  wallet: string | null;
  onConnect: (w: string) => void;
}) {
  return (
    <header className="topbar">
      <span className="brand">GUNVOX</span>
      <div className="actions">
        <button aria-label="sound">🔊</button>
        <button aria-label="music">🎵</button>
        {wallet ? (
          <span className="wallet">{wallet.slice(0, 4)}…{wallet.slice(-4)}</span>
        ) : (
          <button onClick={() => onConnect("9xQ...demo")}>Connect Wallet</button>
        )}
      </div>
    </header>
  );
}

function PlayHub({ onSelect }: { onSelect: (s: Screen) => void }) {
  const items: Array<[string, Screen, string]> = [
    ["▶ BATTLE vs AI", "play", "free, no wallet"],
    ["⚔ WAGER DUEL", "wager", "stake $GUNVOX, winner takes pot"],
    ["🏅 RANKED", "play", "free ELO ladder"],
    ["🏆 TOURNAMENTS", "cups", "weekly brackets"],
    ["👁 SPECTATE", "spectate", "watch + bet, tier-gated"],
    ["🎨 LOCKER", "locker", "cosmetics / battle pass"],
  ];
  return (
    <main className="hub">
      <h1 className="tagline">Read the wind. Lob the shot. Take the pot.</h1>
      <div className="menu">
        {items.map(([label, target, hint]) => (
          <button key={label} className="menu-item" onClick={() => onSelect(target)}>
            <span>{label}</span>
            <small>{hint}</small>
          </button>
        ))}
      </div>
    </main>
  );
}

function PlayCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const dispose = mountBattlefield(ref.current);
    return dispose;
  }, []);
  return (
    <div className="play">
      <canvas ref={ref} className="battlefield" />
      <Hud />
    </div>
  );
}

function Hud() {
  return (
    <div className="hud">
      <div className="hud-row">ANGLE 54° · 🌬 WIND →→ 72 (stable 6 turns)</div>
      <div className="hud-row">⚡ SUPER SHOT 58% · ⛽ MOVE FUEL 74%</div>
      <div className="hud-row power">POWER 78 / 100 · [🔥 FIRE]</div>
    </div>
  );
}

function WagerScreen({ connected }: { connected: boolean }) {
  const [stake, setStake] = useState(100);
  if (!connected) return <p>Connect a wallet to wager.</p>;
  const rakeBps = 800;
  const pot = stake * 2;
  const winnerReceives = pot - Math.floor((pot * rakeBps) / 10_000);
  return (
    <div className="wager">
      <h2>Choose your stake</h2>
      <div className="stakes">
        {[50, 100, 250, 500].map((s) => (
          <button key={s} aria-pressed={s === stake} onClick={() => setStake(s)}>
            {s}
          </button>
        ))}
      </div>
      <p>Pot {pot} · rake {rakeBps / 100}% · winner gets {winnerReceives} $GUNVOX</p>
      <button className="lock" onClick={() => gunvox.createDuel(stake, "1180-1320")}>
        🔒 LOCK STAKE &amp; FIND MATCH
      </button>
      <small>Stakes are held in an on-chain escrow program until result.</small>
    </div>
  );
}

function Ladder() {
  const [rows, setRows] = useState<{ rank: number; handle: string; elo: number }[]>([]);
  useEffect(() => {
    gunvox.getLadder({ season: 1, limit: 10 }).then((l) => setRows(l.entries));
  }, []);
  return (
    <ul className="ladder">
      {rows.map((r) => (
        <li key={r.rank}>#{r.rank} {r.handle} — ELO {r.elo}</li>
      ))}
    </ul>
  );
}
