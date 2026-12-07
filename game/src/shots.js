// Screenshot staging: ?shot=start|play|end puts the game into a fixed,
// readable state and paints it twice, then sets window.__shotReady.
// The shots are real renders of the game's own code, not edited images.
// start: Mira mid-path, oil and matches in her pack, lamp dark.
// play: Mira beside Keeper Bara, kettle and brass key in her pack.
// end: the lamp lit, the beam sweeping the sea, the win line up.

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
    addItem(state, 'kettle');
    addItem(state, 'brassKey');
    state.hasKey = true;
    state.gaveTea = true;
    say(state, 'Keeper Bara', 'Ah, tea! You are a good apprentice, Mira. Take the brass key — the lamp room is yours.', 60);
  } else if (name === 'end') {
    state.miraX = 980;
    state.miraTargetX = 980;
    state.doorOpen = true;
    state.oilInLamp = true;
    state.lampLit = true;
    state.won = true;
    addItem(state, 'oil');
    addItem(state, 'matches');
    say(state, 'Mira', 'The light is lit! The ships will see the shore tonight.', 60);
  }
  return state;
}
