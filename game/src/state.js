// Game state: one object, every flag a puzzle step can read or set.
// Mira must light the lighthouse lamp before night falls. The chain is:
// talk to Keeper Bara -> take the kettle -> give him tea -> he gives the
// brass key -> find his lost tide logbook -> give it back -> he gives the
// lens cloth and warns the lamp's lens has fogged -> open the lamp-room
// door -> oil the lamp -> light it with matches -> the beam is dim, so
// wipe the fogged lens with the cloth -> the beam burns bright, and the
// ships are safe. Keeper Bara remembers what Mira has done: his lines
// change after tea, after the logbook, and after the lamp is lit. Momo
// the cat remembers being petted, too.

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
    hasLogbook: false,
    gaveLogbook: false,
    hasCloth: false,
    doorOpen: false,
    hasOil: false,
    oilInLamp: false,
    hasMatches: false,
    lampLit: false,
    lensClean: false,
    catPetted: false,
    won: false,
    winTime: 0,
    // Dialogue choices: when Mira talks to Keeper Bara, he can be asked
    // three questions. He remembers which ones were asked — asked ones
    // leave the list, and his answers teach the lens puzzle.
    choices: null,
    choiceHover: null,
    askedLamp: false,
    askedMomo: false,
    askedStorm: false,
    // Old Jaka the fisherman: his compass is lost in the rowboat, and
    // his storm flag must fly on the signpost before the lamp is lit.
    metJaka: false,
    hasCompass: false,
    gaveCompass: false,
    hasFlag: false,
    flagRaised: false,
    // Journal: Mira's own notebook, opened from the top bar or with J.
    journalOpen: false,
    selectedItem: null,
    inventory: [],
    dialogue: {
      speaker: 'Mira',
      line: 'The lamp is dark. The ships come at dusk — I must light it before night falls.',
      until: 12,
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
