// Screenshot staging: ?shot=start|play|end puts the game into a fixed,
// readable state and paints it twice, then sets window.__shotReady.
// The shots are real renders of the game's own code, not edited images.
// start: Mira mid-path, oil and matches in her pack, lamp dark.
// play: Mira beside Keeper Bara, logbook and lens cloth in her pack —
// the second act, after he gave her the cloth for the fogged lens.
// end: the lamp lit, the lens wiped clean, the beam bright and the ship
// turning in toward the shore, the storm flag flying on the signpost,
// the win line up.

import { addItem, say } from './state.js';

export function stageShot(name, state) {
  state.time = 2;
  if (name === 'start') {
    state.miraX = 640;
    state.miraTargetX = 640;
    addItem(state, 'oil');
    addItem(state, 'matches');
    say(state, 'Mira', 'The lamp is dark. The ships come at dusk — I must light it before night falls.', 60);
  } else if (name === 'play') {
    state.miraX = 340;
    state.miraTargetX = 340;
    state.talkedKeeper = true;
    state.hasKettle = true;
    state.gaveTea = true;
    state.hasKey = true;
    state.hasLogbook = true;
    state.gaveLogbook = true;
    state.hasCloth = true;
    addItem(state, 'logbook');
    addItem(state, 'lensCloth');
    say(state, 'Keeper Bara', 'My logbook! You found it. Take this cloth — the sea air fogs the lens, so wipe it clean before you light the lamp.', 60);
  } else if (name === 'end') {
    state.miraX = 980;
    state.miraTargetX = 980;
    state.talkedKeeper = true;
    state.gaveTea = true;
    state.gaveLogbook = true;
    state.metJaka = true;
    state.hasCompass = true;
    state.gaveCompass = true;
    state.flagRaised = true;
    state.doorOpen = true;
    state.oilInLamp = true;
    state.lampLit = true;
    state.lensClean = true;
    state.won = true;
    addItem(state, 'brassKey');
    addItem(state, 'lensCloth');
    say(state, 'Mira', 'The beam is bright! The ships will see the shore tonight.', 60);
  }
  return state;
}
