/**
 * Small interaction layer (spec 7b): pointer reactions on desktop, the chat
 * typing dot, hang-tag swing on tap and the "Læs hele svaret" toggle.
 * Everything here is skipped under prefers-reduced-motion except the toggle.
 * Runs on every page load, including View Transition navigations.
 */
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let cleanups: Array<() => void> = [];
const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Document, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
  el.addEventListener(type, fn as EventListener);
  cleanups.push(() => el.removeEventListener(type, fn as EventListener));
};

/** Screenshots tilt up to 2° under the pointer. */
function tilt() {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    on(el, 'pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--tilt-y', `${(x * 4).toFixed(2)}deg`);
      el.style.setProperty('--tilt-x', `${(-y * 4).toFixed(2)}deg`);
    });
    on(el, 'pointerleave', () => {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    });
  });
}

/**
 * Membership cards (P1) tilt in 3D, up to 8°, towards the pointer, with a soft
 * light following it. On touch, the card leans under the finger while pressed.
 */
function tierTilt() {
  document.querySelectorAll<HTMLElement>('[data-tier]').forEach((el) => {
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      el.style.setProperty('--tilt-y', `${((x - 0.5) * 16).toFixed(2)}deg`);
      el.style.setProperty('--tilt-x', `${((0.5 - y) * 16).toFixed(2)}deg`);
      el.style.setProperty('--sx', `${(x * 100).toFixed(0)}%`);
      el.style.setProperty('--sy', `${(y * 100).toFixed(0)}%`);
    };
    const reset = () => {
      el.classList.remove('is-touched');
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    };
    on(el, 'pointermove', (e) => { if (e.pointerType === 'mouse' || el.classList.contains('is-touched')) set(e); });
    on(el, 'pointerdown', (e) => { el.classList.add('is-touched'); set(e); });
    on(el, 'pointerup', reset);
    on(el, 'pointercancel', reset);
    on(el, 'pointerleave', reset);
  });
}

/** Hang tags lean towards the pointer (up to 4°, nearer tags lean more). */
function lean() {
  document.querySelectorAll<HTMLElement>('.tags__track').forEach((track) => {
    const cards = [...track.querySelectorAll<HTMLElement>('.tag__card')];
    on(track, 'pointermove', (e) => {
      for (const card of cards) {
        const r = card.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const pull = Math.max(-1, Math.min(1, dx / 260)) * Math.max(0, 1 - Math.abs(dx) / 700);
        card.style.setProperty('--lean', `${(-pull * 4).toFixed(2)}deg`);
      }
    });
    on(track, 'pointerleave', () => cards.forEach((c) => c.style.setProperty('--lean', '0deg')));
  });
}

/** A small swing when a tag is tapped. */
function swing() {
  document.querySelectorAll<HTMLElement>('.tag__card').forEach((card) => {
    on(card, 'pointerdown', () => {
      card.classList.remove('is-swung');
      void card.offsetWidth;
      card.classList.add('is-swung');
    });
    on(card, 'animationend', (e) => {
      if ((e as AnimationEvent).animationName === 'tag-swing') card.classList.remove('is-swung');
    });
  });
}

/** Chat examples: a typing dot before each answer, once, when it comes into view. */
function typing() {
  const chats = [...document.querySelectorAll<HTMLElement>('[data-chat]')];
  if (!chats.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      io.unobserve(el);
      el.dataset.state = 'typing';
      window.setTimeout(() => (el.dataset.state = 'answered'), 900);
    }
  }, { threshold: 0.5 });
  for (const el of chats) {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) continue; // already on screen: leave answered
    el.dataset.state = 'waiting';
    io.observe(el);
  }
  cleanups.push(() => io.disconnect());
}

/** M1 / H1: type each line out, hold, erase back to any common prefix, move on. */
function typingLoop() {
  const commonPrefix = (a: string, b: string) => {
    let k = 0;
    while (k < a.length && k < b.length && a[k] === b[k]) k++;
    return k;
  };
  document.querySelectorAll<HTMLElement>('[data-typing]').forEach((el) => {
    const lines: string[] = JSON.parse(el.dataset.typing ?? '[]');
    const out = el.querySelector<HTMLElement>('[data-typing-text]');
    const rest = el.querySelector<HTMLElement>('[data-typing-rest]');
    if (!out || lines.length < 2) return;
    // H1: the painting behind the line crossfades to the next one when a new line starts
    const slides = [...(el.closest('[data-section]')?.querySelectorAll<HTMLElement>('[data-hero-slide]') ?? [])];
    const show = (i: number) => slides.forEach((s, k) => s.classList.toggle('is-active', k === i % slides.length));
    let line = 0, pos = lines[0].length, dir = -1, timer = 0;
    const step = () => {
      const text = lines[line];
      const next = (line + 1) % lines.length;
      const stopAt = commonPrefix(text, lines[next]);
      pos += dir;
      out.textContent = text.slice(0, Math.max(0, pos));
      // H1 keeps the untyped rest in place (invisible), so the line is laid out once and never jumps
      if (rest) rest.textContent = text.slice(Math.max(0, pos));
      let wait = dir > 0 ? 55 : 22;
      if (dir > 0 && pos >= text.length) { dir = -1; wait = 2400; }
      else if (dir < 0 && pos <= stopAt) { line = next; dir = 1; wait = 400; if (rest) rest.textContent = lines[next].slice(pos); if (slides.length) show(line); }
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, 2400);
    cleanups.push(() => window.clearTimeout(timer));
  });
}

