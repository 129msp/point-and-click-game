// Mira's journal: her own notebook, opened from the top bar or with J.
// It shows what to do next, the watch log of finished steps, and notes
// she picked up along the way — so the player is never lost. The panel
// is Mira's own voice and layout, not a copy of any other game's.

export const JOURNAL = { x: 760, y: 132, w: 480, h: 486 };
export const JOURNAL_CLOSE = { x: 1196, y: 144, size: 28 };

export function nextObjective(state) {
  if (state.lensClean) return 'Done — the beam is bright, and the ships are safe.';
  if (state.lampLit) return 'Wipe the fogged lens with the lens cloth.';
  if (state.oilInLamp) return 'Light the lamp with the matches.';
  if (state.doorOpen) return 'Pour oil into the lamp.';
  if (state.gaveTea && !state.gaveLogbook) return 'Find Keeper Bara\u2019s lost tide logbook by the cottage window.';
  if (state.hasKey) return 'Open the lamp-room door with the brass key.';
  if (state.gaveLogbook) return 'Light the lamp — then wipe its lens.';
  if (state.hasKettle) return 'Bring the kettle to Keeper Bara for tea.';
  return 'Talk to Keeper Bara by the cottage door.';
}

export function journalSteps(state) {
  return [
    { label: 'Talk to Keeper Bara', done: state.talkedKeeper },
    { label: 'Make tea for the keeper', done: state.gaveTea },
    { label: 'Find the tide logbook', done: state.gaveLogbook },
    { label: 'Open the lamp-room door', done: state.doorOpen },
    { label: 'Oil the lamp', done: state.oilInLamp },
    { label: 'Light the lamp', done: state.lampLit },
    { label: 'Wipe the fogged lens clean', done: state.lensClean },
  ];
}

export function journalNotes(state) {
  const notes = ['The lamp has burned for forty years — Bara\u2019s father lit it before him.'];
  if (state.askedLamp) notes.push('The lens is old glass. The sea air fogs it — wipe it clean before lighting.');
  if (state.catPetted) notes.push('Momo only purrs for friends. She came with the tide, a kitten in a net.');
  if (state.askedStorm) notes.push('The ferry crosses at dusk, and the boats are still out. The light must burn.');
  return notes;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const rows = [];
  let row = '';
  for (const word of words) {
    const test = row ? `${row} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && row) {
      rows.push(row);
      row = word;
    } else {
      row = test;
    }
  }
  if (row) rows.push(row);
  return rows;
}

export function drawJournal(ctx, state) {
  const p = JOURNAL;
  // Build the text rows first, so the panel fits its content.
  ctx.font = '17px system-ui, sans-serif';
  const nextRows = wrapText(ctx, nextObjective(state), p.w - 48);
  ctx.font = '15px system-ui, sans-serif';
  const noteRows = [];
  for (const note of journalNotes(state)) {
    for (const row of wrapText(ctx, '\u2014 ' + note, p.w - 48)) noteRows.push(row);
    noteRows.push('');
  }
  const shownNoteRows = noteRows.slice(0, 6);
  const height = 70 + 20 + nextRows.length * 20 + 8 + 20 + 7 * 21 + 8 + 20 + shownNoteRows.length * 17 + 24;
  const h = Math.min(height, 486);

  ctx.fillStyle = 'rgba(232, 213, 168, 0.97)';
  ctx.fillRect(p.x, p.y, p.w, h);
  ctx.strokeStyle = '#5a3a28';
  ctx.lineWidth = 3;
  ctx.strokeRect(p.x, p.y, p.w, h);
  ctx.fillStyle = '#2a1e12';
  ctx.textAlign = 'left';

  // Title and close button.
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('Mira\u2019s Journal', p.x + 24, p.y + 40);
  const c = JOURNAL_CLOSE;
  ctx.strokeStyle = '#2a1e12';
  ctx.lineWidth = 2;
  ctx.strokeRect(c.x, c.y, c.size, c.size);
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('\u00d7', c.x + c.size / 2, c.y + 21);
  ctx.textAlign = 'left';

  let y = p.y + 70;
  // Next objective.
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = '#8a5a1e';
  ctx.fillText('NEXT ON THE WATCH', p.x + 24, y);
  y += 20;
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillStyle = '#2a1e12';
  for (const row of nextRows) {
    ctx.fillText(row, p.x + 24, y);
    y += 20;
  }
  y += 8;
  // Watch log.
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = '#8a5a1e';
  ctx.fillText('WATCH LOG', p.x + 24, y);
  y += 20;
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = '#2a1e12';
  for (const step of journalSteps(state)) {
    ctx.fillText(step.done ? '\u2713  ' + step.label : '\u25cb  ' + step.label, p.x + 24, y);
    y += 21;
  }
  y += 8;
  // Notes.
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = '#8a5a1e';
  ctx.fillText('NOTES IN THE MARGIN', p.x + 24, y);
  y += 20;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillStyle = '#4a3626';
  for (const row of shownNoteRows) {
    if (row) ctx.fillText(row, p.x + 24, y);
    y += 17;
  }
}
