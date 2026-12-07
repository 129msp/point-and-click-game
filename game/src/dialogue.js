// Dialogue: the line at the TOP of the screen, so it never covers Mira,
// Keeper Bara, or the hotspots below it. One speaker, one line, wrapped
// to two rows so it stays readable in a shrunken screenshot.

import { dialogueVisible } from './state.js';

export function drawDialogue(ctx, state) {
  if (!dialogueVisible(state)) return;
  const { speaker, line } = state.dialogue;
  // Panel 42-130: under the top bar (0-34), tall enough to contain a
  // two-row wrapped line.
  ctx.fillStyle = 'rgba(20, 16, 32, 0.88)';
  ctx.fillRect(80, 42, 1120, 88);
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 42, 1120, 88);
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, 104, 70);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '18px system-ui, sans-serif';
  const words = line.split(' ');
  let row = '';
  let y = 98;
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

// Dialogue choices: when Keeper Bara has questions left to answer, a
// box of numbered choices opens under the dialogue panel (which ends at
// y 130). Click one, or press its number key. The box closes when a
// question is answered and none are left, or when Mira walks away.
export const CHOICE_BOX = { x: 80, y: 138, width: 1120, header: 26, row: 30 };

export function choiceAt(state, x, y) {
  if (!state.choices) return null;
  const box = CHOICE_BOX;
  for (let i = 0; i < state.choices.length; i += 1) {
    const ry = box.y + box.header + i * box.row;
    if (x >= box.x && x <= box.x + box.width && y >= ry && y <= ry + box.row) {
      return state.choices[i];
    }
  }
  return null;
}

export function drawChoices(ctx, state) {
  if (!state.choices) return;
  const box = CHOICE_BOX;
  const height = box.header + state.choices.length * box.row + 10;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.88)';
  ctx.fillRect(box.x, box.y, box.width, height);
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.width, height);
  ctx.fillStyle = '#f2c94c';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Ask Keeper Bara — click, or press 1, 2, 3', box.x + 24, box.y + 20);
  state.choices.forEach((choice, i) => {
    const ry = box.y + box.header + i * box.row;
    const hover = state.choiceHover === choice.id;
    if (hover) {
      ctx.fillStyle = 'rgba(242, 201, 76, 0.18)';
      ctx.fillRect(box.x + 6, ry + 2, box.width - 12, box.row - 4);
    }
    ctx.fillStyle = hover ? '#ffe9a8' : '#f2e8d8';
    ctx.font = '17px system-ui, sans-serif';
    ctx.fillText(`${i + 1}.  ${choice.text}`, box.x + 24, ry + 21);
  });
}
