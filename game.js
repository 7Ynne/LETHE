(function () {
  "use strict";

  const SAVE_KEY = "lethe-autosave-v2";
  const SAVE_VERSION = 2;
  const MAX_HISTORY = 100;
  const sceneIndex = Object.create(null);
  const characterIndex = Object.create(null);
  const hiddenKinds = new Set(["meta", "cue", "direction", "speakerLabel", "optionMarker", "optionLabel", "choicePrompt", "routeMarker"]);

  scenes.forEach((scene, index) => {
    if (sceneIndex[scene.id] !== undefined) console.error("Duplicate scene id:", scene.id);
    sceneIndex[scene.id] = index;
  });
  characters.forEach((character) => { characterIndex[character.id] = character; });
  const startSceneId = scenes[0] && scenes[0].id;
  const $ = (id) => document.getElementById(id);
  const el = {
    title: $("title-screen"), game: $("game"), stage: $("stage"), bgCurrent: $("background-current"), bgNext: $("background-next"),
    characterLayer: $("character-layer"), screen: $("screen-message"), screenLabel: $("screen-label"), screenText: $("screen-text"),
    speaker: $("speaker"), text: $("text"), hint: $("hint"), choices: $("choices"), textbox: $("textbox"),
    btnContinue: $("btn-continue"), btnNew: $("btn-new"), btnLoad: $("btn-load"), btnBack: $("btn-back"), btnSave: $("btn-save"), btnMenu: $("btn-menu"),
    panel: $("panel"), saveSection: $("save-section"), saveCode: $("save-code"), loadCode: $("load-code"), panelMsg: $("panel-msg"), btnCopy: $("btn-copy"), btnDoLoad: $("btn-do-load"), btnClose: $("btn-close"),
    issue: $("issue-panel"), issueTitle: $("issue-title"), issueMessage: $("issue-message"), issueContinue: $("btn-issue-continue"), issueAction: $("btn-issue-action"),
    ending: $("ending-panel"), btnReturnTitle: $("btn-return-title")
  };

  let state = null;
  let lastFocus = null;
  let lastSceneId = null;
  let lastBackground = null;
  let transitionTimer = null;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function currentScene() { return scenes[sceneIndex[state.scene]]; }
  function speakerNameFor(step) {
    if (step.speaker && step.speaker.trim()) return step.speaker;
    const character = step.characterId && characterIndex[step.characterId];
    return character ? character.name : "";
  }
  function newState() {
    return { scene: startSceneId, step: 0, flags: {}, branchRun: null, sprites: {}, history: [], issue: null, ending: false };
  }
  function snapshot() {
    return { scene: state.scene, step: state.step, flags: clone(state.flags), branchRun: clone(state.branchRun), sprites: clone(state.sprites), issue: clone(state.issue), ending: state.ending };
  }
  function pushHistory() {
    state.history.push(snapshot());
    if (state.history.length > MAX_HISTORY) state.history.shift();
  }
  function indexAtRef(scene, ref) {
    const found = scene.steps.findIndex((step) => step.ref >= ref);
    return found < 0 ? scene.steps.length : found;
  }
  function enterScene(id) {
    if (!id || sceneIndex[id] === undefined) {
      state.issue = { title: "Unresolved scene target", message: "The source or save data points to a scene that is not available.", continueTo: null };
      return;
    }
    state.scene = id;
    state.step = 0;
    state.branchRun = null;
    state.sprites = {};
    state.issue = null;
    state.ending = false;
  }
  function issueForStep(step) {
    return { title: "Script review note", message: "This source transition is unresolved.", continueTo: null };
  }
  function placeholderIssue(scene) {
    return {
      title: "Incomplete source scene",
      message: (scene.title || "This scene") + " has metadata but no scene body in the DOCX. No dialogue or narration has been added.",
      continueTo: scene.next || null
    };
  }
  function completeBranch() {
    const branch = state.branchRun;
    state.branchRun = null;
    if (!branch) return false;
    if (branch.destination) { enterScene(branch.destination); return true; }
    if (branch.unresolved) {
      state.issue = {
        title: "Unresolved choice destination",
        message: "The source does not confirm a destination for the second opening choice. This route is preserved without an invented continuation.",
        continueTo: null,
        backToChoice: true
      };
      return true;
    }
    if (branch.resumeRef) {
      state.step = indexAtRef(currentScene(), branch.resumeRef);
      return false;
    }
    state.issue = { title: "Unresolved branch", message: "The source does not specify where this branch continues.", continueTo: null };
    return true;
  }
  function applySpriteInstruction(step) {
    const id = step.characterId || step.character;
    if (!id || !characterIndex[id]) return;
    const entry = state.sprites[id] || { visible: false, position: "center", expression: "neutral" };
    const action = step.action || "show";
    if (action === "show" || action === "enter") entry.visible = true;
    else if (action === "hide" || action === "exit") entry.visible = false;
    else if (action === "expression") entry.expression = step.expression || "neutral";
    if (step.position) entry.position = step.position;
    state.sprites[id] = entry;
  }
  function normalizeFlow() {
    if (!state || state.issue || state.ending) return;
    for (let guard = 0; guard < 10000; guard++) {
      const scene = currentScene();
      if (!scene) { state.issue = { title: "Missing scene", message: "The current scene ID is not present in scenes.js.", continueTo: null }; return; }
      if (scene.placeholder) { state.issue = placeholderIssue(scene); return; }
      if (state.branchRun) {
        const pending = scene.steps[state.step];
        if (!pending || pending.ref >= state.branchRun.stopRef) {
          const changedScene = completeBranch();
          if (state.issue) return;
          if (changedScene) continue;
        }
      }
      if (state.step >= scene.steps.length) {
        if (scene.next) { enterScene(scene.next); continue; }
        state.ending = true;
        return;
      }
      const step = scene.steps[state.step];
      if (step.condition && state.flags.descentRoute !== step.condition) { state.step++; continue; }
      if (step.kind === "issue") { state.issue = issueForStep(step); return; }
      if ((step.kind === "transition" || step.kind === "routeEnd") && step.target) { enterScene(step.target); continue; }
      if (step.kind === "sprite" || step.kind === "character") { applySpriteInstruction(step); state.step++; continue; }
      if (step.kind === "audio") {
        if (step.action === "music") AudioSupport.playMusic(step.source, step.loop);
        else if (step.action === "effect") AudioSupport.playEffect(step.source);
        else if (step.action === "stop") AudioSupport.stop();
        state.step++; continue;
      }
      if (step.visualCue) return;
      if (hiddenKinds.has(step.kind)) { state.step++; continue; }
      return;
    }
    state.issue = { title: "Story flow stopped", message: "A progression loop was detected and paused.", continueTo: null };
  }

  function updateBackground(scene, force) {
    if (!force && lastSceneId === scene.id) return;
    lastSceneId = scene.id;
    const path = scene.background || null;
    if (path === lastBackground) return;
    lastBackground = path;
    if (transitionTimer) clearTimeout(transitionTimer);
    el.bgNext.classList.remove("visible");
    el.bgNext.style.backgroundImage = path ? "url(\"" + path + "\")" : "none";
    if (path) {
      const preload = new Image();
      preload.onerror = () => console.warn("Background unavailable:", path);
      preload.src = path;
    }
    requestAnimationFrame(() => el.bgNext.classList.add("visible"));
    transitionTimer = setTimeout(() => {
      el.bgCurrent.style.backgroundImage = path ? "url(\"" + path + "\")" : "none";
      el.bgNext.classList.remove("visible");
    }, 700);
  }

  function renderSprites() {
    const visibleIds = Object.entries(state.sprites || {}).filter(([id, presentation]) => {
      const character = characterIndex[id];
      const source = character && ((character.expressions && character.expressions[presentation.expression]) || character.sprite);
      return presentation.visible && Boolean(source);
    }).map(([id]) => id);
    if (visibleIds.length > 2) console.warn("Only two character sprites may be displayed at once.");
    const allowedVisibleIds = new Set(visibleIds.slice(0, 2));
    const staleSprites = Array.from(el.characterLayer.children).filter((img) => !allowedVisibleIds.has(img.dataset.characterId));
    const allowedExitCount = Math.max(0, 2 - allowedVisibleIds.size);
    staleSprites.slice(0, Math.max(0, staleSprites.length - allowedExitCount)).forEach((img) => img.remove());
    const existing = new Map(Array.from(el.characterLayer.children).map((img) => [img.dataset.characterId, img]));
    Object.entries(state.sprites || {}).forEach(([id, presentation]) => {
      const character = characterIndex[id];
      if (!character) return;
      let img = existing.get(id);
      existing.delete(id);
      const source = (character.expressions && character.expressions[presentation.expression]) || character.sprite;
      if (!presentation.visible || !source || !allowedVisibleIds.has(id)) {
        if (img && img.dataset.exiting !== "true") {
          img.dataset.exiting = "true";
          img.classList.add("is-exiting");
          setTimeout(() => { if (img.isConnected && img.dataset.exiting === "true") img.remove(); }, 260);
        }
        return;
      }
      if (!img) {
        img = document.createElement("img");
        img.dataset.characterId = id;
        img.alt = character.name;
        img.src = source;
        img.onerror = () => { img.remove(); console.warn("Character artwork unavailable:", source); };
        el.characterLayer.appendChild(img);
        img.classList.add("is-entering");
        setTimeout(() => { if (img.isConnected) img.classList.remove("is-entering"); }, 280);
      } else {
        img.dataset.exiting = "false";
        img.classList.remove("is-exiting");
        if (img.getAttribute("src") !== source) {
          img.src = source;
          img.classList.remove("is-expression-changing");
          void img.offsetWidth;
          img.classList.add("is-expression-changing");
          setTimeout(() => { if (img.isConnected) img.classList.remove("is-expression-changing"); }, 220);
        }
      }
      img.className = "character-sprite position-" + (presentation.position || "center") + (img.classList.contains("is-entering") ? " is-entering" : "") + (img.classList.contains("is-expression-changing") ? " is-expression-changing" : "");
    });
    existing.forEach((img) => {
      if (img.dataset.exiting === "true") return;
      img.dataset.exiting = "true";
      img.classList.add("is-exiting");
      setTimeout(() => { if (img.isConnected && img.dataset.exiting === "true") img.remove(); }, 260);
    });
  }

  const AudioSupport = {
    music: null,
    playMusic(source, loop) {
      if (!source) return;
      try {
        if (this.music) { this.music.pause(); this.music = null; }
        this.music = new Audio(source);
        this.music.loop = Boolean(loop);
        this.music.play().catch(() => {});
      } catch (_) { /* Audio remains optional until assets are supplied. */ }
    },
    playEffect(source) {
      if (!source) return;
      try { const audio = new Audio(source); audio.play().catch(() => {}); } catch (_) { /* Optional audio. */ }
    },
    stop() { if (this.music) { this.music.pause(); this.music = null; } }
  };

  function clearPresentation() {
    el.choices.replaceChildren();
    el.screen.hidden = true;
    el.issue.hidden = true;
    el.ending.hidden = true;
    el.textbox.hidden = false;
    el.speaker.textContent = "";
    el.speaker.hidden = true;
    el.text.textContent = "";
    el.hint.textContent = "";
  }
  function render() {
    if (!state) return;
    const scene = currentScene();
    if (!scene) return;
    updateBackground(scene, false);
    renderSprites();
    clearPresentation();
    el.btnBack.disabled = !state.history.length;
    if (state.issue) {
      el.textbox.hidden = true;
      el.screen.hidden = true;
      el.issueTitle.textContent = state.issue.title || "Script review note";
      el.issueMessage.textContent = state.issue.message || "This section needs source review.";
      el.issueContinue.hidden = !state.issue.continueTo;
      el.issueAction.textContent = state.issue.backToChoice ? "Back to choices" : "Return to title";
      el.issue.hidden = false;
    } else if (state.ending) {
      el.textbox.hidden = true;
      el.ending.hidden = false;
    } else {
      const step = scene.steps[state.step];
      if (!step) {
        el.textbox.dataset.kind = "narration";
        el.text.textContent = "";
        el.hint.textContent = "Click or press Space to continue";
      } else if (step.kind === "choice") {
        el.textbox.dataset.kind = "choice";
        el.text.textContent = step.prompt || "";
        el.hint.textContent = "";
        (step.options || []).forEach((option, index) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "choice";
          button.textContent = option.label;
          button.addEventListener("click", () => selectChoice(step, option, index));
          el.choices.appendChild(button);
        });
      } else if (step.kind === "screen") {
        el.textbox.hidden = true;
        el.screenLabel.textContent = step.label || "";
        el.screenText.textContent = step.text || "";
        el.screen.hidden = false;
      } else if (step.visualCue) {
        el.textbox.dataset.kind = "visual-cue";
        el.text.textContent = "";
        el.hint.textContent = "Click or press Space to continue";
      } else if (step.kind === "dialogue" || step.kind === "narration" || step.kind === "internal") {
        el.textbox.dataset.kind = step.kind;
        const speakerName = step.kind === "dialogue" ? speakerNameFor(step) : "";
        el.speaker.textContent = speakerName;
        el.speaker.hidden = !speakerName;
        el.text.textContent = step.text || "";
        el.hint.textContent = "Click or press Space to continue";
      }
    }
    autosave();
  }
  function selectChoice(choiceStep, option, optionIndex) {
    if (!state || state.issue) return;
    pushHistory();
    Object.assign(state.flags, option.setFlags || {});
    state.flags.lastChoice = { stepRef: choiceStep.ref, option: optionIndex };
    const scene = currentScene();
    state.branchRun = {
      stopRef: option.stopRef,
      resumeRef: option.resumeRef || null,
      destination: option.destination || null,
      unresolved: option.unresolved || null
    };
    state.step = indexAtRef(scene, option.startRef);
    normalizeFlow();
    render();
  }
  function advance() {
    if (!state || el.game.hidden || state.issue || state.ending) return;
    const scene = currentScene();
    const step = scene && scene.steps[state.step];
    if (step && step.kind === "choice") return;
    pushHistory();
    if (step && step.kind === "screen") {
      // Screen cards advance on the same click as dialogue without changing their source text.
    }
    state.step++;
    normalizeFlow();
    render();
  }
  function back() {
    if (!state || el.game.hidden || !state.history.length) return;
    const previous = state.history.pop();
    state.scene = previous.scene;
    state.step = previous.step;
    state.flags = previous.flags || {};
    state.branchRun = previous.branchRun || null;
    state.sprites = previous.sprites || {};
    state.issue = previous.issue || null;
    state.ending = Boolean(previous.ending);
    lastSceneId = null;
    normalizeFlow();
    render();
  }

  function toBase64(value) {
    const bytes = new TextEncoder().encode(value);
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary);
  }
  function fromBase64(value) {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function stateForSave(source) {
    return { scene: source.scene, step: source.step, flags: source.flags, branchRun: source.branchRun, sprites: source.sprites, history: (source.history || []).slice(-MAX_HISTORY), issue: source.issue, ending: source.ending };
  }
  function encodeState(source) { return toBase64(JSON.stringify({ v: SAVE_VERSION, state: stateForSave(source) })); }
  function validateSnapshot(value) {
    return value && sceneIndex[value.scene] !== undefined && Number.isInteger(value.step) && value.step >= 0 && value.step <= currentSceneSteps(value.scene).length;
  }
  function currentSceneSteps(id) { return scenes[sceneIndex[id]].steps; }
  function decodeState(code) {
    const envelope = JSON.parse(fromBase64(code.trim()));
    if (!envelope || envelope.v !== SAVE_VERSION || !validateSnapshot(envelope.state)) throw new Error("This save code is not compatible with the current LETHE build.");
    const loaded = envelope.state;
    if (!loaded.flags || typeof loaded.flags !== "object" || Array.isArray(loaded.flags)) throw new Error("Invalid story flags.");
    const history = Array.isArray(loaded.history) ? loaded.history.filter(validateSnapshot).slice(-MAX_HISTORY) : [];
    return { ...newState(), ...loaded, flags: loaded.flags, history, sprites: loaded.sprites && typeof loaded.sprites === "object" ? loaded.sprites : {} };
  }
  function autosave() {
    try { localStorage.setItem(SAVE_KEY, encodeState(state)); } catch (_) { /* Storage may be unavailable. */ }
  }
  function readAutosave() {
    try {
      const code = localStorage.getItem(SAVE_KEY);
      return code ? decodeState(code) : null;
    } catch (_) { return null; }
  }

  function showTitle() {
    closePanel();
    el.game.hidden = true;
    el.title.hidden = false;
    el.btnContinue.hidden = !readAutosave();
  }
  function startGame(newStateValue) {
    state = newStateValue;
    lastSceneId = null;
    el.title.hidden = true;
    el.game.hidden = false;
    normalizeFlow();
    render();
  }
  function openPanel() {
    lastFocus = document.activeElement;
    el.panelMsg.textContent = "";
    el.loadCode.value = "";
    const inGame = !el.game.hidden && state;
    el.saveSection.hidden = !inGame;
    if (inGame) el.saveCode.value = encodeState(state);
    el.panel.hidden = false;
    (inGame ? el.btnCopy : el.loadCode).focus();
  }
  function closePanel() {
    if (el.panel.hidden) return;
    el.panel.hidden = true;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  function loadFromInput() {
    const code = el.loadCode.value.trim();
    if (!code) { el.panelMsg.textContent = "Paste a save code first."; return; }
    try {
      const loaded = decodeState(code);
      el.panel.hidden = true;
      lastFocus = null;
      startGame(loaded);
    } catch (error) { el.panelMsg.textContent = error.message || "That code is not valid."; }
  }
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(el.saveCode.value);
      el.panelMsg.textContent = "Copied.";
    } catch (_) {
      el.saveCode.select();
      el.panelMsg.textContent = "Press Ctrl+C (or Cmd+C) to copy the selected code.";
    }
  }
  function continueFromIssue() {
    if (!state || !state.issue || !state.issue.continueTo) return;
    pushHistory();
    const target = state.issue.continueTo;
    enterScene(target);
    normalizeFlow();
    render();
  }
  function handleIssueAction() {
    if (state && state.issue && state.issue.backToChoice) {
      back();
      return;
    }
    showTitle();
  }
  function returnToTitle() { state = null; lastSceneId = null; AudioSupport.stop(); showTitle(); }

  el.btnNew.addEventListener("click", () => startGame(newState()));
  el.btnContinue.addEventListener("click", () => { const saved = readAutosave(); if (saved) startGame(saved); });
  el.btnLoad.addEventListener("click", openPanel);
  el.btnBack.addEventListener("click", back);
  el.btnSave.addEventListener("click", openPanel);
  el.btnMenu.addEventListener("click", showTitle);
  el.stage.addEventListener("click", advance);
  el.textbox.addEventListener("click", advance);
  el.screen.addEventListener("click", advance);
  el.btnCopy.addEventListener("click", copyCode);
  el.btnDoLoad.addEventListener("click", loadFromInput);
  el.btnClose.addEventListener("click", closePanel);
  el.panel.addEventListener("click", (event) => { if (event.target === el.panel) closePanel(); });
  el.issueContinue.addEventListener("click", continueFromIssue);
  el.issueAction.addEventListener("click", handleIssueAction);
  el.btnReturnTitle.addEventListener("click", returnToTitle);
  document.addEventListener("keydown", (event) => {
    if (!el.panel.hidden) { if (event.key === "Escape") closePanel(); return; }
    if (el.game.hidden) return;
    const isButton = event.target instanceof HTMLElement && event.target.tagName === "BUTTON";
    if ((event.key === " " || event.key === "Enter") && !isButton) { event.preventDefault(); advance(); }
    else if (event.key === "ArrowLeft" || event.key === "Backspace") { event.preventDefault(); back(); }
  });

  showTitle();
})();
