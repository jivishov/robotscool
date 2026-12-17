/* Unit view: mission list + skill mastery for one unit. */

import { getUnitById } from "../../../js/skills/challengeLoader.js";
import { challengeCompletionState, computeUnitProgress } from "../../../js/skills/mastery.js";
import { escapeHtml, refreshIcons, ringMarkup, modeChip, starsMarkup, xpPill } from "../ui.js";
import { unitMeta, unitNumber, unitShortTitle, xpForChallenge } from "../meta.js";

export function renderUnit(ctx, appEl, unitId) {
  const { skillMap, challenges, stats } = ctx;
  const unit = getUnitById(skillMap, unitId) || skillMap.units[0];
  const meta = unitMeta(unit);
  const progress = stats.progress;

  const challengeIds = new Set((unit.skills || []).flatMap((skill) => skill.challengeIds || []));
  const unitChallenges = challenges.filter((challenge) => challenge.unitId === unit.id || challengeIds.has(challenge.id));
  const doneCount = unitChallenges.filter((challenge) => challengeCompletionState(progress, challenge) === "complete").length;
  const unitPct = computeUnitProgress(unit, progress.skillMastery);

  const rows = unitChallenges.map((challenge, i) => {
    const state = challengeCompletionState(progress, challenge);
    const completed = state === "complete";
    const updated = state === "updated";
    return `
      <article class="skl-mission skl-panel ${completed ? "is-complete" : ""} ${updated ? "is-updated" : ""}" style="--i:${i}">
        <span class="skl-mission__num">${completed ? "&#10003;" : updated ? "&#8635;" : i + 1}</span>
        <div class="skl-mission__info">
          <div class="skl-mission__title-row">
            <h3>${escapeHtml(challenge.title)}</h3>
            ${modeChip(challenge.mode)}
            ${updated ? `<span class="skl-updated-chip" title="This mission's grading was updated. Replay it to keep it complete.">Updated</span>` : ""}
            ${starsMarkup(challenge.difficulty)}
          </div>
          <p class="skl-mission__prompt">${escapeHtml(challenge.prompt)}</p>
        </div>
        <div class="skl-mission__meta">
          <span class="skl-mission__eta"><i data-lucide="clock-3" aria-hidden="true"></i>${Math.max(1, Number(challenge.estimatedMinutes) || 3)} min</span>
          ${xpPill(xpForChallenge(challenge))}
          <a class="skl-btn ${completed ? "skl-btn--light" : "skl-btn--teal"}" href="#/challenge/${encodeURIComponent(challenge.id)}">
            <i data-lucide="${completed || updated ? "rotate-ccw" : "play"}" aria-hidden="true"></i>
            <span>${completed || updated ? "Replay" : "Start"}</span>
          </a>
        </div>
      </article>
    `;
  }).join("");

  const skillRows = (unit.skills || []).map((skill) => {
    const mastery = Math.max(0, Math.min(100, Number(progress.skillMastery[skill.id]) || 0));
    return `
      <div class="skl-master">
        <span title="${escapeHtml(skill.description || "")}">${escapeHtml(skill.title)}</span>
        <strong>${mastery}%</strong>
        <span class="skl-master__bar"><i style="--pct:${mastery}%"></i></span>
      </div>
    `;
  }).join("");

  appEl.innerHTML = `
    ${ctx.sidebarHtml(unit.id)}

    <section class="skl-center" aria-label="Unit missions">
      <article class="skl-unithero skl-panel skl-reveal" style="--tile-bg:${meta.tile}; --tile-fg:${meta.fg};">
        <div class="skl-unithero__body">
          <span class="skl-unithero__icon"><i data-lucide="${meta.icon}" aria-hidden="true"></i></span>
          <div class="skl-unithero__info">
            <p class="skl-unithero__kicker">Unit ${unitNumber(unit)} &bull; ${doneCount} of ${unitChallenges.length} missions complete</p>
            <h2 class="skl-unithero__title">${escapeHtml(unitShortTitle(unit))}</h2>
            <p class="skl-unithero__desc">${escapeHtml(unit.description)}</p>
          </div>
          <div class="skl-unithero__ring">${ringMarkup(unitPct, meta.fg, `Unit progress ${unitPct} percent`)}</div>
        </div>
      </article>

      <div class="skl-unit-columns">
        <div class="skl-missionlist" aria-label="Unit missions">
          ${rows || "<p class=\"skl-offline\">No missions in this unit yet.</p>"}
        </div>
        <div class="skl-sidecol">
          <article class="skl-sidepanel skl-panel skl-reveal">
            <h3><i data-lucide="gauge" aria-hidden="true"></i> Skill Mastery</h3>
            <div class="skl-masterlist">${skillRows || "<p>No skills listed.</p>"}</div>
          </article>
          <article class="skl-sidepanel skl-panel skl-reveal">
            <h3><i data-lucide="lightbulb" aria-hidden="true"></i> How mastery works</h3>
            <p style="margin:0; color:var(--muted); font-size:0.82rem; font-weight:600;">
              Passing a mission raises mastery for its skills. Solving without hints, on the first try,
              or with a high score earns extra mastery. A skill counts as mastered at 90%.
            </p>
          </article>
        </div>
      </div>
    </section>
  `;

  refreshIcons();
}
