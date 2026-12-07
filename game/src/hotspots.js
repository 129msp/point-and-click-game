// Hotspots: the clickable things in the scene. Each one knows where it is,
// what the cursor should say, and what happens when Mira reaches it.
// The puzzle logic lives here, next to the hotspot it belongs to.
// The chain: tea for the key, the lost logbook for the lens cloth,
// then Old Jaka's lost compass for the storm flag — the flag must fly
// on the signpost before the lamp is lit — then door, oil, match, and
// the beam stays dim until the fogged lens is wiped clean. That last
// step is the win.

import { addItem, removeItem, hasItem, say } from './state.js';

export const HOTSPOTS = [
  { id: 'keeper', label: 'Talk to Keeper Bara', x: 250, y: 560, r: 70, labelAbove: true, labelLift: 56 },
  { id: 'kettle', label: 'Take the kettle', x: 375, y: 515, r: 45 },
  { id: 'oil', label: 'Take the oil can', x: 468, y: 540, r: 45 },
  { id: 'matches', label: 'Take the matches', x: 910, y: 545, r: 40 },
  { id: 'door', label: 'Lamp-room door', x: 1076, y: 530, r: 55 },
  { id: 'lamp', label: 'The lighthouse lamp', x: 1076, y: 150, r: 70 },
  { id: 'logbook', label: 'Take the tide logbook', x: 282, y: 482, r: 40, labelAbove: true },
  { id: 'cat', label: 'Pet Momo the cat', x: 200, y: 360, r: 35, labelAbove: true },
  { id: 'jaka', label: 'Talk to Old Jaka', x: 210, y: 640, r: 55, labelAbove: true },
  { id: 'rowboat', label: 'Search the rowboat', x: 95, y: 680, r: 40, labelAbove: true },
  { id: 'signpost', label: 'The signpost', x: 744, y: 600, r: 40, labelAbove: true },
];

export function hotspotAt(state, x, y) {
  // Topmost first: the lamp and the door are small, the keeper is big.
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    if (h.id === 'kettle' && state.hasKettle) continue;
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'matches' && state.hasMatches) continue;
    if (h.id === 'logbook' && state.hasLogbook) continue;
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

export function hotspotLabel(state, h) {
  if (h.id === 'keeper') return 'Talk to Keeper Bara';
  if (h.id === 'door') return state.doorOpen ? 'Open lamp-room door' : 'Locked lamp-room door';
  if (h.id === 'lamp') {
    if (state.lensClean) return 'The bright lamp';
    if (state.lampLit) return 'The fogged lamp';
    return 'The dark lamp';
  }
  if (h.id === 'cat') return state.catPetted ? 'Momo the cat' : 'Pet Momo the cat';
  if (h.id === 'jaka') return 'Talk to Old Jaka';
  if (h.id === 'rowboat') return state.hasCompass ? 'The old rowboat' : 'Search the rowboat';
  if (h.id === 'signpost') {
    if (state.flagRaised) return 'The storm flag';
    if (state.hasFlag) return 'Raise the storm flag';
    return 'The signpost';
  }
  return h.label;
}

// Keeper Bara's questions: Mira can ask him about the lamp, Momo and
// the storm. He remembers which were asked, so each question leaves the
// list once answered. The lamp answer teaches the fogged-lens puzzle
// before Mira ever reaches it.
export const KEEPER_QUESTIONS = [
  {
    id: 'lamp',
    text: 'What happened to the lamp?',
    answer: 'The lamp has burned for forty years, Mira. My father lit it, and his father before him. The lens is old glass — the sea air fogs it, so wipe it clean before you light it.',
  },
  {
    id: 'momo',
    text: 'Who is Momo?',
    answer: 'Momo came with the tide, years ago, a kitten in a fishing net. She keeps the cottage roof and catches the mice. She likes you already — she only purrs for friends.',
  },
  {
    id: 'storm',
    text: 'The storm is coming, is it not?',
    answer: 'From the north sea, tonight. The ferry crosses at dusk, and the fishing boats are still out. If the light is dark, they will not find the shore.',
  },
];

export function keeperChoices(state) {
  const asked = { lamp: state.askedLamp, momo: state.askedMomo, storm: state.askedStorm };
  return KEEPER_QUESTIONS.filter((q) => !asked[q.id]);
}

