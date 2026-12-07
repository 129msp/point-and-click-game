// Boot and the one loop: Mira walks to what you click, hotspots answer
// when she arrives, and the renderer paints the scene every frame.
// Click a hotspot to walk there and use it. Click an inventory item to
// select it, then click a hotspot to use it there. Keyboard: arrows or
// A/D walk, Esc clears the selection, Enter starts.
// ?shot=start|play|end stages that scene for a screenshot instead of
// running the loop, paints it twice and sets window.__shotReady.

import { createState, say } from './state.js';
import { FIELD, drawScene } from './scene.js';
import { drawMira, drawKeeper, drawCat, drawJaka, updateMira, walkTo } from './character.js';
import { drawWeather } from './weather.js';
import { HOTSPOTS, hotspotAt, hotspotLabel, activateHotspot, drawHotspotGlows, drawHotspotLabels, answerChoice } from './hotspots.js';
import { drawInventory, slotAt } from './inventory.js';
import { drawDialogue, drawTitle, drawChoices, choiceAt } from './dialogue.js';
import { drawTopBar, topBarButtonAt, hintFor, drawCursorAction } from './ui.js';
import { drawJournal } from './journal.js';
import { playClick, playPickup, playStep, playWin, playUnlock } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const state = createState();
const ctx = canvas.getContext('2d');
const view = { scale: 1, x: 0, y: 0 };
let started = false;
let lastStepSound = 0;

function resize() {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.round(window.innerWidth * ratio);
  const height = Math.round(window.innerHeight * ratio);
  canvas.width = width;
  canvas.height = height;
  view.scale = Math.min(width / FIELD.width, height / FIELD.height);
  view.x = (width - FIELD.width * view.scale) / 2;
  view.y = (height - FIELD.height * view.scale) / 2;
}

function toLogical(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const x = (clientX - rect.left) * ratio;
  const y = (clientY - rect.top) * ratio;
  return { x: (x - view.x) / view.scale, y: (y - view.y) / view.scale };
}

function announce(message) {
  status.textContent = message;
}

function draw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#1a1230';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
  drawScene(ctx, state);
  drawWeather(ctx, state);
  drawHotspotGlows(ctx, state);
  drawKeeper(ctx, state);
  drawCat(ctx, state);
  drawJaka(ctx, state, state.time);
  drawMira(ctx, state);
  drawHotspotLabels(ctx, state);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  drawChoices(ctx, state);
  drawTopBar(ctx, state);
  drawCursorAction(ctx, state);
  if (state.journalOpen) drawJournal(ctx, state);
  if (!started) drawTitle(ctx, state);
  if (state.won) {
    ctx.fillStyle = 'rgba(20, 16, 32, 0.55)';
    ctx.fillRect(340, 150, 600, 54);
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('The beam is bright — the ships are safe!', 640, 186);
  }
}

function onArrive(hotspot) {
  if (!hotspot) return;
  const before = state.inventory.length;
  const wasWon = state.won;
  const wasOpen = state.doorOpen;
  activateHotspot(state, hotspot);
  if (state.won && !wasWon) playWin();
  else if (state.doorOpen && !wasOpen) playUnlock();
  else if (state.inventory.length > before) playPickup();
  else playClick();
  announce(`${hotspotLabel(state, hotspot)}. ${state.dialogue.line}`);
  state.pendingArrive = null;
}

function clickAt(x, y) {
  if (!started) {
    started = true;
    playClick();
    announce('Playing. Click a glowing spot to walk there.');
    return;
  }
  // The journal is a modal page: any click closes it.
  if (state.journalOpen) {
    state.journalOpen = false;
    playClick();
    return;
  }
  // Top bar: Journal opens the notebook, Hint asks Mira what to do next.
  const topBtn = topBarButtonAt(x, y);
  if (topBtn === 'journal') {
    state.journalOpen = true;
    playClick();
    return;
  }
  if (topBtn === 'hint') {
    say(state, 'Mira', hintFor(state), 6);
    playClick();
    return;
  }
  // A choice box is open: a click on a choice answers it; a click
  // anywhere else ends the conversation and the click goes through.
  if (state.choices) {
    const choice = choiceAt(state, x, y);
    if (choice) {
      answerChoice(state, choice.id);
      playClick();
      announce(`Keeper Bara. ${state.dialogue.line}`);
      return;
    }
    state.choices = null;
  }
  const slot = slotAt(state, x, y);
  if (slot && slot.id) {
    state.selectedItem = state.selectedItem === slot.id ? null : slot.id;
    playClick();
    return;
  }
  const hotspot = hotspotAt(state, x, y);
  if (hotspot) {
    const arriveX = hotspot.id === 'lamp' ? 1076 : hotspot.x;
    state.pendingArrive = hotspot;
    walkTo(state, arriveX, hotspot);
    return;
  }
  // Clicked the ground: just walk there.
  state.pendingArrive = null;
  walkTo(state, x, null);
  playStep();
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = 1 / 60;
  state.time += dt;
  if (state.miraWalking) {
    updateMira(state, dt);
    if (state.time - lastStepSound > 0.35) {
      lastStepSound = state.time;
      playStep();
    }
    if (!state.miraWalking && state.pendingArrive) onArrive(state.pendingArrive);
  }
  draw();
}

function runShot(name) {
  stageShot(name, state);
  started = true;
  let painted = 0;
  function paint() {
    draw();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  resize();
  requestAnimationFrame(paint);
}

function runGame() {
  resize();
  window.addEventListener('resize', resize);
  canvas.addEventListener('click', (e) => {
    const p = toLogical(e.clientX, e.clientY);
    clickAt(p.x, p.y);
  });
  canvas.addEventListener('mousemove', (e) => {
    const p = toLogical(e.clientX, e.clientY);
    const choice = state.choices ? choiceAt(state, p.x, p.y) : null;
    state.choiceHover = choice ? choice.id : null;
    const hotspot = hotspotAt(state, p.x, p.y);
    state.hover = hotspot ? hotspot.id : null;
    canvas.style.cursor = topBarButtonAt(p.x, p.y) || choice || hotspot ? 'pointer' : slotAt(state, p.x, p.y) ? 'pointer' : 'default';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      state.selectedItem = null;
      state.choices = null;
      state.journalOpen = false;
    }
    if ((e.key === 'j' || e.key === 'J') && started) {
      state.journalOpen = !state.journalOpen;
      playClick();
    }
    if ((e.key === 'h' || e.key === 'H') && started && !state.journalOpen) {
      say(state, 'Mira', hintFor(state), 6);
      playClick();
    }
    if (e.key >= '1' && e.key <= '3' && state.choices) {
      const choice = state.choices[Number(e.key) - 1];
      if (choice) {
        answerChoice(state, choice.id);
        playClick();
        announce(`Keeper Bara. ${state.dialogue.line}`);
      }
    }
    if (e.key === 'Enter' && !started) {
      started = true;
      playClick();
    }
    if (e.key === 'ArrowLeft' || e.key === 'a') walkTo(state, state.miraX - 80, null);
    if (e.key === 'ArrowRight' || e.key === 'd') walkTo(state, state.miraX + 80, null);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) announce('Paused.');
  });
  announce('Mira and the Lantern of Tides. Click to begin.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
