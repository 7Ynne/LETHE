(function () {
  "use strict";

  const AUTOSAVE_KEY = "vn-autosave";
  const SAVE_VERSION = 1;
  const MAX_SAVED_HISTORY = 100;

  /* ---------- Scene lookup ---------- */

  const sceneIndex = {};
  scenes.forEach((scene, i) => {
    if (sceneIndex[scene.id] !== undefined) {
      console.warn("Duplicate scene id:", scene.id);
    }
    sceneIndex[scene.id] = i;
  });
  const START_SCENE = scenes[0].id;

  /* ---------- DOM ---------- */

  const $ = (id) => document.getElementById(id);
  const el = {
    title: $("title-screen"),
    game: $("game"),
    stage: $("stage"),
    speaker: $("speaker"),
    text: $("text"),
    hint: $("hint"),
    choices: $("choices"),
    textbox: $("textbox"),
    btnContinue: $("btn-continue"),
    btnNew: $("btn-new"),
    btnLoad: $("btn-load"),
    btnBack: $("btn-back"),
    btnSave: $("btn-save"),
    btnMenu: $("btn-menu"),
    panel: $("panel"),
    saveSection: $("save-section"),
    saveCode: $("save-code"),
    loadCode: $("load-code"),
    panelMsg: $("panel-msg"),
    btnCopy: $("btn-copy"),
    btnDoLoad: $("btn-do-load"),
    btnClose: $("btn-close")
  };

  /* ---------- State ---------- */

  // state = { scene: "id", flags: {}, bg: "", history: [{ scene, flags, bg }] }
  let state = null;
  let lastFocus = null;

  function newState() {
    return { scene: START_SCENE, flags: {}, bg: "", history: [] };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function currentScene() {
    return scenes[sceneIndex[state.scene]];
  }

  /* ---------- Moving through the story ---------- */

  function nextTarget(scene) {
    let target = scene.goto;
    if (typeof target === "function") target = target(state.flags);
    if (target) return target;
    const i = sceneIndex[scene.id] + 1;
    return i < scenes.length ? scenes[i].id : null;
  }

  function applyChanges(change) {
    if (!change) return;
    if (change.set) Object.assign(state.flags, change.set);
    if (change.add) {
      for (const key in change.add) {
        state.flags[key] = (Number(state.flags[key]) || 0) + change.add[key];
      }
    }
  }

  function goTo(id, change) {
    if (sceneIndex[id] === undefined) {
      console.error("No scene with id:", id);
      return;
    }
    // Snapshot BEFORE the change so Back also undoes a choice's flags.
    state.history.push({
      scene: state.scene,
      flags: clone(state.flags),
      bg: state.bg
    });
    applyChanges(change);
    state.scene = id;
    render();
  }

  function next() {
    if (!state || el.game.hidden) return;
    const scene = currentScene();
    if (scene.choices && scene.choices.length) return;
    const target = nextTarget(scene);
    if (target) goTo(target);
  }

  function back() {
    if (!state || el.game.hidden || state.history.length === 0) return;
    const prev = state.history.pop();
    state.scene = prev.scene;
    state.flags = prev.flags;
    state.bg = prev.bg;
    render();
  }

  /* ---------- Dialogue displayer ---------- */

  function applyBackground(bg) {
    if (/\.(png|jpe?g|webp|gif|svg)$/i.test(bg)) {
      el.stage.style.backgroundImage = "url('" + bg + "')";
    } else {
      el.stage.style.backgroundImage = "none";
      el.stage.style.backgroundColor = bg || "";
    }
  }

  function render() {
    const scene = currentScene();
    if (scene.bg) state.bg = scene.bg;
    applyBackground(state.bg);

    const text = typeof scene.text === "function" ? scene.text(state.flags) : scene.text;
    el.speaker.textContent = scene.speaker || "";
    el.text.textContent = text || "";

    el.choices.innerHTML = "";
    const hasChoices = scene.choices && scene.choices.length > 0;
    if (hasChoices) {
      scene.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.className = "choice";
        button.textContent = choice.label;
        button.addEventListener("click", () => goTo(choice.goto, choice));
        el.choices.appendChild(button);
      });
      el.hint.textContent = "";
    } else {
      el.hint.textContent = nextTarget(scene) ? "▸" : "The end";
    }

    el.btnBack.disabled = state.history.length === 0;
    autosave();
  }

  /* ---------- Save codes ---------- */

  function toBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary);
  }

  function fromBase64(b64) {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function encodeState(s) {
    return toBase64(JSON.stringify({
      v: SAVE_VERSION,
      scene: s.scene,
      flags: s.flags,
      bg: s.bg,
      history: s.history.slice(-MAX_SAVED_HISTORY)
    }));
  }

  function decodeState(code) {
    const data = JSON.parse(fromBase64(code.trim()));
    const valid =
      data &&
      data.v === SAVE_VERSION &&
      sceneIndex[data.scene] !== undefined &&
      data.flags && typeof data.flags === "object" &&
      Array.isArray(data.history);
    if (!valid) throw new Error("Invalid save code");
    return {
      scene: data.scene,
      flags: data.flags,
      bg: typeof data.bg === "string" ? data.bg : "",
      history: data.history.filter((h) => h && sceneIndex[h.scene] !== undefined)
    };
  }

  function autosave() {
    try {
      localStorage.setItem(AUTOSAVE_KEY, encodeState(state));
    } catch (e) { /* storage unavailable: ignore */ }
  }

  function readAutosave() {
    try {
      const code = localStorage.getItem(AUTOSAVE_KEY);
      return code ? decodeState(code) : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Screens ---------- */

  function showTitle() {
    closePanel();
    el.game.hidden = true;
    el.title.hidden = false;
    el.btnContinue.hidden = !readAutosave();
  }

  function startGame(newGameState) {
    state = newGameState;
    el.title.hidden = true;
    el.game.hidden = false;
    render();
  }

  /* ---------- Save / load panel ---------- */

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
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function loadFromInput() {
    const code = el.loadCode.value.trim();
    if (!code) {
      el.panelMsg.textContent = "Paste a save code first.";
      return;
    }
    try {
      const loaded = decodeState(code);
      el.panel.hidden = true;
      lastFocus = null;
      startGame(loaded);
    } catch (e) {
      el.panelMsg.textContent = "That code isn't valid. Check that you copied all of it.";
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(el.saveCode.value);
      el.panelMsg.textContent = "Copied.";
    } catch (e) {
      el.saveCode.select();
      el.panelMsg.textContent = "Press Ctrl+C (or Cmd+C) to copy the selected code.";
    }
  }

  /* ---------- Events ---------- */

  el.btnNew.addEventListener("click", () => startGame(newState()));
  el.btnContinue.addEventListener("click", () => {
    const saved = readAutosave();
    if (saved) startGame(saved);
  });
  el.btnLoad.addEventListener("click", openPanel);

  el.btnBack.addEventListener("click", back);
  el.btnSave.addEventListener("click", openPanel);
  el.btnMenu.addEventListener("click", showTitle);

  el.stage.addEventListener("click", next);
  el.textbox.addEventListener("click", next);

  el.btnCopy.addEventListener("click", copyCode);
  el.btnDoLoad.addEventListener("click", loadFromInput);
  el.btnClose.addEventListener("click", closePanel);
  el.panel.addEventListener("click", (e) => {
    if (e.target === el.panel) closePanel();
  });

  document.addEventListener("keydown", (e) => {
    if (!el.panel.hidden) {
      if (e.key === "Escape") closePanel();
      return;
    }
    if (el.game.hidden) return;
    const onButton = e.target instanceof HTMLElement && e.target.tagName === "BUTTON";
    if ((e.key === " " || e.key === "Enter") && !onButton) {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
      e.preventDefault();
      back();
    }
  });

  showTitle();
})();