export function answerChoice(state, id) {
  const q = KEEPER_QUESTIONS.find((item) => item.id === id);
  if (!q) return;
  if (id === 'lamp') state.askedLamp = true;
  if (id === 'momo') state.askedMomo = true;
  if (id === 'storm') state.askedStorm = true;
  say(state, 'Keeper Bara', q.answer, 8);
  const rest = keeperChoices(state);
  state.choices = rest.length > 0 ? rest : null;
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
  if (h.id === 'keeper' && item === 'logbook') {
    state.hasLogbook = true;
    state.gaveLogbook = true;
    removeItem(state, 'logbook');
    addItem(state, 'lensCloth');
    state.hasCloth = true;
    say(state, 'Keeper Bara', 'My logbook! You found it. Take this cloth — the sea air fogs the lens, so wipe it clean before you light the lamp.', 8);
    return true;
  }
  if (h.id === 'jaka' && item === 'compass') {
    state.gaveCompass = true;
    removeItem(state, 'compass');
    addItem(state, 'stormFlag');
    state.hasFlag = true;
    say(state, 'Old Jaka', 'My compass! You are a good girl, Mira. Take my storm flag — raise it on the signpost, so the ship can see the channel through the storm.', 8);
    return true;
  }
  if (h.id === 'signpost' && item === 'stormFlag') {
    state.flagRaised = true;
    removeItem(state, 'stormFlag');
    say(state, 'Mira', 'The storm flag flies! The ship will see the channel now. Time to light the lamp.', 6);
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
    if (!state.flagRaised) {
      say(state, 'Mira', 'Not yet — without the storm flag, the ship cannot see the channel. Old Jaka by the rowboat can help.', 7);
      return true;
    }
    if (state.lampLit) {
      say(state, 'Mira', 'The lamp already burns — but the beam is dim through the fogged lens.', 6);
      return true;
    }
    state.lampLit = true;
    removeItem(state, 'matches');
    say(state, 'Mira', 'The lamp catches! But the beam is weak — the lens is fogged with sea air.', 6);
    return true;
  }
  if (h.id === 'lamp' && item === 'lensCloth') {
    if (!state.lampLit) {
      say(state, 'Mira', 'No light to clean yet. The lamp must burn first.', 5);
      return true;
    }
    state.lensClean = true;
    state.won = true;
    state.winTime = state.time;
    removeItem(state, 'lensCloth');
    say(state, 'Mira', 'The lens is clear — the beam burns bright! The ships will see the shore tonight.', 7);
    return true;
  }
  say(state, 'Mira', 'That does not work here.', 4);
  return true;
}

