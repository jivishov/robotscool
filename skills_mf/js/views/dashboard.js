/* Dashboard view: skill path + Next Mission hero + progress rings + unit grid. */

import { challengeCompletionState } from "../../../js/skills/mastery.js";
import { escapeHtml, refreshIcons, ringMarkup, xpPill } from "../ui.js";
import { unitMeta, unitNumber, unitShortTitle, xpForChallenge } from "../meta.js";

export function renderDashboard(ctx, appEl) {
  const { skillMap, challenges, stats } = ctx;
  const units = skillMap.units || [];
  const recommended = stats.recommended;
  const unitProgressById = new Map(stats.unitProgress.map((item) => [item.unitId, item.progress]));

  const doneUnits = units.filter((unit) => (unitProgressById.get(unit.id) || 0) >= 90).length;
  const pathPct = units.length ? Math.round((doneUnits / units.length) * 100) : 0;
  const dots = units.map((unit) => `<i class="${(unitProgressById.get(unit.id) || 0) >= 90 ? "on" : ""}"></i>`).join("");

  const currentUnit = recommended
    ? units.find((unit) => unit.id === recommended.unitId) || units[0]
    : units[units.length - 1];
  const currentUnitChallenges = challenges.filter((challenge) => challenge.unitId === currentUnit.id);
  const currentDone = currentUnitChallenges.filter((challenge) => challengeCompletionState(stats.progress, challenge) === "complete").length;
  const missionPct = currentUnitChallenges.length ? Math.round((currentDone / currentUnitChallenges.length) * 100) : 0;
  const pips = currentUnitChallenges.map((challenge) => {
    const state = challengeCompletionState(stats.progress, challenge);
    return `<i class="pip ${state === "complete" ? "on" : state === "updated" ? "updated" : ""}"></i>`;
  }).join("");

  const totalSkills = units.reduce((sum, unit) => sum + ((unit.skills || []).length), 0);
  const masteryPct = totalSkills ? Math.round((stats.masteredSkills / totalSkills) * 100) : 0;
  const cheer = masteryPct >= 60 ? "Great job!" : masteryPct >= 20 ? "Nice progress!" : "Let's build!";

  const recommendedUpdated = recommended && challengeCompletionState(stats.progress, recommended) === "updated";
  const heroHtml = recommended ? heroMarkup(recommended, currentUnit, recommendedUpdated) : heroCompleteMarkup();
  const unitCards = units.map((unit, i) => unitCardMarkup(unit, i, ctx)).join("");

  const recent = stats.recentCompleted.length
    ? stats.recentCompleted.map((item) => `<li><span>${escapeHtml(item.challenge.title)}</span><strong>${item.bestScore}%</strong></li>`).join("")
    : "<li><span>No completed missions yet.</span><strong>Start!</strong></li>";

  const badges = stats.badges.length
    ? stats.badges.map((badge) => `<span class="skl-badge"><i data-lucide="award" aria-hidden="true"></i>${escapeHtml(badge)}</span>`).join("")
    : "<span class=\"skl-badge skl-badge--muted\"><i data-lucide=\"lock\" aria-hidden=\"true\"></i>Badges unlock as you practice</span>";

  appEl.innerHTML = `
    ${ctx.sidebarHtml()}

    <section class="skl-center" aria-label="Your missions">
      ${heroHtml}

      <div class="skl-stats skl-reveal">
        <article class="skl-stat skl-panel">
          <h3 class="skl-stat__name">Path Progress</h3>
          <div class="skl-stat__body">
            ${ringMarkup(pathPct, "var(--teal)", `Path progress ${pathPct} percent`)}
            <div class="skl-stat__copy">
              <p><strong>${doneUnits} of ${units.length}</strong> Units</p>
              <span class="skl-dotstrip" aria-hidden="true">${dots}</span>
            </div>
          </div>
        </article>

        <article class="skl-stat skl-panel">
          <h3 class="skl-stat__name">Mission Progress</h3>
          <div class="skl-stat__body">
            ${ringMarkup(missionPct, "#ec6338", `Mission progress ${missionPct} percent`)}
            <div class="skl-stat__copy">
              <p><strong>${escapeHtml(unitShortTitle(currentUnit))}</strong></p>
              <p class="skl-stat__sub">${currentDone} of ${currentUnitChallenges.length} Challenges</p>
              <span class="skl-trophyrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="won" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                ${pips}
              </span>
            </div>
          </div>
        </article>

        <article class="skl-stat skl-panel">
          <h3 class="skl-stat__name">Mastery</h3>
          <div class="skl-stat__body">
            ${ringMarkup(masteryPct, "var(--gold)", `Mastery ${masteryPct} percent`)}
            <div class="skl-stat__copy skl-stat__copy--mascot">
              <p><strong>${cheer}</strong><br>${stats.masteredSkills} of ${totalSkills} skills mastered</p>
              <img class="skl-mascot" src="../assets/logo.png" alt="" width="58" height="58">
            </div>
          </div>
        </article>
      </div>

      <div class="skl-section-head skl-reveal">
        <h2 class="skl-h2"><span class="skl-h2__spark" aria-hidden="true">&#10022;</span> Choose Your Mission</h2>
        <p>${units.length} units from simulator basics to Python automation.</p>
      </div>
      <div class="skl-unitgrid">${unitCards}</div>
    </section>

    <aside class="skl-sidecol" aria-label="Activity and badges">
      <article class="skl-sidepanel skl-panel skl-reveal">
        <h3><i data-lucide="history" aria-hidden="true"></i> Recent Completed</h3>
        <ul class="skl-activity">${recent}</ul>
      </article>
      <article class="skl-sidepanel skl-panel skl-reveal">
        <h3><i data-lucide="award" aria-hidden="true"></i> Badges</h3>
        <div class="skl-badges">${badges}</div>
      </article>
      <article class="skl-sidepanel skl-panel skl-panel--dark skl-parentcard skl-reveal">
        <h3><i data-lucide="users" aria-hidden="true"></i> Parent Zone</h3>
        <p>See local progress, export a JSON copy, or delete browser data.</p>
        <a class="skl-btn skl-btn--teal" href="#/parent">
          <i data-lucide="arrow-right" aria-hidden="true"></i>
          <span>Open Parent Zone</span>
        </a>
      </article>
    </aside>
  `;

  refreshIcons();
}

