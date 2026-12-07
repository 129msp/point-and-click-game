// Weather and the sea: the storm that is coming in off the water.
// Rain streaks drift across the scene, a ship waits on the horizon with
// one small light, and now and then lightning flashes far out at sea.
// When the lamp is lit and its lens is clean, the ship turns toward the
// shore — the payoff for lighting the light.

export function drawWeather(ctx, state) {
  const t = state.time;

  // The ship: a dark hull and one warm cabin light, low on the sea.
  // Before the lamp is bright it sits far out and drifts; once the beam
  // is bright it has turned in toward the shore.
  const shipX = state.lensClean ? 480 + Math.sin(t * 0.3) * 6 : 980 + Math.sin(t * 0.2) * 10;
  const shipY = state.lensClean ? 505 : 478;
  ctx.fillStyle = '#1a2438';
  ctx.beginPath();
  ctx.moveTo(shipX - 34, shipY);
  ctx.lineTo(shipX + 34, shipY);
  ctx.lineTo(shipX + 24, shipY + 12);
  ctx.lineTo(shipX - 24, shipY + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2a3a55';
  ctx.fillRect(shipX - 8, shipY - 16, 16, 16);
  ctx.fillStyle = state.lensClean ? '#ffe9a8' : 'rgba(255, 233, 168, 0.55)';
  ctx.beginPath();
  ctx.arc(shipX, shipY - 8, 4, 0, Math.PI * 2);
  ctx.fill();

  // Rain: thin streaks slanting with the wind, wrapping around the frame.
  ctx.strokeStyle = 'rgba(200, 210, 235, 0.28)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 46; i += 1) {
    const speed = 520 + (i % 5) * 60;
    const x0 = ((i * 173 + t * 90) % 1400) - 60;
    const y0 = ((i * 97 + t * speed) % 760) - 20;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 - 8, y0 + 18);
    ctx.stroke();
  }

  // Lightning far out at sea: a brief flash every few seconds.
  const cycle = t % 9;
  if (cycle < 0.12) {
    ctx.fillStyle = `rgba(220, 225, 255, ${0.14 * (1 - cycle / 0.12)})`;
    ctx.fillRect(0, 0, 1280, 520);
  }
}
