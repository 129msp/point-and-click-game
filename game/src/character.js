// Mira, the apprentice: a small red-cloaked figure who reads by silhouette.
// She walks to a clicked point, then the game runs the interaction she was
// sent to do. Keeper Bara, the old keeper, stands by the cottage door.

export function updateMira(state, dt) {
  if (!state.miraWalking) return;
  const speed = 260;
  const dx = state.miraTargetX - state.miraX;
  const step = speed * dt;
  if (Math.abs(dx) <= step) {
    state.miraX = state.miraTargetX;
    state.miraWalking = false;
  } else {
    state.miraX += Math.sign(dx) * step;
    state.miraFacing = Math.sign(dx);
  }
  state.time += 0;
}

export function walkTo(state, x, onArrive) {
  state.miraTargetX = Math.max(120, Math.min(1180, x));
  state.miraWalking = true;
  state.pendingArrive = onArrive || null;
}

export function drawMira(ctx, state) {
  const x = state.miraX;
  const groundY = 640;
  const bob = state.miraWalking ? Math.sin(state.time * 14) * 3 : Math.sin(state.time * 2) * 1;
  const facing = state.miraFacing;

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, groundY + 4, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Red cloak: a clear silhouette, hood and all.
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(x, groundY - 78 + bob);
  ctx.quadraticCurveTo(x - 18, groundY - 60 + bob, x - 16, groundY - 6);
  ctx.lineTo(x + 16, groundY - 6);
  ctx.quadraticCurveTo(x + 18, groundY - 60 + bob, x, groundY - 78 + bob);
  ctx.closePath();
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#a93226';
  ctx.beginPath();
  ctx.arc(x, groundY - 82 + bob, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2d5a8';
  ctx.beginPath();
  ctx.arc(x + facing * 4, groundY - 82 + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  // Lantern in her hand, warm glow.
  ctx.fillStyle = '#f2c94c';
  ctx.fillRect(x + facing * 16, groundY - 40 + bob, 8, 12);
  ctx.fillStyle = 'rgba(255, 217, 138, 0.3)';
  ctx.beginPath();
  ctx.arc(x + facing * 20, groundY - 34 + bob, 16, 0, Math.PI * 2);
  ctx.fill();
  // A red scarf, fluttering in the sea wind.
  ctx.fillStyle = '#c0392b';
  const flutter = Math.sin(state.time * 6) * 5;
  ctx.beginPath();
  ctx.moveTo(x - facing * 4, groundY - 52 + bob);
  ctx.lineTo(x - facing * 22, groundY - 46 + bob + flutter);
  ctx.lineTo(x - facing * 4, groundY - 44 + bob);
  ctx.closePath();
  ctx.fill();
  // Walking legs: two short steps swinging under the cloak.
  if (state.miraWalking) {
    const swing = Math.sin(state.time * 14) * 7;
    ctx.strokeStyle = '#2a2a3a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 4, groundY - 10);
    ctx.lineTo(x - 4 + swing, groundY);
    ctx.moveTo(x + 4, groundY - 10);
    ctx.lineTo(x + 4 - swing, groundY);
    ctx.stroke();
  }
}

export function drawKeeper(ctx, state) {
  const x = 250;
  const groundY = 640;
  const bob = Math.sin(state.time * 1.5) * 1.5;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, groundY + 4, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Old keeper: navy coat, white beard, walking stick.
  ctx.fillStyle = '#2a3a5e';
  ctx.beginPath();
  ctx.moveTo(x, groundY - 86 + bob);
  ctx.quadraticCurveTo(x - 22, groundY - 60 + bob, x - 20, groundY - 6);
  ctx.lineTo(x + 20, groundY - 6);
  ctx.quadraticCurveTo(x + 22, groundY - 60 + bob, x, groundY - 86 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e8d8';
  ctx.beginPath();
  ctx.arc(x, groundY - 92 + bob, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.moveTo(x - 10, groundY - 84 + bob);
  ctx.quadraticCurveTo(x, groundY - 66 + bob, x + 10, groundY - 84 + bob);
  ctx.closePath();
  ctx.fill();
  // Walking stick.
  ctx.strokeStyle = '#6b4a2e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 24, groundY - 70 + bob);
  ctx.lineTo(x + 28, groundY - 2);
  ctx.stroke();
  // Name tag above his head.
  ctx.fillStyle = 'rgba(20, 16, 32, 0.75)';
  ctx.fillRect(x - 42, groundY - 128 + bob, 84, 22);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Keeper Bara', x, groundY - 113 + bob);
}

export function drawCat(ctx, state) {
  // Momo the cat, curled on the cottage roof. Her tail sways slowly;
  // it flicks faster once Mira has petted her.
  const x = 200;
  const y = 352;
  const sway = Math.sin(state.time * (state.catPetted ? 4 : 1.2)) * 6;
  // Tail.
  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 22, y - 4);
  ctx.quadraticCurveTo(x + 34, y - 18, x + 30 + sway, y - 30);
  ctx.stroke();
  // Body and head, dark grey against the terracotta roof.
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath();
  ctx.ellipse(x, y, 26, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 22, y - 10, 10, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(x - 30, y - 16);
  ctx.lineTo(x - 28, y - 26);
  ctx.lineTo(x - 22, y - 18);
  ctx.closePath();
  ctx.moveTo(x - 16, y - 18);
  ctx.lineTo(x - 14, y - 28);
  ctx.lineTo(x - 10, y - 17);
  ctx.closePath();
  ctx.fill();
  // Eyes: two warm dots.
  ctx.fillStyle = '#f2c94c';
  ctx.beginPath();
  ctx.arc(x - 25, y - 11, 1.6, 0, Math.PI * 2);
  ctx.arc(x - 19, y - 11, 1.6, 0, Math.PI * 2);
  ctx.fill();
}

// Old Jaka the fisherman, sitting by his rowboat with his net. A
// second face in the scene: he remembers Mira, and he remembers what
// she did for him.
export function drawJaka(ctx, state, t) {
  const x = 210;
  const y = 640;
  // Sitting body: blue coat, hunched over the net.
  ctx.fillStyle = '#3a5a7a';
  ctx.beginPath();
  ctx.moveTo(x - 22, y);
  ctx.lineTo(x - 18, y - 34);
  ctx.quadraticCurveTo(x, y - 44, x + 18, y - 34);
  ctx.lineTo(x + 22, y);
  ctx.closePath();
  ctx.fill();
  // Head with grey beard and a wide straw hat.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 50, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 44);
  ctx.quadraticCurveTo(x, y - 30, x + 10, y - 44);
  ctx.lineTo(x + 6, y - 38);
  ctx.lineTo(x - 6, y - 38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.ellipse(x, y - 58, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b89a5a';
  ctx.beginPath();
  ctx.arc(x, y - 60, 10, Math.PI, 0);
  ctx.fill();
  // His net, spread on the ground beside him, swaying gently.
  ctx.strokeStyle = '#c9b98a';
  ctx.lineWidth = 1;
  const sway = Math.sin(t * 0.8) * 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 26 + sway, y - 8 + i * 3);
    ctx.lineTo(x + 52 + sway, y - 4 + i * 3);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8a7a5a';
  ctx.beginPath();
  ctx.moveTo(x + 26, y - 8);
  ctx.lineTo(x + 52, y - 4);
  ctx.moveTo(x + 26, y + 4);
  ctx.lineTo(x + 52, y + 8);
  ctx.stroke();
}
