/* ════════════════════════════════════════════════════════════════
   DIGITAL BIRTHDAY CARD — behaviour
   ────────────────────────────────────────────────────────────────
   You should not need to edit this file. All the words live in
   js/config.js, the photo goes in assets/gift-photo.jpg, and the
   music instructions are in index.html.

   What this file does:
     1. ROUTER      — hash-based page navigation (back button works)
     2. TEXT FILL   — pours CONFIG text into the page
     3. PAGE LOGIC  — per-page reveals (reasons, letter, wishes…)
     4. EFFECTS     — particles, sparkles, cursor hearts, floating
                      hearts, optional music
   ════════════════════════════════════════════════════════════════ */

"use strict";

/* ────────────────────────────────────────────────
   1. ROUTER — pages, order, and hash navigation
   ──────────────────────────────────────────────── */

// The order of the card. Each id matches a <section id="page-…">.
const PAGES = [
  "landing",   // envelope
  "message",   // page 1 — heartfelt message
  "reasons",   // page 2 — things I love about you
  "letter",    // page 3 — a letter to you
  "wishes",    // page 4 — birthday wishes
  "surprise",  // page 5 — the glowing gift
  "gift",      // final — the photo
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentPage = null;
let leaveTimer = null;

/** Read the page name from the URL hash, falling back to landing. */
function pageFromHash() {
  const name = location.hash.replace(/^#\/?/, "");
  return PAGES.includes(name) ? name : "landing";
}

/** Navigate forward: update the hash; the hashchange listener
    does the actual work, so the browser back button "just works". */
function goTo(name) {
  if (name === currentPage) return;
  location.hash = "/" + name;
}

/** Show a page: fade out the old one, fade in the new one. */
function showPage(name) {
  if (name === currentPage) return;
  const next = document.getElementById("page-" + name);
  const prev = currentPage && document.getElementById("page-" + currentPage);
  currentPage = name;

  // Sparkle burst marks the transition (skipped on first load)
  if (prev) sparkleBurst();

  // Let the outgoing page play its leave animation, then hide it
  if (leaveTimer) clearTimeout(leaveTimer);
  if (prev) {
    prev.classList.remove("is-active", "is-entering");
    prev.classList.add("is-leaving");
    leaveTimer = setTimeout(() => prev.classList.remove("is-leaving"), 460);
  }

  next.classList.add("is-active", "is-entering");
  next.addEventListener("animationend", () => next.classList.remove("is-entering"), { once: true });
  window.scrollTo({ top: 0, behavior: "instant" });

  // Page 6 darkens the whole card
  document.body.classList.toggle("is-dark", name === "surprise");

  updateProgress(name);
  runPageEnterLogic(name);
}

window.addEventListener("hashchange", () => showPage(pageFromHash()));

/* ────────────────────────────────────────────────
   2. TEXT FILL — pour js/config.js into the page
   ──────────────────────────────────────────────── */

/** Any element with data-config="key" gets its text from CONFIG. */
function fillConfigText() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const value = CONFIG[el.dataset.config];
    if (value !== undefined) el.textContent = value;
  });
}

/** Build the dynamic lists: message paragraphs, reasons,
    memory cards, letter paragraphs, and wish cards. */
function buildContent() {
  // Page 1 — message paragraphs
  const messageBody = document.getElementById("message-body");
  CONFIG.messageParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    messageBody.appendChild(p);
  });

  // Page 2 — reasons (revealed one at a time)
  const reasonsList = document.getElementById("reasons-list");
  CONFIG.reasons.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    reasonsList.appendChild(li);
  });

  // Page 3 — letter paragraphs + signoff
  const letterBody = document.getElementById("letter-body");
  CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });
  document.getElementById("letter-signoff").textContent = CONFIG.letterSignoff;

  // Page 4 — wish cards (staggered float animation)
  const wishGrid = document.getElementById("wish-grid");
  CONFIG.wishes.forEach((wish, i) => {
    const card = document.createElement("div");
    card.className = "wish-card";
    card.style.animationDelay = (i * 0.7) + "s";
    card.innerHTML = `<span class="wish-icon">${wish.icon}</span>`;
    card.appendChild(document.createTextNode(wish.text));
    wishGrid.appendChild(card);
  });
}

