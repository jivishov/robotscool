/*
 * Shared UI helpers for the RobotScool Skills "mission arcade" app.
 * Pure presentation utilities - no app state lives here.
 */

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[c]));
}

export function escapeAttr(value) {
  return escapeHtml(value);
}

export function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* Progress ring (SVG). pct 0-100, colorVar e.g. "var(--teal)". */
export function ringMarkup(pct, colorVar, label) {
  const safe = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
  return `
    <div class="skl-ring" style="--ring-color:${colorVar}; --ring-pct:${safe};" role="img" aria-label="${escapeAttr(label || `${safe} percent`)}">
      <svg viewBox="0 0 76 76" aria-hidden="true">
        <circle class="skl-ring__track" cx="38" cy="38" r="32"></circle>
        <circle class="skl-ring__fill" cx="38" cy="38" r="32"></circle>
      </svg>
      <strong>${safe}%</strong>
    </div>
  `;
}

const STAR_PATH = "M12 2l2.9 6.26L21.5 9.3l-4.9 4.5 1.3 6.7L12 17.3l-5.9 3.2 1.3-6.7-4.9-4.5 6.6-1.04Z";

export function starsMarkup(difficulty, max = 5) {
  const level = Math.max(1, Math.min(max, Math.round(Number(difficulty) || 1)));
  let out = `<span class="skl-stars" role="img" aria-label="Difficulty ${level} of ${max}">`;
  for (let i = 1; i <= max; i += 1) {
    out += `<svg viewBox="0 0 24 24" class="${i <= level ? "on" : ""}" aria-hidden="true"><path fill="currentColor" d="${STAR_PATH}"/></svg>`;
  }
  return out + "</span>";
}

export const PY_LOGO = `
  <svg class="skl-pylogo" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#3776ab" d="M11.9 2c-2.3 0-4.2.6-4.2 2.6v2h4.4v.8H5.3C3.3 7.4 2 9 2 11.9c0 2.9 1.2 4.6 3.2 4.6h1.5v-2.3c0-1.6 1.4-3 3-3h4.4c1.4 0 2.5-1.1 2.5-2.5V4.6C16.6 2.8 14.4 2 11.9 2Zm-1.6 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"/>
    <path fill="#ffd43b" d="M12.1 22c2.3 0 4.2-.6 4.2-2.6v-2h-4.4v-.8h6.8c2 0 3.3-1.6 3.3-4.5 0-2.9-1.2-4.6-3.2-4.6h-1.5v2.3c0 1.6-1.4 3-3 3H9.9a2.5 2.5 0 0 0-2.5 2.5v4.1C7.4 21.2 9.6 22 12.1 22Zm1.6-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"/>
  </svg>
`;

export function modeChip(mode) {
  if (mode === "python") {
    return `<span class="skl-modechip skl-modechip--python">${PY_LOGO}Python</span>`;
  }
  if (mode === "debug") {
    return `<span class="skl-modechip skl-modechip--debug"><i data-lucide="bug" aria-hidden="true"></i>Python Debug</span>`;
  }
  if (mode === "mission") {
    return `<span class="skl-modechip skl-modechip--mission"><i data-lucide="rocket" aria-hidden="true"></i>Python Mission</span>`;
  }
  if (mode === "bridge") {
    return `<span class="skl-modechip skl-modechip--bridge"><i data-lucide="arrow-left-right" aria-hidden="true"></i>Blocks &#8646; Python</span>`;
  }
  return `<span class="skl-modechip skl-modechip--blockly"><i data-lucide="puzzle" aria-hidden="true"></i>Blockly</span>`;
}

export function xpPill(amount, id) {
  return `<span class="skl-xp-pill"${id ? ` id="${id}"` : ""}><i data-lucide="star" aria-hidden="true"></i>+${Math.round(amount)} XP</span>`;
}

export function setStatus(text) {
  const el = document.getElementById("skillsStatus");
  if (el) {
    el.textContent = text;
  }
}

/* requestAnimationFrame with a setTimeout safety net: keeps animations (and
   Stop buttons) working when the tab is hidden and rAF is throttled. */
export function scheduleFrame(callback) {
  let settled = false;
  const toId = window.setTimeout(() => {
    if (settled) return;
    settled = true;
    window.cancelAnimationFrame(rafId);
    callback(performance.now());
  }, 60);
  const rafId = window.requestAnimationFrame((t) => {
    if (settled) return;
    settled = true;
    window.clearTimeout(toId);
    callback(t);
  });
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function clampNum(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
