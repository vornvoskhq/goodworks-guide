import reviewConfig from "./review-notes.json";

if (!window.__goodworksReviewOverlayLoaded) {
  window.__goodworksReviewOverlayLoaded = true;

  const host = document.createElement("div");
  host.setAttribute("data-goodworks-review-overlay", "true");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; }
    [hidden] { display: none !important; }
    #layer { position: fixed; inset: 0; z-index: 2147483647; pointer-events: none; color: #243047; font: 14px/1.4 system-ui, sans-serif; }
    * { box-sizing: border-box; }
    button, input, textarea { font: inherit; }
    button { cursor: pointer; }
    #toolbar { position: fixed; top: 12px; right: 12px; z-index: 3; display: flex; gap: 8px; align-items: center; pointer-events: auto; }
    .tool-button { border: 1px solid #d6dcea; border-radius: 999px; padding: 9px 14px; background: #fff; color: #26344f; box-shadow: 0 5px 22px #1e33551f; font-weight: 700; }
    .tool-button.primary { color: #fff; border-color: #384b87; background: #384b87; }
    .tool-button:focus-visible, .balloon button:focus-visible, .balloon textarea:focus-visible, .balloon input:focus-visible { outline: 3px solid #e5a93b; outline-offset: 2px; }
    #status { position: fixed; top: 60px; right: 12px; max-width: min(360px, calc(100vw - 24px)); border-radius: 10px; padding: 9px 12px; background: #273654; color: #fff; box-shadow: 0 5px 20px #1e335533; pointer-events: auto; }
    #balloons { position: fixed; inset: 56px 8px 8px; max-height: calc(100vh - 64px); overflow-y: auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-content: start; column-gap: 12px; row-gap: 4px; pointer-events: none; }
    .note-column { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; pointer-events: none; }
    .note-column.right { align-items: flex-end; }
    .balloon { position: relative; z-index: 2; width: min(360px, 100%); margin: 0; padding: 0; border: 1px solid #d9cba9; border-radius: 2px; background: #fffdf7; color: #30394a; box-shadow: none; font: 11px/1.25 system-ui, sans-serif; pointer-events: auto; }
    .balloon-head { display: flex; align-items: baseline; gap: 4px; margin: 0; padding: 0; }
    .balloon-number { flex: 0 0 auto; color: #805c19; font: 700 10px/1.25 system-ui, sans-serif; }
    .balloon-title { flex: 1; margin: 0; padding: 0; color: #4a3b20; font: 700 11px/1.25 system-ui, sans-serif; }
    .balloon-body { margin: 0; padding: 0; color: #38445a; white-space: pre-wrap; font: 11px/1.25 system-ui, sans-serif; }
    .balloon-actions { display: flex; justify-content: flex-end; gap: 0; margin: 0; padding: 0; }
    .small-button { border: 0; border-radius: 8px; padding: 5px 8px; background: #f1f3f7; color: #37445c; font-size: 12px; font-weight: 700; }
    .small-button.remove { background: transparent; color: #7a6441; }
    .balloon textarea, .balloon input { display: block; width: 100%; border: 1px solid #d9dfeb; border-radius: 8px; padding: 8px; background: #fff; color: #243047; }
    .balloon textarea { min-height: 88px; resize: vertical; margin-top: 9px; }
    #connectors { position: fixed; inset: 0; z-index: 1; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    .connector { fill: none; stroke: #c08b30; stroke-width: 2; stroke-dasharray: 4 4; opacity: .88; }
    .connector-dot { fill: #c08b30; stroke: #fff; stroke-width: 2; }
    .empty { border: 1px dashed #cfd6e3; border-radius: 2px; padding: 0; background: #fff; color: #56627a; pointer-events: auto; font-size: 11px; }
    .empty p { margin: 0 0 9px; }
    @media (max-width: 700px) {
      #toolbar { top: 8px; right: 8px; }
      #balloons { top: 50px; grid-template-columns: minmax(0, 1fr); }
      .note-column.right { align-items: flex-end; }
      .balloon { width: min(300px, 100%); }
      #status { top: 52px; right: 8px; }
    }
  `;

  const layer = document.createElement("div");
  layer.id = "layer";
  layer.innerHTML = `
    <svg id="connectors" aria-hidden="true"></svg>
    <div id="toolbar">
      <button class="tool-button primary" id="toggle" type="button">Review notes</button>
    </div>
    <div id="status" hidden></div>
    <div id="balloons" hidden><div class="note-column left" data-side="left"></div><div class="note-column right" data-side="right"></div></div>
  `;
  shadow.append(style, layer);

  const toggle = shadow.querySelector("#toggle");
  const status = shadow.querySelector("#status");
  const balloons = shadow.querySelector("#balloons");
  const leftColumn = shadow.querySelector(".note-column.left");
  const rightColumn = shadow.querySelector(".note-column.right");
  const connectors = shadow.querySelector("#connectors");
  let seededNotes = Array.isArray(reviewConfig.notes) ? reviewConfig.notes.map((note) => ({ ...note, seeded: true })) : [];
  let userNotes = [];
  let hiddenSeedIds = [];
  let enabled = false;
  let selecting = false;
  let draft = null;
  let pageKey = getPageKey();
  let saveTimer = 0;
  let previousCursor = "";

  function getPageKey() {
    return `${location.origin}${location.pathname}`;
  }

  function storageKey(kind, key = pageKey) {
    return `goodworks-review:${kind}:${key}`;
  }

  function getStored(key) {
    try {
      const value = localStorage.getItem(key);
      return Promise.resolve(value === null ? undefined : JSON.parse(value));
    } catch {
      return Promise.resolve(undefined);
    }
  }

  function setStored(values) {
    for (const [key, value] of Object.entries(values)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
    return Promise.resolve();
  }

  function normalize(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  }

  function elementText(element) {
    return normalize(element?.innerText || element?.textContent || "");
  }

  function belongsToOverlay(element) {
    return element === host || host.contains(element) || shadow.contains(element);
  }

  function findTarget(note) {
    if (note.selector) {
      try {
        const selected = document.querySelector(note.selector);
        if (selected && !belongsToOverlay(selected)) {
          const text = elementText(selected);
          if (!note.anchorText || text.includes(normalize(note.anchorText))) return selected;
        }
      } catch { /* A stale selector falls back to its text anchor. */ }
    }

    if (!note.anchorText) return null;
    const anchor = normalize(note.anchorText);
    const candidates = Array.from(document.querySelectorAll("h1,h2,h3,p,button,a,label,li,span,div"))
      .filter((element) => !belongsToOverlay(element))
      .filter((element) => elementText(element).includes(anchor))
      .sort((a, b) => elementText(a).length - elementText(b).length);
    return candidates[0] || null;
  }

  function currentNotes() {
    const seeded = seededNotes.filter((note) => note.path === location.pathname && !hiddenSeedIds.includes(note.id));
    return [...seeded, ...userNotes];
  }

  function nextNoteNumber() {
    return Math.max(0, ...seededNotes.map((note) => Number(note.number) || 0), ...userNotes.map((note) => Number(note.number) || 0)) + 1;
  }

  function noteNumber(note, index = 0) {
    if (Number.isFinite(Number(note.number))) return Number(note.number);
    const userIndex = userNotes.findIndex((item) => item.id === note.id);
    return userIndex >= 0 ? seededNotes.length + userIndex + 1 : index + 1;
  }

  function visibleNotes() {
    return currentNotes().filter((note) => findTarget(note));
  }

  function makeButton(label, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", onClick);
    return button;
  }

  function makeBalloon(note, target) {
    const article = document.createElement("article");
    article.className = "balloon";
    article.dataset.noteId = note.id;
    article.dataset.targetSelector = note.selector || "";
    article.dataset.anchorText = note.anchorText || "";
    article.dataset.side = note.side || (noteNumber(note) % 2 === 0 ? "right" : "left");

    const head = document.createElement("div");
    head.className = "balloon-head";
    const number = document.createElement("span");
    number.className = "balloon-number";
    number.textContent = `#${noteNumber(note)}`;
    const title = document.createElement("div");
    title.className = "balloon-title";
    title.textContent = note.title || "Review note";
    head.append(number, title);
    article.append(head);

    if (note.editing) {
      const titleInput = document.createElement("input");
      titleInput.type = "text";
      titleInput.value = note.title || "My note";
      titleInput.setAttribute("aria-label", "Note title");
      titleInput.style.marginTop = "9px";
      const editor = document.createElement("textarea");
      editor.value = note.body || "";
      editor.placeholder = "Write a suggestion or comment…";
      editor.setAttribute("aria-label", "Note text");
      article.append(titleInput, editor);
      const actions = document.createElement("div");
      actions.className = "balloon-actions";
      actions.append(
        makeButton("Cancel", "small-button", () => { draft = null; render(); }),
        makeButton("Save note", "small-button", async () => {
          const body = editor.value.trim();
          if (!body) { editor.focus(); return; }
          userNotes.push({
            id: note.id,
            number: note.number,
            side: note.side,
            title: titleInput.value.trim() || "My note",
            body,
            selector: note.selector,
            anchorText: note.anchorText,
            seeded: false,
          });
          draft = null;
          await persistUserNotes();
          render();
        }),
      );
      article.append(actions);
      requestAnimationFrame(() => editor.focus());
      return article;
    }

    const body = document.createElement("p");
    body.className = "balloon-body";
    body.textContent = note.body || "";
    article.append(body);

    return article;
  }

  function drawConnectors() {
    connectors.replaceChildren();
    if (!enabled) return;
    const box = layer.getBoundingClientRect();
    connectors.setAttribute("viewBox", `0 0 ${Math.max(1, box.width)} ${Math.max(1, box.height)}`);
    for (const article of balloons.querySelectorAll(".balloon[data-note-id]")) {
      const note = currentNotes().find((item) => item.id === article.dataset.noteId);
      if (!note) continue;
      const target = findTarget(note);
      if (!target) continue;
      const a = target.getBoundingClientRect();
      const b = article.getBoundingClientRect();
      if (!a.width || !a.height || !b.width || !b.height) continue;
      const targetIsLeftOfBalloon = a.left + a.width / 2 < b.left + b.width / 2;
      const x1 = targetIsLeftOfBalloon ? a.right : a.left;
      const y1 = Math.max(a.top + 3, Math.min(a.bottom - 3, b.top + 8));
      const x2 = targetIsLeftOfBalloon ? b.left : b.right;
      const y2 = Math.max(b.top + 2, Math.min(b.bottom - 2, y1));
      const bend = (x2 - x1) * 0.42;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`);
      path.setAttribute("class", "connector");
      connectors.append(path);
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", String(x1));
      dot.setAttribute("cy", String(y1));
      dot.setAttribute("r", "4");
      dot.setAttribute("class", "connector-dot");
      connectors.append(dot);
    }
  }

  function render() {
    const count = visibleNotes().length;
    toggle.textContent = enabled ? `Hide notes (${count})` : `Review notes (${count})`;
    toggle.setAttribute("aria-pressed", String(enabled));
    balloons.hidden = !enabled;
    status.hidden = !selecting;
    status.textContent = selecting ? "Click an item on the page to attach your note. Press Escape to cancel." : "";
    leftColumn.replaceChildren();
    rightColumn.replaceChildren();
    connectors.replaceChildren();
    if (!enabled) return;

    const notes = currentNotes();
    const placed = [];
    for (const note of notes) {
      const target = findTarget(note);
      if (target) placed.push({ note, target });
    }

    if (draft) {
      const target = findTarget(draft);
      if (target) placed.push({ note: { ...draft, editing: true }, target });
    }

    if (!placed.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      const message = document.createElement("p");
      message.textContent = "No review notes point to visible items on this screen.";
      empty.append(message, makeButton("Add a note", "small-button", startSelecting));
      leftColumn.append(empty);
    } else {
      placed.forEach(({ note, target }, index) => {
        const balloon = makeBalloon(note, target);
        const side = note.side || (noteNumber(note, index) % 2 === 0 ? "right" : "left");
        (side === "right" ? rightColumn : leftColumn).append(balloon);
      });
    }

    requestAnimationFrame(drawConnectors);
  }

  async function persistUserNotes() {
    await setStored({ [storageKey("user")]: userNotes });
  }

  async function persistHiddenIds() {
    await setStored({ [storageKey("hidden")]: hiddenSeedIds });
  }

  async function loadPageNotes() {
    pageKey = getPageKey();
    userNotes = (await getStored(storageKey("user"))) || [];
    hiddenSeedIds = (await getStored(storageKey("hidden"))) || [];
    render();
  }

  function setSelecting(value) {
    if (value && !selecting) previousCursor = document.documentElement.style.cursor;
    selecting = value;
    document.documentElement.style.cursor = value ? "crosshair" : previousCursor;
    render();
  }

  function startSelecting() {
    draft = null;
    setSelecting(true);
  }

  function makeSelector(element) {
    if (element.id) return `#${CSS.escape(element.id)}`;
    const parts = [];
    let node = element;
    while (node && node.nodeType === Node.ELEMENT_NODE && node !== document.body && parts.length < 6) {
      let part = node.tagName.toLowerCase();
      if (node.parentElement) {
        const siblings = Array.from(node.parentElement.children).filter((sibling) => sibling.tagName === node.tagName);
        if (siblings.length > 1) part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
      }
      parts.unshift(part);
      if (node.parentElement?.id) {
        parts.unshift(`#${CSS.escape(node.parentElement.id)}`);
        break;
      }
      node = node.parentElement;
    }
    return parts.join(" > ");
  }

  function selectPageItem(event) {
    if (!selecting) return;
    const path = event.composedPath();
    if (path.some((item) => item === host || item === shadow || (item instanceof Element && item.hasAttribute("data-goodworks-review-overlay")))) return;
    const clicked = event.target instanceof Element ? event.target : null;
    if (!clicked) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const target = clicked.closest("button,a,input,textarea,select,label,h1,h2,h3,p,[role='button']") || clicked;
    draft = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      number: nextNoteNumber(),
      side: nextNoteNumber() % 2 === 0 ? "right" : "left",
      title: "My note",
      body: "",
      selector: makeSelector(target),
      anchorText: elementText(target).slice(0, 180),
      seeded: false,
      editing: true,
    };
    setSelecting(false);
    enabled = true;
    render();
  }

  async function clearPageNotes() {
    if (!confirm("Remove your notes and hide all review suggestions on this page in this browser?")) return;
    userNotes = [];
    hiddenSeedIds = seededNotes.filter((note) => note.path === location.pathname).map((note) => note.id);
    await Promise.all([persistUserNotes(), persistHiddenIds()]);
    draft = null;
    render();
  }

  async function restoreSuggestions() {
    hiddenSeedIds = [];
    await persistHiddenIds();
    render();
  }

  toggle.addEventListener("click", () => {
    enabled = !enabled;
    if (!enabled) setSelecting(false);
    render();
  });

  const addButton = makeButton("Add note", "tool-button", startSelecting);
  const clearButton = makeButton("Clear page notes", "tool-button", clearPageNotes);
  const restoreButton = makeButton("Restore suggestions", "tool-button", restoreSuggestions);
  addButton.hidden = true;
  clearButton.hidden = true;
  restoreButton.hidden = true;
  shadow.querySelector("#toolbar").append(addButton, restoreButton, clearButton);
  toggle.addEventListener("click", () => {
    addButton.hidden = !enabled;
    clearButton.hidden = !enabled;
    restoreButton.hidden = !enabled;
  });

  document.addEventListener("click", selectPageItem, true);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selecting) setSelecting(false);
  }, true);
  window.addEventListener("scroll", () => requestAnimationFrame(drawConnectors), true);
  window.addEventListener("resize", () => requestAnimationFrame(drawConnectors));
  balloons.addEventListener("scroll", () => requestAnimationFrame(drawConnectors));
  window.addEventListener("popstate", loadPageNotes);

  const observer = new MutationObserver((records) => {
    if (getPageKey() !== pageKey) {
      loadPageNotes();
      return;
    }
    if (!enabled) return;
    const changedPage = records.some((record) => {
      if (belongsToOverlay(record.target)) return false;
      return [...record.addedNodes, ...record.removedNodes].some((node) => node !== host && !(node instanceof Element && belongsToOverlay(node)));
    });
    if (changedPage) {
      clearTimeout(saveTimer);
      saveTimer = window.setTimeout(render, 90);
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  document.documentElement.append(host);
  loadPageNotes();
}