/* ────────────────────────────────────────────────
   3. PAGE LOGIC — reveals & progress
   ──────────────────────────────────────────────── */

/** Reveal the children of a .fade-stack one by one. */
function playFadeStack(container, stepMs = 900) {
  const items = container.querySelectorAll("p");
  items.forEach((p, i) => {
    p.classList.remove("is-shown");
    setTimeout(() => p.classList.add("is-shown"), 300 + i * stepMs);
  });
  return 300 + items.length * stepMs; // total duration
}

let reasonsRevealed = 0;

/** Runs every time a page becomes visible. */
function runPageEnterLogic(name) {
  if (name === "message") {
    playFadeStack(document.getElementById("message-body"), reduceMotion ? 60 : 900);
  }

  if (name === "letter") {
    const total = playFadeStack(document.getElementById("letter-body"), reduceMotion ? 60 : 1100);
    const signoff = document.getElementById("letter-signoff");
    signoff.classList.remove("is-shown");
    setTimeout(() => signoff.classList.add("is-shown"), total);
  }

  if (name === "gift") {
    startFloatingHearts();
    startMusicIfEnabled();
  } else {
    stopFloatingHearts();
  }
}

/** Progress dots — one per page after the landing screen. */
function buildProgress() {
  const nav = document.getElementById("progress");
  for (let i = 1; i < PAGES.length; i++) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.title = document.getElementById("page-" + PAGES[i]).dataset.title;
    nav.appendChild(dot);
  }
}

function updateProgress(name) {
  const nav = document.getElementById("progress");
  const index = PAGES.indexOf(name); // 0 = landing (dots hidden)
  nav.classList.toggle("is-hidden-soft", index === 0);
  nav.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("is-done", i + 1 < index);
    dot.classList.toggle("is-current", i + 1 === index);
  });
}

/* ────────────────────────────────────────────────
   4. EFFECTS
   ──────────────────────────────────────────────── */

