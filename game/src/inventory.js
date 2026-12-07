// Inventory: the strip at the bottom of the screen. Two objects must be
// visible in the screenshots, so the strip is always drawn, with empty
// slots shown as outlines when Mira carries nothing yet.

export const ITEMS = {
  kettle: { name: 'Kettle', color: '#8a9a9a', glyph: 'K' },
  oil: { name: 'Oil can', color: '#c98a2e', glyph: 'O' },
  matches: { name: 'Matches', color: '#c0392b', glyph: 'M' },
  brassKey: { name: 'Brass key', color: '#f2c94c', glyph: 'K' },
  logbook: { name: 'Logbook', color: '#7a9a6a', glyph: 'L' },
  lensCloth: { name: 'Lens cloth', color: '#e8e8f2', glyph: 'C' },
  compass: { name: 'Brass compass', color: '#f2c94c', glyph: 'O' },
  stormFlag: { name: 'Storm flag', color: '#c0392b', glyph: 'F' },
};

const STRIP = { x: 340, y: 648, slot: 64, gap: 12 };

export function inventorySlots(state) {
  const slots = [];
  for (let i = 0; i < 4; i += 1) {
    slots.push({
      id: state.inventory[i] || null,
      x: STRIP.x + i * (STRIP.slot + STRIP.gap),
      y: STRIP.y,
      size: STRIP.slot,
    });
  }
  return slots;
}

export function slotAt(state, x, y) {
  for (const slot of inventorySlots(state)) {
    if (x >= slot.x && x <= slot.x + slot.size && y >= slot.y && y <= slot.y + slot.size) return slot;
  }
  return null;
}

export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'kettle') {
    ctx.fillStyle = '#8a9a9a';
    ctx.beginPath();
    ctx.arc(0, 2, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.lineTo(-18, -10);
    ctx.lineTo(-14, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a6a6a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(10, 0, 7, -1.2, 1.2);
    ctx.stroke();
    ctx.fillStyle = '#5a6a6a';
    ctx.fillRect(-4, -13, 8, 3);
  } else if (id === 'oil') {
    ctx.fillStyle = '#c98a2e';
    ctx.fillRect(-10, -6, 16, 16);
    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.lineTo(16, -12);
    ctx.lineTo(16, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a5a1e';
    ctx.fillRect(-4, -11, 8, 5);
  } else if (id === 'matches') {
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(-11, -2, 22, 12);
    ctx.strokeStyle = '#e8d5a8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -2);
    ctx.lineTo(-8, -12);
    ctx.moveTo(2, -2);
    ctx.lineTo(4, -12);
    ctx.stroke();
    ctx.fillStyle = '#f2c94c';
    ctx.beginPath();
    ctx.arc(-8, -13, 2, 0, Math.PI * 2);
    ctx.arc(4, -13, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'brassKey') {
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-7, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(14, 0);
    ctx.moveTo(9, 0);
    ctx.lineTo(9, 6);
    ctx.moveTo(13, 0);
    ctx.lineTo(13, 6);
    ctx.stroke();
  } else if (id === 'logbook') {
    ctx.fillStyle = '#7a9a6a';
    ctx.fillRect(-10, -12, 20, 24);
    ctx.fillStyle = '#e8e8d8';
    ctx.fillRect(-6, -12, 2, 24);
    ctx.strokeStyle = '#2a1e12';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(7, -6);
    ctx.moveTo(0, 0);
    ctx.lineTo(7, 0);
    ctx.moveTo(0, 6);
    ctx.lineTo(7, 6);
    ctx.stroke();
  } else if (id === 'lensCloth') {
    ctx.fillStyle = '#e8e8f2';
    ctx.beginPath();
    ctx.moveTo(-11, -8);
    ctx.lineTo(11, -8);
    ctx.lineTo(8, 10);
    ctx.lineTo(-8, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#9a9ab2';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-11, -8);
    ctx.lineTo(8, 10);
    ctx.stroke();
  } else if (id === 'compass') {
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(7, -4);
    ctx.lineTo(0, 0);
    ctx.lineTo(-7, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2e8d8';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'stormFlag') {
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -12);
    ctx.lineTo(-8, 12);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(-8, -12);
    ctx.lineTo(10, -8);
    ctx.lineTo(-8, -4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(20, 16, 32, 0.85)';
  ctx.fillRect(320, 636, 640, 84);
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(320, 636, 640, 84);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Pack — click an item, then click where to use it', 336, 662);
  for (const slot of inventorySlots(state)) {
    const selected = slot.id && state.selectedItem === slot.id;
    ctx.fillStyle = selected ? 'rgba(242, 201, 76, 0.35)' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(slot.x, slot.y + 4, slot.size, slot.size - 8);
    ctx.strokeStyle = selected ? '#f2c94c' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.strokeRect(slot.x, slot.y + 4, slot.size, slot.size - 8);
    if (slot.id) {
      drawItemIcon(ctx, slot.id, slot.x + slot.size / 2, slot.y + 28);
      const item = ITEMS[slot.id];
      ctx.fillStyle = '#f2e8d8';
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, slot.x + slot.size / 2, slot.y + 52);
    }
  }
  // Hint on the right of the strip.
  ctx.fillStyle = '#b8b0c8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    state.lensClean ? 'The beam is bright!' : state.lampLit ? 'The beam is dim — clean the lens!' : 'Light the lamp before night falls',
    944, 700,
  );
  ctx.textAlign = 'left';
}
