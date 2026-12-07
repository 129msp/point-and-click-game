// Game state: one object, every flag a puzzle step can read or set.
// Mira must light the lighthouse lamp before night falls. The chain is:
// talk to Keeper Bara -> take the kettle -> give him tea -> he gives the
// brass key -> open the lamp-room door -> oil the lamp -> light it with
// matches. Keeper Bara remembers what Mira has done: his lines change
// after tea, after the key, and after the lamp is lit.

export function createState() {
  return {
    miraX: 640,
    miraTargetX: 640,
    miraWalking: false,
    miraFacing: 1,
    talkedKeeper: false,
    hasKettle: false,
    gaveTea: false,
    hasKey: false,
    doorOpen: false,
    hasOil: false,
    oilInLamp: false,
    hasMatches: false,
    lampLit: false,
    won: false,
    winTime: 0,
    selectedItem: null,
    inventory: [],
    dialogue: {
      speaker: 'Mira',
      line: 'The lamp is dark. The ships come at dusk — I must light it before night falls.',
      until: 0,
    },
    hover: null,
    time: 0,
    steps: 0,
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function say(state, speaker, line, seconds) {
  state.dialogue = { speaker, line, until: state.time + (seconds || 6) };
}

export function dialogueVisible(state) {
  return state.time < state.dialogue.until;
}
