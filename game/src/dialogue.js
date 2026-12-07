// Dialogue: the line at the TOP of the screen, so it never covers Mira,
// Keeper Bara, or the hotspots below it. One speaker, one line, wrapped
// to two rows so it stays readable in a shrunken screenshot.

import { dialogueVisible } from './state.js';

export function drawDialogue(ctx, state) {
  if (!dialogueVisible(state)) return;
  const { speaker, line } = state.dialogue;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.88)';
  ctx.fillRect(80, 18, 1120, 76);
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 18, 1120, 76);
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, 104, 46);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '18px system-ui, sans-serif';
  const words = line.split(' ');
  let row = '';
  let y = 74;
  for (const word of words) {
    const test = row ? `${row} ${word}` : word;
    if (ctx.measureText(test).width > 1060 && row) {
      ctx.fillText(row, 104, y);
      row = word;
      y += 22;
    } else {
      row = test;
    }
  }
  ctx.fillText(row, 104, y);
}

export function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(20, 16, 32, 0.82)';
  ctx.fillRect(290, 180, 700, 150);
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(290, 180, 700, 150);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mira and the Lantern of Tides', 640, 232);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillText('A point and click tale — light the lamp before night falls.', 640, 268);
  ctx.fillStyle = '#f2c94c';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('Click anywhere to begin', 640, 306);
}
