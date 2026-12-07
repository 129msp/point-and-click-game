// Painting only: the dusk cliff, sea, cottage and lighthouse, drawn fresh
// every frame from canvas shapes and gradients. No image files, no network.
// The lighthouse is the focal point on the right; the cottage anchors the
// left; the path between them is where Mira walks.

export const FIELD = { width: 1280, height: 720, groundY: 560 };

export function drawScene(ctx, state) {
  const W = FIELD.width;
  const H = FIELD.height;
  const t = state.time;

  // Dusk sky: deep violet at the top, amber at the horizon.
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, '#241a4d');
  sky.addColorStop(0.55, '#5b2a5e');
  sky.addColorStop(0.85, '#c96a3b');
  sky.addColorStop(1, '#f2a65a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 520);

  // Low sun, half sunk behind the sea.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(240, 470, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 138, 0.35)';
  ctx.beginPath();
  ctx.arc(240, 470, 70, 0, Math.PI * 2);
  ctx.fill();

  // Full moon with a soft halo, upper left: the second bright anchor
  // balancing the lighthouse on the right. It sits below the top bar
  // and the dialogue panel, so the whole moon stays visible.
  ctx.fillStyle = 'rgba(240, 235, 220, 0.16)';
  ctx.beginPath();
  ctx.arc(120, 170, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0e8d8';
  ctx.beginPath();
  ctx.arc(120, 170, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200, 195, 180, 0.5)';
  ctx.beginPath();
  ctx.arc(110, 163, 6, 0, Math.PI * 2);
  ctx.arc(130, 177, 4, 0, Math.PI * 2);
  ctx.fill();

  // Gulls drifting across the dusk sky.
  ctx.strokeStyle = 'rgba(240, 235, 220, 0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const gx = ((560 + i * 190 + t * 12) % 1300) - 20;
    const gy = 150 + i * 42 + Math.sin(t + i * 2) * 6;
    ctx.beginPath();
    ctx.moveTo(gx - 10, gy);
    ctx.quadraticCurveTo(gx - 4, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 6, gx + 10, gy);
    ctx.stroke();
  }

  // Early stars, fading in with time. They sit below the top bar and
  // dialogue panel, so none of them hides behind the interface.
  ctx.fillStyle = `rgba(255,255,255,${Math.min(0.8, 0.25 + t * 0.01)})`;
  const stars = [[90, 200], [300, 160], [520, 220], [700, 150], [900, 180], [1150, 160], [420, 250], [1020, 240]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Clouds: soft flat bands, drifting slowly. The first band rides
  // low (y 210) so it never crosses the moon at upper left.
  ctx.fillStyle = 'rgba(60, 30, 70, 0.55)';
  ctx.fillRect(120 + Math.sin(t * 0.08) * 24, 210, 260, 26);
  ctx.fillRect(700 + Math.sin(t * 0.06 + 2) * 24, 145, 320, 24);
  ctx.fillRect(400 + Math.sin(t * 0.07 + 4) * 20, 170, 220, 22);

  // Distant headland on the right horizon, behind the sea.
  ctx.fillStyle = '#1e3a4a';
  ctx.beginPath();
  ctx.moveTo(760, 460);
  ctx.quadraticCurveTo(900, 410, 1040, 452);
  ctx.quadraticCurveTo(1150, 420, 1280, 448);
  ctx.lineTo(1280, 460);
  ctx.lineTo(760, 460);
  ctx.closePath();
  ctx.fill();

  // Sea: dark teal with a sunlit path and slow waves, full width so no
  // hard vertical edge shows where it used to end mid-frame.
  const sea = ctx.createLinearGradient(0, 460, 0, 560);
  sea.addColorStop(0, '#2a5a6b');
  sea.addColorStop(1, '#14384a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 460, 1280, 100);
  ctx.fillStyle = 'rgba(255, 200, 120, 0.5)';
  for (let i = 0; i < 5; i += 1) {
    const y = 478 + i * 16;
    const w = 120 - i * 12 + Math.sin(t * 1.2 + i) * 8;
    ctx.fillRect(240 - w / 2, y, w, 4);
  }
  // A fainter, cool moon path on the water, left of the warm sun path.
  ctx.fillStyle = 'rgba(220, 225, 245, 0.28)';
  for (let i = 0; i < 4; i += 1) {
    const y = 486 + i * 18;
    const w = 56 - i * 8 + Math.sin(t * 1.4 + i) * 6;
    ctx.fillRect(120 - w / 2, y, w, 3);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    const y = 490 + i * 18;
    for (let x = 0; x <= 1280; x += 40) {
      const yy = y + Math.sin(x * 0.02 + t * 1.5 + i * 2) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Buoys bobbing on the sea, each with a tiny light.
  for (const [bx, by, bob] of [[700, 500, 0], [850, 522, 1.3]]) {
    const yy = by + Math.sin(t * 1.8 + bob) * 3;
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(bx, yy - 10);
    ctx.lineTo(bx + 8, yy + 4);
    ctx.lineTo(bx - 8, yy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(bx, yy - 12, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cliff and ground: warm dark earth, lighter path.
  ctx.fillStyle = '#3a2a3a';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(760, 560);
  ctx.lineTo(820, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3648';
  ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#6b4a3a';
  ctx.beginPath();
  ctx.moveTo(120, 720);
  ctx.quadraticCurveTo(640, 580, 1120, 720);
  ctx.lineTo(1120, 720);
  ctx.lineTo(120, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7d5a44';
  ctx.beginPath();
  ctx.moveTo(220, 720);
  ctx.quadraticCurveTo(640, 610, 1040, 720);
  ctx.lineTo(1040, 720);
  ctx.lineTo(220, 720);
  ctx.closePath();
  ctx.fill();

  // Cottage on the left: cream walls, terracotta roof, lit window.
  ctx.fillStyle = '#e8d5a8';
  ctx.fillRect(90, 430, 220, 130);
  ctx.fillStyle = '#b0502e';
  ctx.beginPath();
  ctx.moveTo(70, 432);
  ctx.lineTo(200, 360);
  ctx.lineTo(330, 432);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(185, 480, 46, 80);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(115, 460, 44, 44);
  ctx.fillRect(260, 460, 44, 44);
  ctx.strokeStyle = '#5a3a28';
  ctx.lineWidth = 3;
  ctx.strokeRect(115, 460, 44, 44);
  ctx.strokeRect(260, 460, 44, 44);
  ctx.beginPath();
  ctx.moveTo(137, 460);
  ctx.lineTo(137, 504);
  ctx.moveTo(115, 482);
  ctx.lineTo(159, 482);
  ctx.stroke();

  // Bench with the kettle, and a crate with the oil can.
  ctx.fillStyle = '#6b4a2e';
  ctx.fillRect(330, 520, 90, 12);
  ctx.fillRect(338, 532, 8, 28);
  ctx.fillRect(404, 532, 8, 28);
  ctx.fillStyle = '#8a6a3a';
  ctx.fillRect(440, 520, 56, 40);
  ctx.strokeStyle = '#5a3a28';
  ctx.strokeRect(440, 520, 56, 40);

  // Chimney with slow smoke curls, rising off the cottage roof.
  ctx.fillStyle = '#8a6a5a';
  ctx.fillRect(288, 372, 26, 46);
  ctx.fillStyle = 'rgba(230, 225, 215, 0.35)';
  for (let i = 0; i < 3; i += 1) {
    const sy = 362 - ((t * 12 + i * 34) % 90);
    const sx = 301 + Math.sin(t + i * 2.4) * 8 + i * 4;
    ctx.beginPath();
    ctx.arc(sx, sy, 7 + i * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // A lantern post by the path: the third warm point between the
  // cottage windows and the lighthouse lamp.
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(556, 596, 8, 48);
  ctx.fillStyle = '#2a2a3a';
  ctx.fillRect(548, 584, 24, 16);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(552, 588, 16, 10);
  ctx.fillStyle = 'rgba(255, 217, 138, 0.22)';
  ctx.beginPath();
  ctx.arc(560, 593, 26, 0, Math.PI * 2);
  ctx.fill();

  // Weathered signpost where the path forks. It sits right of Mira's
  // start position, so her lantern glow never covers its board.
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(740, 596, 8, 52);
  ctx.fillRect(708, 600, 72, 16);
  ctx.fillStyle = '#f2e8d8';
  ctx.font = '10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIGHTHOUSE', 744, 612);
  // The storm flag, raised on the signpost once Jaka's flag is flown.
  if (state.flagRaised) {
    const wave = Math.sin(t * 2.2) * 3;
    ctx.strokeStyle = '#5a3a28';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(744, 566);
    ctx.lineTo(744, 596);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(744, 566);
    ctx.lineTo(782, 572 + wave);
    ctx.lineTo(744, 580);
    ctx.closePath();
    ctx.fill();
  }

  // Lighthouse on the right: the focal point, white and red bands.
  ctx.fillStyle = '#f2e8d8';
  ctx.beginPath();
  ctx.moveTo(1000, 560);
  ctx.lineTo(1024, 180);
  ctx.lineTo(1128, 180);
  ctx.lineTo(1152, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(1012, 300, 128, 46);
  ctx.fillRect(1018, 430, 116, 46);
  // Lamp room: dark glass, or blazing gold when lit.
  ctx.fillStyle = '#2a2a3a';
  ctx.fillRect(1018, 120, 116, 62);
  if (state.lampLit) {
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(1024, 126, 104, 50);
    // Halo around the lamp room when it burns.
    ctx.fillStyle = 'rgba(255, 233, 168, 0.25)';
    ctx.beginPath();
    ctx.arc(1076, 150, 62, 0, Math.PI * 2);
    ctx.fill();
    // The beam, sweeping slowly across the dusk sky. It is dim while
    // the lens is fogged, and bright once Mira has wiped it clean.
    const bright = state.lensClean;
    const angle = Math.sin(t * 0.4) * 0.35 - 0.5;
    ctx.save();
    ctx.translate(1076, 150);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, -700, 0);
    beam.addColorStop(0, bright ? 'rgba(255, 233, 168, 0.8)' : 'rgba(255, 233, 168, 0.4)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(-700, bright ? -95 : -70);
    ctx.lineTo(-700, bright ? 95 : 70);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    if (bright) {
      // A warm wash over the sea when the beam is bright.
      ctx.fillStyle = 'rgba(255, 220, 140, 0.12)';
      ctx.fillRect(0, 460, 1280, 100);
    }
  } else {
    ctx.fillStyle = 'rgba(255, 233, 168, 0.12)';
    ctx.fillRect(1024, 126, 104, 50);
  }
  ctx.fillStyle = '#2a2a3a';
  ctx.beginPath();
  ctx.moveTo(1008, 122);
  ctx.lineTo(1076, 88);
  ctx.lineTo(1144, 122);
  ctx.closePath();
  ctx.fill();
  // Lamp-room door at the lighthouse base.
  ctx.fillStyle = state.doorOpen ? '#1a1218' : '#5a3a28';
  ctx.fillRect(1042, 500, 68, 60);
  if (!state.doorOpen) {
    ctx.fillStyle = '#f2c94c';
    ctx.beginPath();
    ctx.arc(1098, 532, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#3a2418';
  ctx.lineWidth = 3;
  ctx.strokeRect(1042, 500, 68, 60);

  // Grass tufts and stones along the path.
  ctx.fillStyle = '#5a7a4a';
  for (const [x, y] of [[500, 640], [620, 660], [760, 640], [900, 660], [180, 660]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 6, y - 16);
    ctx.lineTo(x + 12, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#8a8a9a';
  ctx.beginPath();
  ctx.arc(560, 680, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(820, 690, 8, 0, Math.PI * 2);
  ctx.fill();

  // A rowboat pulled up on the shore, bottom left.
  ctx.fillStyle = '#6b4a2e';
  ctx.beginPath();
  ctx.moveTo(40, 668);
  ctx.lineTo(150, 668);
  ctx.lineTo(132, 692);
  ctx.lineTo(58, 692);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a3a';
  ctx.fillRect(78, 668, 8, 24);
  ctx.fillRect(108, 668, 8, 24);

  // Supply crate by the lighthouse, holding the spare matches.
  ctx.fillStyle = '#8a6a3a';
  ctx.fillRect(895, 520, 50, 40);
  ctx.strokeStyle = '#5a3a28';
  ctx.lineWidth = 2;
  ctx.strokeRect(895, 520, 50, 40);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(912, 506, 16, 14);

  // Foreground reeds along the bottom edge, for depth.
  ctx.strokeStyle = '#3a5a34';
  ctx.lineWidth = 3;
  for (const [x, h] of [[60, 34], [240, 28], [480, 36], [1020, 30], [1200, 36]]) {
    ctx.beginPath();
    ctx.moveTo(x, 720);
    ctx.quadraticCurveTo(x + 6, 720 - h * 0.6, x + 2, 720 - h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 12, 720);
    ctx.quadraticCurveTo(x + 16, 720 - h * 0.5, x + 20, 720 - h * 0.8);
    ctx.stroke();
  }
}
