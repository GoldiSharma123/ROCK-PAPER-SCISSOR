
(() => {
  const dares = [
    {cat:"Funny", icon:"😂", name:"Sports commentator", detail:"Describe your next round like an excited sports commentator."},
    {cat:"Funny", icon:"🤖", name:"Robot mode", detail:"Write your next two chat messages like a friendly robot."},
    {cat:"Funny", icon:"🎭", name:"Funny character", detail:"Invent a funny superhero name and a one-line superpower."},
    {cat:"Creative", icon:"✨", name:"Five-word story", detail:"Create a tiny story using exactly five words."},
    {cat:"Creative", icon:"🎨", name:"Power-up designer", detail:"Invent a new power-up for this game and give it a cool name."},
    {cat:"Creative", icon:"🚀", name:"Dream game", detail:"Describe your dream game in one sentence."},
    {cat:"Emoji", icon:"😎", name:"Emoji reply", detail:"Reply with three emojis that describe your current mood."},
    {cat:"Emoji", icon:"🐸", name:"Emoji puzzle", detail:"Send three emojis and let the winner guess the movie or game."},
    {cat:"Acting", icon:"🎬", name:"Movie trailer", detail:"Write a dramatic one-line movie trailer about making a sandwich."},
    {cat:"Acting", icon:"🎤", name:"Mini anthem", detail:"Make up a two-line victory song."},
    {cat:"Friendly", icon:"👏", name:"Good sportsmanship", detail:"Give your opponent a creative compliment about their gameplay."},
    {cat:"Friendly", icon:"🧠", name:"Quick quiz", detail:"Ask your opponent one friendly general-knowledge question."}
  ];
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let activeCat = "All", selected = null;

  function buildUI() {
    if ($("#winnerDareModal")) return;
    const el = document.createElement("div");
    el.id = "winnerDareModal";
    el.className = "wd-overlay";
    el.innerHTML = `
      <section class="wd-modal" role="dialog" aria-modal="true" aria-labelledby="wdTitle">
        <button class="wd-x" id="wdClose" aria-label="Close">×</button>
        <div class="wd-eyebrow">🏆 ARENA CHALLENGE</div>
        <h2 id="wdTitle">Winner picks the dare</h2>
        <p class="wd-sub" id="wdSub">The winner chooses one friendly challenge for the other player.</p>
        <div id="wdPickStep">
          <div class="wd-cats" id="wdCats"></div>
          <div class="wd-grid" id="wdGrid"></div>
          <div class="wd-footer"><span class="wd-hint">Choose one dare to send to the loser.</span><button class="wd-btn" id="wdSend" disabled>Send dare <span>→</span></button></div>
        </div>
        <div id="wdReceiveStep" hidden>
          <div id="wdChosenCard" class="wd-chosen"></div>
          <p class="wd-sub">Your opponent picked this challenge. You can accept or skip — no pressure.</p>
          <div class="wd-actions"><button class="wd-btn" id="wdAccept">Accept dare ✓</button><button class="wd-skip" id="wdSkip">Skip this dare</button></div>
        </div>
        <div id="wdDoneStep" hidden>
          <div class="wd-success-icon" id="wdDoneIcon">🎉</div>
          <h3 id="wdDoneTitle">Challenge accepted!</h3>
          <p class="wd-sub" id="wdDoneText"></p>
          <button class="wd-btn" id="wdDoneClose">Back to arena</button>
        </div>
        <div class="wd-safe">Friendly dares only <span>•</span> No unsafe challenges <span>•</span> Skip is always okay</div>
      </section>`;
    document.body.appendChild(el);
    $("#wdClose").onclick = close;
    el.addEventListener("click", e => { if (e.target === el) close(); });
    $("#wdSend").onclick = send;
    $("#wdAccept").onclick = () => finish(true);
    $("#wdSkip").onclick = () => finish(false);
    $("#wdDoneClose").onclick = close;
    renderCats(); renderDares();
  }
  function renderCats() {
    const cats = ["All","Funny","Creative","Emoji","Acting","Friendly"];
    $("#wdCats").innerHTML = cats.map(c => `<button class="wd-cat ${c===activeCat?"active":""}" data-cat="${c}">${c}</button>`).join("");
    $$("#wdCats [data-cat]").forEach(b => b.onclick = () => {
      activeCat = b.dataset.cat; selected = null; renderCats(); renderDares(); $("#wdSend").disabled = true;
    });
  }
  function renderDares() {
    const visible = dares.filter(d => activeCat==="All" || d.cat===activeCat);
    $("#wdGrid").innerHTML = visible.map(d => `
      <button class="wd-option ${selected===d?"chosen":""}" data-name="${d.name}">
        <span class="wd-option-icon">${d.icon}</span><span class="wd-option-copy"><b>${d.name}</b><small>${d.cat}</small></span><span class="wd-check">✓</span>
      </button>`).join("");
    $$("#wdGrid [data-name]").forEach(b => b.onclick = () => {
      selected = dares.find(d => d.name===b.dataset.name);
      renderDares(); $("#wdSend").disabled = false;
    });
  }
  function send() {
    if (!selected) return;
    $("#wdPickStep").hidden = true; $("#wdReceiveStep").hidden = false;
    $("#wdTitle").textContent = "The loser receives the dare!";
    $("#wdSub").textContent = "The winner has made their choice.";
    $("#wdChosenCard").innerHTML = `<div class="wd-big">${selected.icon}</div><div class="wd-tag">${selected.cat.toUpperCase()} DARE</div><h3>${selected.name}</h3><p>${selected.detail}</p>`;
  }
  function finish(accepted) {
    $("#wdReceiveStep").hidden = true; $("#wdDoneStep").hidden = false;
    $("#wdTitle").textContent = accepted ? "Dare accepted!" : "Dare skipped";
    $("#wdSub").textContent = "Good game. Keep the arena friendly!";
    $("#wdDoneIcon").textContent = accepted ? "🎉" : "🤝";
    $("#wdDoneTitle").textContent = accepted ? "Challenge accepted!" : "No worries!";
    $("#wdDoneText").textContent = accepted ? `You accepted: ${selected.detail}` : "The player skipped this dare. That's completely okay.";
  }
  function open() {
    buildUI(); activeCat = "All"; selected = null; renderCats(); renderDares();
    $("#wdPickStep").hidden = false; $("#wdReceiveStep").hidden = true; $("#wdDoneStep").hidden = true;
    $("#wdSend").disabled = true;
    $("#wdTitle").textContent = "Winner picks the dare";
    $("#wdSub").textContent = "Choose a fun, friendly challenge for the losing player.";
    $("#winnerDareModal").classList.add("show");
  }
  function close() { $("#winnerDareModal")?.classList.remove("show"); }

  // Public demo hook and visible preview control.
  window.openWinnerDare = open;
  function addPreview() {
    if ($("#winnerDarePreview")) return;
    const host = $("#challengesPanel") || document.querySelector(".tab-panel");
    if (!host) return;
    const card = document.createElement("div");
    card.id = "winnerDarePreview";
    card.className = "wd-preview";
    card.innerHTML = `<div><div class="wd-eyebrow">NEW MATCH FEATURE</div><h3>Winner chooses the loser's dare</h3><p>Winner selects a challenge; the loser can accept or skip.</p></div><button class="wd-btn" id="wdPreviewBtn">Try dare flow →</button>`;
    host.prepend(card);
    $("#wdPreviewBtn").onclick = open;
  }
  // Existing app.js uses a top-level play() function. Wrap it so a win opens the chooser.
  const originalPlay = window.play;
  if (typeof originalPlay === "function") {
    window.play = function(move) {
      const before = $("#resultBox")?.textContent || "";
      originalPlay.call(this, move);
      const after = $("#resultBox")?.textContent || "";
      if (!/Match won/i.test(before) && /Match won/i.test(after)) setTimeout(open, 500);
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addPreview);
  else addPreview();
  buildUI();
})();
