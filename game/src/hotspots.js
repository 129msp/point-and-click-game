// Hotspots: the clickable things in the scene. Each one knows where it is,
// what the cursor should say, and what happens when Mira reaches it.
// The puzzle logic lives here, next to the hotspot it belongs to.

import { addItem, removeItem, hasItem, say } from './state.js';

export const HOTSPOTS = [
  { id: 'keeper', label: 'Talk to Keeper Bara', x: 250, y: 560, r: 70 },
  { id: 'kettle', label: 'Take the kettle', x: 375, y: 515, r: 45 },
  { id: 'oil', label: 'Take the oil can', x: 468, y: 540, r: 45 },
  { id: 'matches', label: 'Take the matches', x: 137, y: 440, r: 40 },
  { id: 'door', label: 'Lamp-room door', x: 1076, y: 530, r: 55 },
  { id: 'lamp', label: 'The lighthouse lamp', x: 1076, y: 150, r: 70 },
];

export function hotspotAt(state, x, y) {
  // Topmost first: the lamp and the door are small, the keeper is big.
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    if (h.id === 'kettle' && state.hasKettle) continue;
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'matches' && state.hasMatches) continue;
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

export function hotspotLabel(state, h) {
  if (h.id === 'keeper') return state.gaveTea ? 'Talk to Keeper Bara' : 'Talk to Keeper Bara';
  if (h.id === 'door') return state.doorOpen ? 'Open lamp-room door' : 'Locked lamp-room door';
  if (h.id === 'lamp') return state.lampLit ? 'The lit lamp' : 'The dark lamp';
  return h.label;
}

function useSelectedOn(state, h) {
  const item = state.selectedItem;
  if (!item) return false;
  if (h.id === 'keeper' && item === 'kettle') {
    state.hasKettle = true;
    state.gaveTea = true;
    removeItem(state, 'kettle');
    addItem(state, 'brassKey');
    state.hasKey = true;
    say(state, 'Keeper Bara', 'Ah, tea! You are a good apprentice, Mira. Take the brass key — the lamp room is yours.', 7);
    return true;
  }
  if (h.id === 'door' && item === 'brassKey') {
    state.doorOpen = true;
    say(state, 'Mira', 'The brass key turns. The lamp room is open.', 5);
    return true;
  }
  if (h.id === 'lamp' && item === 'oil') {
    if (!state.doorOpen) {
      say(state, 'Mira', 'I cannot reach the lamp — the lamp-room door is locked.', 5);
      return true;
    }
    state.oilInLamp = true;
    removeItem(state, 'oil');
    say(state, 'Mira', 'Oil glugs into the lamp. Now it only needs a flame.', 5);
    return true;
  }
  if (h.id === 'lamp' && item === 'matches') {
    if (!state.oilInLamp) {
      say(state, 'Mira', 'The lamp is dry. A match alone will not light it — it needs oil first.', 6);
      return true;
    }
    state.lampLit = true;
    state.won = true;
    state.winTime = state.time;
    removeItem(state, 'matches');
    say(state, 'Mira', 'The light is lit! The ships will see the shore tonight.', 7);
    return true;
  }
  say(state, 'Mira', 'That does not work here.', 4);
  return true;
}

export function activateHotspot(state, h) {
  if (state.selectedItem) return useSelectedOn(state, h);
  if (h.id === 'keeper') {
    state.talkedKeeper = true;
    if (state.lampLit) {
      say(state, 'Keeper Bara', 'You did it, Mira! Look at that light — the tide is safe tonight.', 7);
    } else if (state.gaveTea) {
      say(state, 'Keeper Bara', 'The key is yours. Light the lamp, Mira — the tide waits for no one.', 6);
    } else if (state.hasKettle) {
      say(state, 'Keeper Bara', 'You found the kettle! Bring it here and I will make us tea.', 6);
    } else {
      say(state, 'Keeper Bara', 'My knees will not climb the tower, Mira. Bring me a cup of tea and I will give you the lamp-room key.', 7);
    }
    return;
  }
  if (h.id === 'kettle') {
    state.hasKettle = true;
    addItem(state, 'kettle');
    say(state, 'Mira', 'The kettle — still warm. Keeper Bara will love a cup of tea.', 5);
    return;
  }
  if (h.id === 'oil') {
    state.hasOil = true;
    addItem(state, 'oil');
    say(state, 'Mira', 'The oil can. The lamp drinks this.', 5);
    return;
  }
  if (h.id === 'matches') {
    state.hasMatches = true;
    addItem(state, 'matches');
    say(state, 'Mira', 'Matches, dry in their box. One spark is all the lamp needs.', 5);
    return;
  }
  if (h.id === 'door') {
    if (state.doorOpen) {
      say(state, 'Mira', 'The lamp room stands open. The lamp is just up the stairs.', 5);
    } else if (hasItem(state, 'brassKey')) {
      say(state, 'Mira', 'The brass key should open this. Select it in my pack, then click the door.', 6);
    } else {
      say(state, 'Mira', 'Locked. The brass key must open it — Keeper Bara keeps it.', 6);
    }
    return;
  }
  if (h.id === 'lamp') {
    if (state.lampLit) {
      say(state, 'Mira', 'The beam sweeps the sea. Every ship can find the shore now.', 6);
    } else if (!state.doorOpen) {
      say(state, 'Mira', 'The lamp sits high in its room, behind a locked door.', 5);
    } else if (!state.oilInLamp) {
      say(state, 'Mira', 'The lamp is dry. It needs oil before any flame.', 5);
    } else {
      say(state, 'Mira', 'The lamp is oiled and waiting. It only needs a match.', 5);
    }
  }
}

export function drawHotspotGlows(ctx, state) {
  const pulse = 0.5 + Math.sin(state.time * 3) * 0.25;
  for (const h of HOTSPOTS) {
    if (h.id === 'kettle' && state.hasKettle) continue;
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'matches' && state.hasMatches) continue;
    const isHover = state.hover === h.id;
    ctx.strokeStyle = isHover ? `rgba(255, 220, 120, ${0.95})` : `rgba(255, 220, 120, ${pulse})`;
    ctx.lineWidth = isHover ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Labels are always drawn, not only on hover: a static screenshot
    // must show that each hotspot is usable, with its name on it.
    // A label that would fall behind the inventory strip (y 636+) is
    // drawn above its hotspot instead, and never over Keeper Bara's tag.
    const label = hotspotLabel(state, h);
    ctx.font = '14px system-ui, sans-serif';
    const w = ctx.measureText(label).width + 18;
    let ly = h.y + h.r * 0.8 + 8;
    if (ly + 24 > 632) ly = h.y - h.r * 0.8 - 32;
    ctx.fillStyle = 'rgba(20, 16, 32, 0.85)';
    ctx.fillRect(h.x - w / 2, ly, w, 24);
    ctx.fillStyle = isHover ? '#ffe9a8' : '#f2e8d8';
    ctx.textAlign = 'center';
    ctx.fillText(label, h.x, ly + 17);
  }
}
