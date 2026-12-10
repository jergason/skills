// Install with browserContext.addInitScript({ path }) before opening the page.
(() => {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.inert = true;
  host.style.cssText = "all: initial !important; position: fixed !important; inset: 0 !important; z-index: 2147483647 !important; pointer-events: none !important;";

  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `<style>
    * { box-sizing: border-box; pointer-events: none }
    [hidden] { display: none !important }
    #surface {
      --ease-out: cubic-bezier(.23, 1, .32, 1);
      --accent: #ffaf58;
      position: absolute; inset: 0; overflow: hidden;
      font-family: system-ui, sans-serif; color-scheme: light;
    }
    #cursor, #contact, .corner { position: absolute; top: 0; left: 0 }
    #cursor { --hotspot: 2px; z-index: 2; width: 25px; height: 30px;
      margin: -2px 0 0 calc(0px - var(--hotspot)) }
    #cursor[data-shape="hand"] { --hotspot: 9px }
    #cursor[data-shape="text"] { --hotspot: 12px; margin-top: -15px }
    #cursor svg {
      display: block; width: 100%; height: 100%; overflow: visible;
      filter: drop-shadow(0 1px 1.2px rgb(0 0 0 / 42%));
      transform-origin: var(--hotspot) 2px; transition: transform 125ms var(--ease-out);
    }
    #cursor[data-shape="text"] svg { transform-origin: center }
    #cursor path { display: none }
    #cursor[data-shape="arrow"] .arrow, #cursor[data-shape="hand"] .hand,
    #cursor[data-shape="text"] .beam { display: inline }
    #cursor[data-pressed] svg { transform: scale(.94) }
    #contact { width: 36px; height: 36px; margin: -18px }
    #contact::after {
      content: ""; position: absolute; inset: 0; border-radius: 50%;
      border: 2px solid var(--accent); background: rgb(255 175 88 / 17%);
      box-shadow: 0 0 0 1px rgb(54 31 11 / 68%), inset 0 0 0 1px rgb(54 31 11 / 35%);
      opacity: 0; transform: scale(1.22);
      transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
    }
    #contact[data-down]::after { opacity: 1; transform: scale(.96); transition-duration: 0ms }
    .corner {
      width: 9px; height: 9px; border: solid var(--accent);
      filter: drop-shadow(0 0 1px #4a2e16);
    }
    #start { border-width: 2px 0 0 2px; border-top-left-radius: 4px }
    #end { border-width: 0 2px 2px 0; border-bottom-right-radius: 4px }
    #keys {
      position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
      display: flex; gap: 3px; align-items: stretch; padding: 2px 2px 4px;
      border-radius: 9px; background: #454542;
      box-shadow: 0 0 0 1px rgb(255 255 255 / 56%), 0 2px 3px rgb(24 24 27 / 16%),
        0 5px 12px rgb(24 24 27 / 12%);
    }
    #keys[data-above] { top: 16px; bottom: auto }
    kbd {
      display: inline-flex; align-items: center; justify-content: center; gap: .38em;
      min-width: 1.75em; padding: .15em .48em .22em; border-radius: 7px;
      font: 550 clamp(20px, 2.1vw, 26px)/1.15 system-ui, sans-serif;
      color: #25262a; background: #f8f7f3; white-space: nowrap;
      box-shadow: inset 0 -2px #c9c7c1, inset 0 1px #fff;
    }
    #keys[data-down] kbd { background: #ebe9e3; box-shadow: inset 0 1px 1px #d9d7d0 }
    kbd small { font: inherit; font-size: .83em }
    @media (max-width: 440px) {
      #keys { gap: 2px }
      kbd:not(:last-child) small { display: none }
    }
    @media (prefers-reduced-motion: reduce) {
      #cursor svg, #cursor[data-pressed] svg, #contact::after, #contact[data-down]::after {
        transform: none;
      }
    }
  </style>
  <div id="surface">
    <i class="corner" id="start" hidden></i><i class="corner" id="end" hidden></i>
    <div id="contact"></div>
    <div id="cursor" data-shape="arrow" hidden>
      <svg viewBox="0 0 25 30" fill="#242528" stroke="white" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <path class="arrow" d="M2 2L21.7 14.4L13.1 15.5L17.5 24.2L12.8 26.7L8.4 17.6L3.1 23.5Z"/>
        <path class="hand" d="M6.6 16.2V4.7a2.5 2.5 0 0 1 5 0v7.1a2.3 2.3 0 0 1 4.3-.6a2.3 2.3 0 0 1 4.1 1.1a2.1 2.1 0 0 1 3.3 1.8v5.2c0 3-1.4 5.1-2.9 7.3H10.2c-1.9-1.1-3.6-3.5-4.9-5.4L1.7 16a2.3 2.3 0 0 1 3.6-2.7Z"/>
        <path class="beam" d="M7 4h10v3h-3.5v16H17v3H7v-3h3.5V7H7Z" stroke-width="1.5"/>
      </svg>
    </div>
    <div id="keys" hidden></div>
  </div>`;

  const cursor = root.getElementById("cursor");
  const contact = root.getElementById("contact");
  const keys = root.getElementById("keys");
  const start = root.getElementById("start");
  const end = root.getElementById("end");
  const mount = () => {
    if (!host.isConnected) document.documentElement.append(host);
  };
  const listen = (name, handler) => window.addEventListener(name, handler, { capture: true, passive: true });
  const place = (el, x, y) => { el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

  const cursorShapes = { pointer: "hand", text: "text", none: "none" };
  function pointerShape(event) {
    const target = event.composedPath()[0];
    if (!(target instanceof Element)) return;
    const style = getComputedStyle(target).cursor;
    cursor.dataset.shape = cursorShapes[style] || "arrow";
  }
  listen("pointerover", pointerShape);
  function movePointer(event) {
    mount();
    cursor.hidden = event.pointerType === "touch";
    place(cursor, event.clientX, event.clientY);
  }
  listen("pointermove", movePointer);
  listen("pointerout", event => {
    if (!event.relatedTarget || event.relatedTarget instanceof HTMLIFrameElement) cursor.hidden = true;
  });

  // A quick down/up can land between two video frames. Give it a readable contact frame.
  let pressedAt = 0;
  let releaseTimer;
  listen("pointerdown", event => {
    pointerShape(event);
    movePointer(event);
    keys.hidden = true;
    clearTimeout(releaseTimer);
    pressedAt = performance.now();
    place(contact, event.clientX, event.clientY);
    contact.setAttribute("data-down", "");
    cursor.setAttribute("data-pressed", "");
  });
  function release() {
    cursor.removeAttribute("data-pressed");
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => contact.removeAttribute("data-down"),
      Math.max(0, 125 - (performance.now() - pressedAt)));
  }
  listen("pointerup", release);
  listen("pointercancel", release);
  listen("blur", event => {
    if (event.target !== window) return;
    release();
    keys.hidden = true;
  });

  // Two corners sit beyond the native outline. A layout shift must carry them with it.
  let focused;
  let focusFrame;
  function trackFocus() {
    const rect = focused?.isConnected && focused.getBoundingClientRect();
    const visible = rect && rect.width && rect.height && rect.right > 0 &&
      rect.bottom > 0 && rect.left < innerWidth && rect.top < innerHeight;
    start.hidden = end.hidden = !visible;
    if (visible) {
      place(start, Math.max(1, rect.left - 8), Math.max(1, rect.top - 8));
      place(end, Math.min(innerWidth - 10, rect.right - 1), Math.min(innerHeight - 10, rect.bottom - 1));
      if (!keys.hidden) positionKeys(rect);
    }
    if (rect) focusFrame = requestAnimationFrame(trackFocus);
  }
  listen("focusin", event => {
    mount();
    focused = event.composedPath()[0];
    cancelAnimationFrame(focusFrame);
    trackFocus();
  });
  listen("focusout", () => {
    cancelAnimationFrame(focusFrame);
    focused = null;
    start.hidden = end.hidden = true;
  });

  // Keep the keys in a consistent reading position, away from the active field.
  function positionKeys(rect) {
    const half = keys.offsetWidth / 2 + 8;
    const overlap = rect && rect.bottom > innerHeight - keys.offsetHeight - 24 &&
      rect.left < innerWidth / 2 + half && rect.right > innerWidth / 2 - half;
    keys.toggleAttribute("data-above", Boolean(overlap && rect.top > keys.offsetHeight + 24));
  }

  const legends = new Map([
    ["Tab", ["⇥", "tab"]], ["Enter", ["↵", "return"]], ["Escape", ["esc"]],
    ["Backspace", ["⌫"]], ["Delete", ["del"]], ["Home", ["home"]], ["End", ["end"]],
    ["PageUp", ["pg up"]], ["PageDown", ["pg dn"]], [" ", ["space"]],
    ["ArrowUp", ["↑"]], ["ArrowDown", ["↓"]], ["ArrowLeft", ["←"]], ["ArrowRight", ["→"]],
  ]);
  function keycap([symbol, legend]) {
    const cap = document.createElement("kbd");
    cap.textContent = symbol;
    if (legend) {
      const small = document.createElement("small");
      small.textContent = legend;
      cap.append(small);
    }
    return cap;
  }
  let clearKeys;
  let liftKeys;
  let displayedCode;
  let keyDownAt;
  listen("keydown", event => {
    const target = event.composedPath()[0];
    const editing = target.isContentEditable || target.closest?.("input, textarea, [role=textbox]");
    const chord = event.metaKey || event.ctrlKey || event.altKey;
    if (event.isComposing || event.getModifierState("AltGraph")) return;
    const key = legends.get(event.key);
    const printableShortcut = (chord || !editing) && /^[!-~]$/.test(event.key);
    const functionKey = /^F(?:[1-9]|1[0-9]|2[0-4])$/.test(event.key);
    if (!key && !printableShortcut && !functionKey) {
      if (editing && event.key.length === 1) {
        keys.hidden = true;
        cursor.hidden = true;
      }
      return;
    }

    mount();
    cursor.hidden = true;
    const mac = navigator.platform.startsWith("Mac");
    const caps = [
      event.ctrlKey && ["ctrl"], event.altKey && (mac ? ["⌥", "opt"] : ["alt"]),
      event.shiftKey && ["⇧", "shift"], event.metaKey && (mac ? ["⌘", "cmd"] : ["meta"]),
      key || [event.key.toUpperCase()],
    ].filter(Boolean);
    keys.replaceChildren(...caps.map(keycap));
    keys.hidden = false;
    keys.setAttribute("data-down", "");
    displayedCode = event.code || event.key;
    keyDownAt = performance.now();
    positionKeys(focused?.getBoundingClientRect());
    clearTimeout(clearKeys);
    clearTimeout(liftKeys);
  });
  listen("keyup", event => {
    if ((event.code || event.key) !== displayedCode) return;
    displayedCode = null;
    liftKeys = setTimeout(() => keys.removeAttribute("data-down"),
      Math.max(0, 100 - (performance.now() - keyDownAt)));
    clearKeys = setTimeout(() => { keys.hidden = true; }, 1000);
  });
  listen("input", () => { cursor.hidden = true; });
})();
