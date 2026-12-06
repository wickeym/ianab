(() => {
  const input = document.querySelector("#snore-meter");
  const readout = document.querySelector("#snore-readout");
  if (!input || !readout) return;

  const notes = [
    "The Whistle. Almost a secret. Someone is dreaming lightly, and the room knows.",
    "The Purr. Content, close, and a little pleased with itself.",
    "The Kettle. A steady simmer. Someone in the house is at peace.",
    "The Sawmill. Honest work. The society salutes the craft.",
    "The Cathedral. Rare, architectural, and absolutely beautiful. Bring pancakes."
  ];

  const render = () => {
    readout.textContent = notes[Number(input.value)] || notes[2];
  };

  input.addEventListener("input", render);
  render();
})();