export function activateHotspot(state, h) {
  if (state.selectedItem) return useSelectedOn(state, h);
  if (h.id === 'keeper') {
    state.talkedKeeper = true;
    if (state.lensClean) {
      say(state, 'Keeper Bara', 'You did it, Mira! Look at that beam — the tide is safe tonight.', 7);
    } else if (state.lampLit) {
      say(state, 'Keeper Bara', 'The lamp burns, but the beam is dim! Wipe the lens with the cloth I gave you.', 7);
    } else if (state.gaveLogbook) {
      say(state, 'Keeper Bara', 'The key is yours, the cloth too. Light the lamp, Mira — then wipe that lens.', 6);
    } else if (state.gaveTea) {
      say(state, 'Keeper Bara', 'One more thing, Mira — I lost my tide logbook. It must be by the cottage window.', 7);
    } else if (state.hasKettle) {
      say(state, 'Keeper Bara', 'You found the kettle! Bring it here and I will make us tea.', 6);
    } else {
      say(state, 'Keeper Bara', 'My knees will not climb the tower, Mira. Bring me a cup of tea and I will give you the lamp-room key.', 7);
    }
    // Open the questions, if any are left unasked. He remembers which
    // ones Mira already asked, so each visit offers only the rest.
    if (!state.won) {
      const rest = keeperChoices(state);
      state.choices = rest.length > 0 ? rest : null;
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
  if (h.id === 'logbook') {
    state.hasLogbook = true;
    addItem(state, 'logbook');
    say(state, 'Mira', 'The tide logbook — Keeper Bara has been looking for this. I should bring it to him.', 6);
    return;
  }
  if (h.id === 'cat') {
    if (state.catPetted) {
      say(state, 'Momo', 'Purrr. Momo curls tighter on the warm roof tiles.', 5);
    } else {
      state.catPetted = true;
      say(state, 'Momo', 'Mrrp! Momo the cat bumps her head against your hand.', 5);
    }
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
    if (state.lensClean) {
      say(state, 'Mira', 'The beam sweeps the sea, bright and clear. Every ship can find the shore now.', 6);
    } else if (state.lampLit) {
      say(state, 'Mira', 'The lamp burns, but the beam is dim through the fogged lens. The cloth should clear it.', 6);
    } else if (!state.doorOpen) {
      say(state, 'Mira', 'The lamp sits high in its room, behind a locked door.', 5);
    } else if (!state.oilInLamp) {
      say(state, 'Mira', 'The lamp is dry. It needs oil before any flame.', 5);
    } else {
      say(state, 'Mira', 'The lamp is oiled and waiting. It only needs a match.', 5);
    }
    return;
  }
  if (h.id === 'jaka') {
    if (state.lensClean) {
      say(state, 'Old Jaka', 'The beam is bright and the flag flies. Jaka\u2019s boat is safe tonight, girl.', 7);
    } else if (state.gaveCompass && !state.flagRaised) {
      say(state, 'Old Jaka', 'The flag is yours. Raise it on the signpost — the ship must see the channel through the storm.', 7);
    } else if (state.gaveCompass) {
      say(state, 'Old Jaka', 'The flag flies! Now light the lamp, girl — the ship is waiting.', 6);
    } else if (state.hasCompass) {
      if (!state.metJaka) {
        state.metJaka = true;
        say(state, 'Old Jaka', 'You are Bara\u2019s girl, eh? I am Jaka — and that brass in your pack is my lost compass! Select it and hand it to me.', 7);
      } else {
        say(state, 'Old Jaka', 'You found my compass? Select it in your pack and hand it to me.', 6);
      }
    } else if (state.metJaka) {
      say(state, 'Old Jaka', 'My compass is in the rowboat somewhere, under the seat. Brass, with a red needle.', 6);
    } else {
      state.metJaka = true;
      say(state, 'Old Jaka', 'You are Bara\u2019s girl, eh? I am Jaka. I lost my brass compass — it fell in my rowboat, I think. Find it and I will owe you a favour.', 8);
    }
    return;
  }
  if (h.id === 'rowboat') {
    if (!state.hasCompass) {
      state.hasCompass = true;
      addItem(state, 'compass');
      say(state, 'Mira', state.metJaka ? 'Something brass glints under the seat — Jaka\u2019s compass!' : 'Something brass glints under the seat. A compass — someone lost it.', 6);
    } else {
      say(state, 'Mira', 'The old rowboat. Jaka mends his nets here when the sea is calm.', 5);
    }
    return;
  }
  if (h.id === 'signpost') {
    if (state.flagRaised) {
      say(state, 'Mira', 'The storm flag snaps in the wind. The channel is marked.', 5);
    } else if (state.hasFlag) {
      say(state, 'Mira', 'I have the storm flag. Select it in my pack, then click the signpost.', 6);
    } else {
      say(state, 'Mira', 'The signpost reads LIGHTHOUSE. The channel markers are gone — a flag on this post would guide the ship in.', 6);
    }
    return;
  }
}

export function drawHotspotGlows(ctx, state) {
  const pulse = 0.5 + Math.sin(state.time * 3) * 0.25;
  for (const h of HOTSPOTS) {
    if (h.id === 'kettle' && state.hasKettle) continue;
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'matches' && state.hasMatches) continue;
    if (h.id === 'logbook' && state.hasLogbook) continue;
    const isHover = state.hover === h.id;
    ctx.strokeStyle = isHover ? `rgba(255, 220, 120, ${0.95})` : `rgba(255, 220, 120, ${pulse})`;
    ctx.lineWidth = isHover ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * 0.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// Labels are drawn separately, AFTER the characters, so a sprite can
// never paint over a label — Keeper Bara used to cover the tail of
// Jaka's label. Labels are always drawn, not only on hover: a static
// screenshot must show that each hotspot is usable, with its name on
// it. A label that would fall behind the inventory strip (y 636+) is
// drawn above its hotspot instead. The left cluster is crowded, so
// the keeper, logbook and cat labels are drawn above their hotspots
// too — below, they would cover each other and Keeper Bara's tag.
export function drawHotspotLabels(ctx, state) {
  for (const h of HOTSPOTS) {
    if (h.id === 'kettle' && state.hasKettle) continue;
    if (h.id === 'oil' && state.hasOil) continue;
    if (h.id === 'matches' && state.hasMatches) continue;
    if (h.id === 'logbook' && state.hasLogbook) continue;
    const isHover = state.hover === h.id;
    const label = hotspotLabel(state, h);
    ctx.font = '14px system-ui, sans-serif';
    const w = ctx.measureText(label).width + 18;
    let ly = h.y + h.r * 0.8 + 8;
    if (h.labelAbove) ly = h.y - h.r * 0.8 - (h.labelLift || 32);
    else if (ly + 24 > 632) ly = h.y - h.r * 0.8 - 32;
    ctx.fillStyle = 'rgba(20, 16, 32, 0.85)';
    ctx.fillRect(h.x - w / 2, ly, w, 24);
    ctx.fillStyle = isHover ? '#ffe9a8' : '#f2e8d8';
    ctx.textAlign = 'center';
    ctx.fillText(label, h.x, ly + 17);
  }
}