function heroMarkup(challenge, unit, updated = false) {
  const meta = unitMeta(unit);
  return `
    <article class="skl-hero skl-panel skl-reveal">
      <div class="skl-hero__thumb" aria-hidden="true">
        <span class="skl-hero__thumb-icon"><i data-lucide="${meta.icon}"></i></span>
      </div>
      <span class="skl-hero__tag${updated ? " skl-hero__tag--updated" : ""}">${updated ? "Updated Mission - Replay" : "Next Mission"}</span>
      <span class="skl-hero__spark">${xpPill(xpForChallenge(challenge))}</span>
      <div class="skl-hero__body">
        <div class="skl-hero__info">
          <div class="skl-hero__title-row">
            <span class="skl-hero__num">${unitNumber(unit) || "?"}</span>
            <h2 class="skl-hero__title">${escapeHtml(challenge.title)}</h2>
          </div>
          <p class="skl-hero__desc">${escapeHtml(challenge.prompt)}</p>
          <p class="skl-hero__learn"><strong>You'll learn:</strong> ${escapeHtml(challenge.learningGoal)}</p>
        </div>
        <div class="skl-hero__cta">
          <a class="skl-btn skl-btn--teal skl-btn--big" href="#/challenge/${encodeURIComponent(challenge.id)}">
            <i data-lucide="play" aria-hidden="true"></i>
            <span>Continue</span>
          </a>
          <span class="skl-hero__eta">
            <i data-lucide="clock-3" aria-hidden="true"></i>
            Est. time: ${Math.max(1, Number(challenge.estimatedMinutes) || 3)} min
          </span>
          <a class="skl-textlink" href="#/unit/${encodeURIComponent(unit.id)}">View unit <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </article>
  `;
}

function heroCompleteMarkup() {
  return `
    <article class="skl-hero skl-panel skl-reveal">
      <div class="skl-hero__thumb" aria-hidden="true">
        <span class="skl-hero__thumb-icon"><i data-lucide="trophy"></i></span>
      </div>
      <span class="skl-hero__tag">Path Complete</span>
      <div class="skl-hero__body">
        <div class="skl-hero__info">
          <div class="skl-hero__title-row">
            <span class="skl-hero__num">&#9733;</span>
            <h2 class="skl-hero__title">All missions complete!</h2>
          </div>
          <p class="skl-hero__desc">Amazing work. Replay any mission to push your mastery to 100%, or move on to the Python Lab.</p>
        </div>
        <div class="skl-hero__cta">
          <a class="skl-btn skl-btn--teal skl-btn--big" href="../python.html">
            <i data-lucide="braces" aria-hidden="true"></i>
            <span>Open Python Lab</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

function unitCardMarkup(unit, index, ctx) {
  const meta = unitMeta(unit);
  const progress = ctx.stats.unitProgress.find((item) => item.unitId === unit.id);
  const pct = progress ? progress.progress : 0;
  const unitChallenges = ctx.challenges.filter((challenge) => challenge.unitId === unit.id);
  const done = unitChallenges.filter((challenge) => challengeCompletionState(ctx.stats.progress, challenge) === "complete").length;
  const updatedCount = unitChallenges.filter((challenge) => challengeCompletionState(ctx.stats.progress, challenge) === "updated").length;
  const complete = pct >= 90 && updatedCount === 0;
  return `
    <a class="skl-unitcard skl-panel" style="--i:${index}; --tile-bg:${meta.tile}; --tile-fg:${meta.fg};" href="#/unit/${encodeURIComponent(unit.id)}">
      <div class="skl-unitcard__head">
        <span class="skl-unitcard__icon"><i data-lucide="${meta.icon}" aria-hidden="true"></i></span>
        <span class="skl-unitcard__title">
          <small>Unit ${unitNumber(unit)}</small>
          <strong>${escapeHtml(unitShortTitle(unit))}</strong>
        </span>
        ${complete ? `<span class="skl-unitcard__badge"><i data-lucide="circle-check" aria-hidden="true"></i>Done</span>` : updatedCount > 0 ? `<span class="skl-unitcard__badge skl-unitcard__badge--updated"><i data-lucide="rotate-ccw" aria-hidden="true"></i>Updated</span>` : ""}
      </div>
      <p class="skl-unitcard__desc">${escapeHtml(unit.description)}</p>
      <div class="skl-unitcard__foot">
        <span class="skl-unitcard__bar"><i style="--pct:${pct}%"></i></span>
        <span class="skl-unitcard__meta">${pct}% &bull; ${done}/${unitChallenges.length} missions</span>
      </div>
    </a>
  `;
}