/* — Floating particle background (soft drifting orbs) — */
function startParticles() {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const COUNT = reduceMotion ? 0 : Math.min(38, Math.floor(window.innerWidth / 34));
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 3,
      speed: 0.12 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.35, // some gold, mostly blush
    });
  }

  function frame(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dark = document.body.classList.contains("is-dark");
    for (const p of particles) {
      p.y -= p.speed;
      p.x += p.drift + Math.sin(t / 2400 + p.phase) * 0.18;
      if (p.y < -8) { p.y = canvas.height + 8; p.x = Math.random() * canvas.width; }

      const twinkle = 0.35 + 0.3 * Math.sin(t / 900 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      // gold specks glow brighter on the dark surprise page
      ctx.fillStyle = p.gold
        ? `rgba(214, 175, 90, ${dark ? twinkle + 0.25 : twinkle})`
        : `rgba(232, 180, 184, ${dark ? twinkle * 0.5 : twinkle})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  if (COUNT > 0) requestAnimationFrame(frame);
}

/* — Gold sparkle burst on every page transition — */
function sparkleBurst() {
  if (reduceMotion) return;
  const symbols = ["✦", "✧", "❈", "✺"];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = symbols[i % symbols.length];
    s.style.left = 15 + Math.random() * 70 + "vw";
    s.style.top = 15 + Math.random() * 60 + "vh";
    s.style.fontSize = 9 + Math.random() * 13 + "px";
    s.style.animationDelay = Math.random() * 0.25 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1300);
  }
}

/* — Tiny hearts trailing the cursor (throttled for 60fps) — */
function startCursorHearts() {
  if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
  let last = 0;
  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - last < 120) return; // at most ~8 hearts per second
    last = now;
    const h = document.createElement("span");
    h.className = "cursor-heart";
    h.textContent = Math.random() < 0.25 ? "🤍" : "❤️";
    h.style.left = e.clientX + "px";
    h.style.top = e.clientY + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  });
}

/* — Soft hearts floating up the final page — */
let heartInterval = null;

function startFloatingHearts() {
  if (heartInterval || reduceMotion) return;
  const spawn = () => {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = ["❤️", "💗", "🤍", "💛"][Math.floor(Math.random() * 4)];
    h.style.left = Math.random() * 96 + "vw";
    h.style.fontSize = 14 + Math.random() * 20 + "px";
    h.style.animationDuration = 7 + Math.random() * 6 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 14000);
  };
  for (let i = 0; i < 5; i++) setTimeout(spawn, i * 500); // opening flurry
  heartInterval = setInterval(spawn, 1400);
}

function stopFloatingHearts() {
  if (heartInterval) {
    clearInterval(heartInterval);
    heartInterval = null;
  }
}

/* — Optional background music (see index.html + config.js) — */
function startMusicIfEnabled() {
  if (!CONFIG.ENABLE_MUSIC) return;
  const audio = document.getElementById("bg-music");
  audio.volume = CONFIG.MUSIC_VOLUME ?? 0.35;
  // play() returns a promise; browsers may still block it if the
  // visitor somehow reached this page without clicking — that's fine.
  audio.play().catch(() => {});
}

/* ────────────────────────────────────────────────
   BOOT — wire everything up
   ──────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", () => {
  fillConfigText();
  buildContent();
  buildProgress();
  startParticles();
  startCursorHearts();

  // Landing: open the envelope, pause for the animation, then go
  document.getElementById("open-card-btn").addEventListener("click", () => {
    const envelope = document.getElementById("envelope");
    if (envelope.classList.contains("is-open")) return;
    envelope.classList.add("is-open");
    setTimeout(() => goTo("message"), reduceMotion ? 100 : 950);
  });

  // Every "Next / Continue" button advances to the following page
  document.querySelectorAll(".nav-next").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = PAGES.indexOf(currentPage);
      if (index < PAGES.length - 1) goTo(PAGES[index + 1]);
    });
  });

  // Page 2: reveal reasons one at a time
  const revealBtn = document.getElementById("reveal-reason-btn");
  revealBtn.addEventListener("click", () => {
    const items = document.querySelectorAll("#reasons-list li");
    if (reasonsRevealed < items.length) {
      items[reasonsRevealed].classList.add("is-shown");
      items[reasonsRevealed].scrollIntoView({ behavior: "smooth", block: "nearest" });
      reasonsRevealed++;
    }
    // After the last reason: swap the reveal button for Continue
    if (reasonsRevealed >= items.length) {
      revealBtn.classList.add("is-hidden");
      document.getElementById("reasons-continue-btn").classList.remove("is-hidden");
    }
  });

  // Final page: replay button returns to the start
  document.getElementById("replay-btn").addEventListener("click", () => {
    document.getElementById("envelope").classList.remove("is-open");
    goTo("landing");
  });

  // If the photo hasn't been added yet, show a gentle placeholder
  // instead of a broken image icon.
  const photo = document.getElementById("gift-photo");
  photo.addEventListener("error", () => {
    const note = document.createElement("div");
    note.style.cssText =
      "aspect-ratio:4/5;display:flex;flex-direction:column;align-items:center;" +
      "justify-content:center;gap:.6rem;border-radius:5px;text-align:center;padding:1rem;" +
      "background:linear-gradient(160deg,#f7e3de,#f3d7d3);color:#a95c68;" +
      "font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:1.1rem;";
    note.innerHTML = "<span style='font-size:2.4rem'>📷</span>Add your photo at<br><strong>assets/gift-photo.jpg</strong>";
    photo.replaceWith(note);
  });

  // Show whichever page the URL points at (supports refresh / deep link)
  showPage(pageFromHash());
});
