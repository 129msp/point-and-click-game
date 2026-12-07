// Interface chrome: the top bar with the game's name, the place, and
// the Journal and Hint buttons; and the cursor-action readout at the
// bottom right, which always says what a click will do. This is the
// game's own chrome — a slim dark bar and a paper journal, not a copy
// of any other game's layout.

import { ITEMS } from './inventory.js';
import { hotspotLabel } from './hotspots.js';

export const JOURNAL_BTN = { x: 1020, y: 6, w: 96, h: 22 };
export const HINT_BTN = { x: 1126, y: 6, w: 84, h: 22 };

export function topBarButtonAt(x, y) {
  if (x >= JOURNAL_BTN.x && x <= JOURNAL_BTN.x + JOURNAL_BTN.w && y >= JOURNAL_BTN.y && y <= JOURNAL_BTN.y + JOURNAL_BTN.h) return 'journal';
  if (x >= HINT_BTN.x && x <= HINT_BTN.x + HINT_BTN.w && y >= HINT_BTN.y && y <= HINT_BTN.y + HINT_BTN.h) return 'hint';
  return null;
}

function drawButton(ctx, btn, label, active) {
  ctx.fillStyle = active ? 'rgba(242, 201, 76, 0.35)' : 'rgba(255,255,255,0.08)';
  ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
  ctx.strokeStyle = active ? '#f2c94c' : 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);
  ctx.fillStyle = active ? '#ffe9a8' : '#f2e8d8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, btn.x + btn.w / 2, btn.y + 16);
  ctx.textAlign = 'left';
}

export function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(16, 12, 28, 0.92)';
  ctx.fillRect(0, 0, 1280, 34);
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('\u2726  MIRA AND THE LANTERN OF TIDES', 16, 22);
  ctx.fillStyle = '#b8b0c8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE CLIFF  \u00b7  LIGHTHOUSE', 640, 22);
  ctx.textAlign = 'left';
  drawButton(ctx, JOURNAL_BTN, 'Journal  (J)', state.journalOpen);
  drawButton(ctx, HINT_BTN, 'Hint  (H)', false);
}

// The hint for right now, as a line Mira says to herself.
export function hintFor(state) {
  if (state.lensClean) return 'The beam is bright. The ships are safe tonight.';
  if (state.lampLit) return 'The beam is dim — wipe the fogged lens with the lens cloth.';
  if (state.oilInLamp) return 'The lamp is oiled. It only needs a match.';
  if (state.doorOpen) return 'The lamp room is open. The lamp needs oil.';
  if (state.gaveTea && !state.gaveLogbook) return 'Keeper Bara lost his tide logbook — look by the cottage window.';
  if (state.gaveLogbook && !state.metJaka) return 'Old Jaka sits by the rowboat. He looks worried.';
  if (state.metJaka && !state.hasCompass) return 'Jaka\u2019s compass is in the rowboat, under the seat.';
  if (state.hasCompass && !state.gaveCompass) return 'Give the compass back to Old Jaka.';
  if (state.gaveCompass && !state.flagRaised) return 'Raise the storm flag on the signpost.';
  if (state.hasKey) return 'The brass key opens the lamp-room door.';
  if (state.hasKettle) return 'Bring the kettle to Keeper Bara for tea.';
  if (state.talkedKeeper) return 'The kettle sits on the bench by the cottage.';
  return 'Talk to Keeper Bara by the cottage door.';
}

// Bottom-right readout: what the cursor will do if clicked.
export function drawCursorAction(ctx, state) {
  let action = 'Walk the cliff path';
  if (state.selectedItem) {
    const item = ITEMS[state.selectedItem];
    const h = state.hover ? state.hover : null;
    action = h ? `Use ${item.name} on ${hotspotLabel(state, { id: h })}` : `${item.name} — click where to use it`;
  } else if (state.hover) {
    action = hotspotLabel(state, { id: state.hover });
  } else if (state.journalOpen) {
    action = 'Reading the journal';
  }
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CURSOR ACTION', 980, 662);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(action, 980, 684);
}