/** "Læs hele svaret": opens a clamped answer and hands focus to it. */
function readMore() {
  document.querySelectorAll<HTMLButtonElement>('[data-more]').forEach((btn) => {
    on(btn, 'click', () => {
      const text = document.getElementById(btn.getAttribute('aria-controls') ?? '');
      text?.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.hidden = true;
      text?.setAttribute('tabindex', '-1');
      text?.focus({ preventScroll: true });
    });
  });
}

/** Hang-tag / family pill detail: clicking a button updates the hero quote card or reveals its pill underneath.
 *  For [data-family], also auto-cycles through the profiles and types out each quote (unless prefers-reduced-motion). */
function tagDetails() {
  document.querySelectorAll<HTMLElement>('.tags-string, [data-family]').forEach((section) => {
    const quoteCard = section.closest('[data-section]')?.querySelector<HTMLElement>('[data-quote-card]');
    const quoteLabel = quoteCard?.querySelector<HTMLElement>('[data-quote-label]');
    const quoteText = quoteCard?.querySelector<HTMLElement>('[data-quote-text]');
    const quoteRest = quoteCard?.querySelector<HTMLElement>('[data-quote-rest]');
    const panel = section.querySelector<HTMLElement>('[data-tag-panel]');
    const text = section.querySelector<HTMLElement>('[data-tag-text]');
    const buttons = [...section.querySelectorAll<HTMLButtonElement>('[data-tag-detail]')];
    if (!buttons.length) return;

    const isFamily = section.hasAttribute('data-family');
    let timer = 0;
    let idx = Math.max(0, buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));

    const setActive = (i: number) => {
      idx = i;
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
      if (quoteLabel) quoteLabel.textContent = `${buttons[i]?.dataset.tagLabel ?? ''} ${quoteLabel.dataset.says ?? 'siger …'}`;
    };

    const showInstant = (i: number) => {
      setActive(i);
      const full = buttons[i]?.dataset.tagDetail ?? '';
      if (quoteText) quoteText.textContent = full;
      if (quoteRest) quoteRest.textContent = '';
    };

    const startCycle = (fromEmpty: boolean, holdMs: number) => {
      if (!isFamily || !quoteText || reduce()) return;
      window.clearTimeout(timer);
      const full = () => buttons[idx]?.dataset.tagDetail ?? '';
      let pos = fromEmpty ? 0 : full().length;
      let dir = fromEmpty ? 1 : -1;
      if (fromEmpty) {
        quoteText.textContent = '';
        if (quoteRest) quoteRest.textContent = full();
      }
      const step = () => {
        const target = full();
        pos += dir;
        quoteText.textContent = target.slice(0, Math.max(0, pos));
        if (quoteRest) quoteRest.textContent = target.slice(Math.max(0, pos));
        let wait = dir > 0 ? 42 : 18;
        if (dir > 0 && pos >= target.length) {
          dir = -1;
          wait = holdMs;
        } else if (dir < 0 && pos <= 0) {
          setActive((idx + 1) % buttons.length);
          dir = 1;
          pos = 0;
          if (quoteRest) quoteRest.textContent = full();
          wait = 320;
        }
        timer = window.setTimeout(step, wait);
      };
      timer = window.setTimeout(step, fromEmpty ? 120 : holdMs);
    };

    if (isFamily && quoteCard && quoteText && !reduce()) {
      startCycle(false, 2600);
      cleanups.push(() => window.clearTimeout(timer));
    }

    buttons.forEach((btn, i) => {
      on(btn, 'click', () => {
        if (quoteCard && quoteLabel && quoteText) {
          if (isFamily && !reduce()) {
            setActive(i);
            startCycle(true, 4000);
          } else {
            showInstant(i);
          }
          return;
        }
        if (!panel || !text) return;
        const active = btn.getAttribute('aria-pressed') === 'true';
        buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        if (active) {
          panel.hidden = true;
          text.textContent = '';
          return;
        }
        btn.setAttribute('aria-pressed', 'true');
        text.textContent = btn.dataset.tagDetail ?? '';
        panel.hidden = false;
      });
    });
  });
}

function init() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  readMore();
  tagDetails();
  if (reduce()) return;
  swing();
  tierTilt();
  typing();
  typingLoop();
  if (finePointer()) {
    tilt();
    lean();
  }
}

document.addEventListener('astro:page-load', init);
