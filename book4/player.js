// Turns <figure data-scene="title"> into a step-by-step mechanism animation.
function player(box) {
  const s = SCENES.find(x => x.t === box.dataset.scene);
  const name = s.label || s.t;
  box.innerHTML = `<figcaption><b>${name}</b></figcaption><svg viewBox="0 0 520 300" role="img" aria-label="${name}"></svg>
    <p aria-live="polite"></p><div class="row"><button>${tr("Back", "Peeche")}</button><button></button><span></span></div>`;
  const svg = box.querySelector("svg"), view = stage(svg), text = box.querySelector("p"), count = box.querySelector("span");
  const [prev, next] = box.querySelectorAll("button");
  let step = 0, timer;
  function show(moved) {
    clearTimeout(timer);
    const [caption, molecule, arrows, half] = s.steps[step];
    view.fit(s.steps.map(x => x[1]));             // one scale per scene, so atoms move only when chemistry moves them
    svg.querySelector(".arrows")?.remove();
    if (moved) view.morph(molecule); else view.draw(molecule);
    if (arrows) timer = setTimeout(() => view.arrows(molecule, arrows, half), moved ? 1300 : 200);
    text.textContent = caption;
    count.textContent = `Step ${step + 1} / ${s.steps.length}`;
    prev.disabled = step === 0;
    next.textContent = step === s.steps.length - 1 ? tr("Start again", "Shuru se") : tr("Next step", "Agla step");
  }
  next.onclick = () => { const last = step === s.steps.length - 1; step = last ? 0 : step + 1; show(!last); };
  prev.onclick = () => { step--; show(false); };
  show(false);
}
document.querySelectorAll("figure[data-scene]").forEach(player);
