/* Challenge player view: mission brief + Blockly/Python editor + simulator. */

import { getChallengeById, getUnitById } from "../../../js/skills/challengeLoader.js";
import { challengeCompletionState } from "../../../js/skills/mastery.js";
import { runChallengeAttempt, buildToolboxXml, loadBlocksXml } from "../../../js/skills/challengeEngine.js";
import { getHint, canShowSolution } from "../../../js/skills/hints.js";
import { progressStore } from "../store.js";
import * as sim from "../simRunner.js?v=20260721-forge-robots2";
import { forgeRobotLabel, robotModelForAccess } from "../missionForge/robotVisualCatalog.js?v=20260722-auth1";
import { escapeHtml, refreshIcons, modeChip, starsMarkup, ringMarkup, PY_LOGO, setStatus } from "../ui.js";
import { unitNumber, unitShortTitle, xpForChallenge } from "../meta.js";

/* The mission brief docks into a slim strip so the editor top-aligns with the
   simulator; remember each mission's manual open/closed choice per session. */
const briefOpenState = new Map();

export function renderChallenge(ctx, appEl, challengeId, options = {}) {
  const { skillMap, challenges } = ctx;
  const forgeMission = options.forgeMission || null;
  const isForge = Boolean(forgeMission && options.challengeOverride);
  const requestedRobotModelId = isForge ? forgeMission.safeSimulator?.robotModelId : null;
  const activeRobotModelId = robotModelForAccess(requestedRobotModelId, Boolean(options.advancedRobotModels));
  const usingGuestRobot = isForge && activeRobotModelId !== requestedRobotModelId;
  const challenge = options.challengeOverride || getChallengeById(challenges, challengeId) || challenges[0];
  const unit = isForge ? null : getUnitById(skillMap, challenge.unitId);
  const progress = isForge ? null : progressStore.getProgress(ctx.profile.id);
  const attempt = ctx.attempt(challenge.id);
  const forgeSaved = isForge
    ? ctx.forgeProgress.get(forgeMission.missionId, forgeMission.revision)
    : null;
  const completionState = isForge
    ? (forgeSaved.completed ? "complete" : "in_progress")
    : challengeCompletionState(progress, challenge);
  attempt.completed = completionState === "complete";
  const isUpdated = !isForge && completionState === "updated";

  const isBlocks = challenge.mode === "blockly" || challenge.mode === "bridge";
  const briefOpen = briefOpenState.get(challenge.id) === true;
  const unitChallenges = isForge ? [challenge] : challenges.filter((item) => item.unitId === challenge.unitId);
  const missionIndex = isForge ? 1 : unitChallenges.findIndex((item) => item.id === challenge.id) + 1;

  /* Progress + mastery numbers for the rings card next to the brief. */
  const unitDone = isForge
    ? (attempt.completed ? 1 : 0)
    : unitChallenges.filter((item) => challengeCompletionState(progress, item) === "complete").length;
  const missionPct = isForge ? (attempt.completed ? 100 : 0) : (unitChallenges.length ? Math.round((unitDone / unitChallenges.length) * 100) : 0);
  const allUnits = skillMap.units || [];
  const totalSkills = allUnits.reduce((sum, u) => sum + ((u.skills || []).length), 0);
  const masteryPct = isForge ? 100 : (totalSkills ? Math.round((ctx.stats.masteredSkills / totalSkills) * 100) : 0);
  const cheer = isForge ? "Server-verified" : masteryPct >= 60 ? "Great job!" : masteryPct >= 20 ? "Nice progress!" : "Let's build!";
  const robotLabel = isForge ? forgeRobotLabel(activeRobotModelId) : "";
  const passportChecks = isForge && Array.isArray(forgeMission.passportSummary?.checks)
    ? forgeMission.passportSummary.checks
    : [];
  const passedPassportChecks = passportChecks.filter((item) => item.status === "passed").length;

  /* Multi-sentence prompts become the mockup's numbered step list. */
  const promptSteps = String(challenge.prompt || "").trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  const promptHtml = promptSteps.length > 1
    ? `<ol class="skl-steps">${promptSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`
    : `<p class="skl-brief__prompt">${escapeHtml(challenge.prompt)}</p>`;

  const view = {
    workspace: null,
    pythonView: null,   // CodeMirror, read-only generated python (blocks modes)
    pythonEditor: null, // CodeMirror, editable (python mode)
    pythonDirty: true,
    busy: false
  };

  appEl.innerHTML = `
    <div class="skl-board ${isForge ? "skl-board--forge" : ""}">
    ${isForge ? "" : ctx.sidebarHtml(challenge.unitId)}

    <section class="skl-center" aria-label="Current mission" data-challenge-id="${escapeHtml(challenge.id)}">
      ${isForge ? `
        <section class="skl-forgebanner skl-panel skl-reveal" aria-label="Generated mission information">
          <div class="skl-forgebanner__mark" aria-hidden="true"><i data-lucide="sparkles"></i></div>
          <div class="skl-forgebanner__body">
            <p class="skl-forge-kicker">Generated with RobotScool Mission Forge</p>
            <div class="skl-forgebanner__titleline">
              <strong>Verified mission</strong>
              <span class="skl-forgebanner__code">${escapeHtml(forgeMission.shortCode)}</span>
              <span class="skl-forgebanner__robot"><i data-lucide="bot" aria-hidden="true"></i>${escapeHtml(robotLabel)}</span>
              ${usingGuestRobot ? `<span class="skl-forgebanner__access"><i data-lucide="lock-keyhole" aria-hidden="true"></i>Sign in to unlock ${escapeHtml(forgeRobotLabel(requestedRobotModelId))}</span>` : ""}
            </div>
            <p>${escapeHtml(forgeMission.learningObjective)}</p>
          </div>
          <button class="skl-btn skl-btn--light skl-forgebanner__back" id="btnForgeBack" type="button">
            <i data-lucide="map" aria-hidden="true"></i><span>Skills catalog</span>
          </button>
        </section>
      ` : ""}
      <section class="skl-briefdock skl-panel skl-reveal ${briefOpen ? "is-open" : ""}" id="briefDock" aria-label="Mission brief">
        <button class="skl-briefdock__strip" id="briefToggle" type="button" aria-expanded="${briefOpen}" aria-controls="briefDetail" title="Show or hide the full mission brief">
          <span class="skl-brief__num skl-briefdock__num">${missionIndex || "?"}</span>
          <span class="skl-briefdock__text">
            <span class="skl-briefdock__toprow">
              <span class="skl-briefdock__kicker"><i data-lucide="clipboard-list" aria-hidden="true"></i>Mission Brief</span>
              <span class="skl-briefdock__title">${escapeHtml(challenge.title)}</span>
              <span class="skl-statechip ${attempt.completed ? "is-complete" : ""} ${isUpdated ? "is-updated" : ""}" id="missionState">
                <i data-lucide="${attempt.completed ? "circle-check" : isUpdated ? "rotate-ccw" : "circle"}" aria-hidden="true"></i>
                <span>${attempt.completed ? "Complete" : isUpdated ? "Updated - Replay" : "In progress"}</span>
              </span>
            </span>
            <span class="skl-briefdock__prompt">${escapeHtml(challenge.prompt)}</span>
          </span>
          <span class="skl-briefdock__minis">
            <span class="skl-ministat">
              ${ringMarkup(missionPct, "#ec6338", `Mission progress ${missionPct} percent`)}
              <small>Mission</small>
            </span>
            <span class="skl-ministat">
              ${ringMarkup(masteryPct, "var(--gold)", isForge ? "Mission verification complete" : `Mastery ${masteryPct} percent`)}
              <small>${isForge ? "Verified" : "Mastery"}</small>
            </span>
          </span>
          <span class="skl-xp-pill skl-xp-pill--light ${isForge ? "skl-xp-pill--verified" : ""}" id="xpPill">
            <i data-lucide="${isForge ? "shield-check" : "star"}" aria-hidden="true"></i>${isForge ? "Verified" : `+${xpForChallenge(challenge)} XP`}
          </span>
          <span class="skl-briefdock__chev" aria-hidden="true"><i data-lucide="chevron-down"></i></span>
        </button>
        <div class="skl-briefdock__detail" id="briefDetail" role="region" aria-label="Full mission brief">
          <div class="skl-briefdock__inner">
            <div class="skl-brief-row">
              <article class="skl-brief">
                <div class="skl-brief__body">
                  <div class="skl-brief__scene" aria-hidden="true">
                    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                      <polygon points="24,4 42,13 24,22 6,13" fill="#6ea3ee"/>
                      <polygon points="6,13 24,22 24,44 6,35" fill="#2e6fe0"/>
                      <polygon points="42,13 24,22 24,44 42,35" fill="#1d4fae"/>
                    </svg>
                    <i data-lucide="arrow-right" class="skl-scene-arrow" aria-hidden="true"></i>
                    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                      <rect x="4" y="8" width="40" height="36" rx="8" fill="#fdd031"/>
                      <rect x="14" y="17" width="20" height="18" rx="3" fill="none" stroke="#bd9200" stroke-width="2" stroke-dasharray="4 3"/>
                    </svg>
                  </div>
                  <div class="skl-brief__content">
                    ${promptHtml}
                    <div class="skl-brief__meta">
                      ${isForge ? `
                        <button class="skl-textlink skl-textlink--button" id="btnForgeBackBrief" type="button">
                          <i data-lucide="arrow-left" aria-hidden="true"></i>Return to the 124-mission catalog
                        </button>
                      ` : `
                        <a class="skl-textlink" href="#/unit/${encodeURIComponent(challenge.unitId)}">
                          <i data-lucide="arrow-left" aria-hidden="true"></i>
                          Unit ${unitNumber(unit)} &middot; ${escapeHtml(unitShortTitle(unit))}
                        </a>
                      `}
                      ${modeChip(challenge.mode)}
                      ${starsMarkup(challenge.difficulty)}
                      <span class="skl-hero__eta"><i data-lucide="clock-3" aria-hidden="true"></i>Est. ${Math.max(1, Number(challenge.estimatedMinutes) || 3)} min</span>
                    </div>
                    <p class="skl-brief__learn"><strong>You'll learn:</strong> ${escapeHtml(challenge.learningGoal)}</p>
                  </div>
                </div>
              </article>

              <aside class="skl-missionstats skl-panel" aria-label="${isForge ? "Forge verification and progress" : "Progress and mastery"}">
                <div class="skl-missionstat">
                  <h3>${isForge ? "Local Progress" : "Mission Progress"}</h3>
                  ${ringMarkup(missionPct, "#ec6338", `Mission progress ${missionPct} percent`)}
                  <p>${isForge ? `${forgeSaved.attempts} attempt${forgeSaved.attempts === 1 ? "" : "s"}` : `${unitDone} of ${unitChallenges.length} Challenges`}</p>
                </div>
                <div class="skl-missionstat">
                  <h3>${isForge ? "Passport" : "Mastery"}</h3>
                  ${ringMarkup(masteryPct, "var(--gold)", isForge ? "Mission verified" : `Mastery ${masteryPct} percent`)}
                  <p>${isForge ? `${passedPassportChecks}/${passportChecks.length || 10} checks passed` : cheer}</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <article class="skl-workcard skl-panel skl-reveal">
        ${tabsMarkup(challenge)}
        <div class="skl-editor-panels">
          ${isBlocks ? blocksPanelsMarkup() : pythonPanelMarkup(challenge)}
        </div>
        <div class="skl-actions">
          <button class="skl-btn skl-btn--green skl-btn--big" id="btnRun" type="button">
            <i data-lucide="play" aria-hidden="true"></i>
            <span>Run</span>
          </button>
          <button class="skl-btn skl-btn--blue skl-btn--big" id="btnCheck" type="button">
            <i data-lucide="check" aria-hidden="true"></i>
            <span>Check Answer</span>
          </button>
          <button class="skl-btn skl-btn--yellow skl-btn--big" id="btnHint" type="button">
            <i data-lucide="lightbulb" aria-hidden="true"></i>
            <span>Hint</span>
          </button>
          <button class="skl-btn skl-btn--light" id="btnReset" type="button">
            <i data-lucide="rotate-ccw" aria-hidden="true"></i>
            <span>Reset</span>
          </button>
          <div class="skl-check-banner" id="checkBanner" hidden></div>
        </div>
      </article>

      <details class="skl-solution skl-panel skl-reveal" id="solutionPanel"></details>

      <div class="skl-tipbar skl-reveal">
        <span class="skl-tipbar__tip">
          <i data-lucide="lightbulb" aria-hidden="true"></i>
          <span id="tipText"><strong>Tip:</strong> Run your program to watch the arm, then press <code>Check Answer</code> to score the mission.</span>
        </span>
        <span class="skl-tipbar__help">
          <span class="skl-tipbar__count" id="hintCount"></span>
          <button class="skl-needhelp" id="btnNeedHelp" type="button">
            Need help?&nbsp;<i data-lucide="play" aria-hidden="true"></i><strong>Walkthrough</strong>
          </button>
        </span>
      </div>
    </section>
    </div>

    <aside class="skl-simcol" aria-label="Robot simulator">
      <section class="skl-sim skl-panel skl-panel--dark skl-reveal">
        <div class="skl-sim__head">
          <h2 class="skl-sim__title">ROBOT SIMULATOR <i data-lucide="info" aria-hidden="true"></i></h2>
          <button class="skl-sim__expand" id="btnSimExpand" type="button" title="Fullscreen simulator" aria-label="Toggle fullscreen simulator">
            <i data-lucide="maximize" aria-hidden="true"></i>
          </button>
        </div>
        <p class="skl-sim__note">
          <i data-lucide="clock-3" aria-hidden="true"></i>
          ${isForge ? `${escapeHtml(robotLabel)} &bull; ` : ""}Simulator Only &bull; Real robot not required.
        </p>
        <div class="skl-sim__stage" id="simStage"></div>
        <div class="skl-feedback">
          <div class="skl-feedback__bar">SIMULATOR FEEDBACK</div>
          <div class="skl-feedback__body">
            <ul class="skl-feedback__list" id="feedbackList" aria-live="polite"></ul>
            <div class="skl-feedback__side">
              <div class="skl-controls">
                <h3>Controls</h3>
                <div class="skl-dpad" aria-label="Nudge the arm">
                  <button class="skl-dpad__btn skl-dpad__btn--up" data-dpad="up" type="button" title="Shoulder up" aria-label="Shoulder up"><i data-lucide="chevron-up" aria-hidden="true"></i></button>
                  <button class="skl-dpad__btn skl-dpad__btn--left" data-dpad="left" type="button" title="Base left" aria-label="Base left"><i data-lucide="chevron-left" aria-hidden="true"></i></button>
                  <button class="skl-dpad__btn skl-dpad__btn--home" data-dpad="home" type="button" title="Home pose" aria-label="Home pose"><i data-lucide="home" aria-hidden="true"></i></button>
                  <button class="skl-dpad__btn skl-dpad__btn--right" data-dpad="right" type="button" title="Base right" aria-label="Base right"><i data-lucide="chevron-right" aria-hidden="true"></i></button>
                  <button class="skl-dpad__btn skl-dpad__btn--down" data-dpad="down" type="button" title="Shoulder down" aria-label="Shoulder down"><i data-lucide="chevron-down" aria-hidden="true"></i></button>
                </div>
              </div>
              <div class="skl-controls">
                <div class="skl-speed">
                  <span class="skl-speed__label">Speed</span>
                  <div class="skl-speed__row">
                    <i data-lucide="turtle" aria-hidden="true"></i>
                    <input type="range" id="speedSlider" min="25" max="200" value="100" step="5" aria-label="Playback speed percent">
                    <i data-lucide="rabbit" aria-hidden="true"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div class="skl-scene-actions skl-reveal">
        <button class="skl-btn skl-btn--light" id="btnResetScene" type="button">
          <i data-lucide="rotate-ccw" aria-hidden="true"></i>
          <span>Reset Scene</span>
        </button>
        <button class="skl-btn skl-btn--light" id="btnViewTop" type="button">
          <span class="skl-2d-badge" aria-hidden="true">2D</span>
          <span>View Top</span>
        </button>
      </div>
    </aside>
  `;

  /* ---- simulator ---- */
  sim.mountStage(document.getElementById("simStage"), {
    robotModelId: isForge ? activeRobotModelId : null
  });
  sim.bindFeedback(document.getElementById("feedbackList"));
  sim.clearFeedback();
  sim.addFeedback("info", "Mission loaded", challenge.title);
  if (challenge.mode === "mission") {
    // No props exist in the scene yet; keep the pick-up fiction honest.
    sim.addFeedback("info", "Simulated mission", "Crates and parts are pretend - checkpoints verify your arm's real poses.");
  }
  sim.setSpinner("Ready to run...");

  /* ---- editors ---- */
  if (isBlocks) {
    setupBlockly();
  } else {
    setupPythonEditor();
  }
  bindTabs();
  wireBriefDock();
  renderSolutionPanel();
  wireButtons();
  wireSimControls();
  updateHintCount();
  refreshIcons();

  ctx.addCleanup(() => {
    if (view.workspace && typeof view.workspace.dispose === "function") {
      view.workspace.dispose();
    }
    view.workspace = null;
    sim.unmountStage();
  });

  /* ================================================================ */

  function tabsMarkup(item) {
    if (item.mode === "blockly" || item.mode === "bridge") {
      return `
        <div class="skl-tabs" role="tablist" aria-label="Editor mode">
          <button class="skl-tab is-active" data-tab="blockly" role="tab" aria-selected="true" type="button">
            <i data-lucide="puzzle" aria-hidden="true"></i>
            <span>Blockly</span>
          </button>
          <button class="skl-tab" data-tab="python-view" role="tab" aria-selected="false" type="button">
          ${PY_LOGO}<span>Python${item.mode === "bridge" ? " Bridge" : ""}</span>
          </button>
        </div>
      `;
    }
    // python, debug, and mission modes all grade Python source: one tab only,
    // labeled for the mode so debug missions read as "fix it" work.
    const label = item.mode === "debug" ? "Python - Fix the bug" : "Python";
    return `
      <div class="skl-tabs" role="tablist" aria-label="Editor mode">
        <button class="skl-tab is-active" data-tab="python-edit" role="tab" aria-selected="true" type="button">
          ${PY_LOGO}<span>${label}</span>
        </button>
      </div>
    `;
  }

  function blocksPanelsMarkup() {
    return `
      <div class="skl-editor-panel" data-panel="blockly">
        <div id="blocklyDiv"></div>
        <div class="skl-worktools" aria-label="Workspace tools">
          <button class="skl-worktool" id="toolZoomIn" type="button" title="Zoom in" aria-label="Zoom in"><i data-lucide="plus" aria-hidden="true"></i></button>
          <button class="skl-worktool" id="toolZoomOut" type="button" title="Zoom out" aria-label="Zoom out"><i data-lucide="minus" aria-hidden="true"></i></button>
          <button class="skl-worktool" id="toolRecenter" type="button" title="Re-center blocks" aria-label="Re-center blocks"><i data-lucide="locate-fixed" aria-hidden="true"></i></button>
          <button class="skl-worktool skl-worktool--danger" id="toolClear" type="button" title="Clear all blocks" aria-label="Clear all blocks"><i data-lucide="trash-2" aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="skl-editor-panel" data-panel="python-view" hidden>
        <div class="skl-code-head">
          <span><i data-lucide="file-code-2" aria-hidden="true"></i> Auto-generated from your blocks &mdash; read-only</span>
          <button class="skl-btn skl-btn--mini" id="btnCopyPython" type="button" title="Copy Python code">
            <i data-lucide="copy" aria-hidden="true"></i><span>Copy</span>
          </button>
        </div>
        <div class="skl-code">
          <textarea id="pythonView" spellcheck="false" aria-label="Generated Python code"></textarea>
        </div>
        <div class="skl-msgs" id="pythonWarnings" hidden></div>
      </div>
    `;
  }

  function pythonPanelMarkup(item) {
    return `
      <div class="skl-editor-panel" data-panel="python-edit">
        <div class="skl-code-head">
          <span><i data-lucide="file-code-2" aria-hidden="true"></i> Write Python for the robot arm &mdash; <code>arm.move_joint("base", 70, speed=50)</code></span>
        </div>
        <div class="skl-code">
          <textarea id="pythonEditor" spellcheck="false" aria-label="Python mission editor">${escapeHtml(item.starter && item.starter.python || "")}</textarea>
        </div>
      </div>
    `;
  }

  function setupBlockly() {
    const host = document.getElementById("blocklyDiv");
    const NS = window.RoboAdmin || {};
    if (!host || !window.Blockly || !NS.Blocks || !NS.Generator) {
      if (host) {
        host.innerHTML = "<div class=\"skl-offline\">Blockly could not load (offline?).<br>Try reloading the page.</div>";
      }
      return;
    }
    NS.Blocks.registerBlocks();
    view.workspace = window.Blockly.inject(host, {
      toolbox: buildToolboxXml(challenge.allowedApi),
      theme: NS.Blocks.createTheme(),
      renderer: "zelos",
      grid: { spacing: 20, length: 2, colour: "#d7deea", snap: true },
      zoom: { wheel: true, startScale: 0.85, maxScale: 1.4, minScale: 0.45, scaleSpeed: 1.15, controls: false },
      trashcan: false,
      sounds: false
    });
    loadBlocksXml(view.workspace, challenge.starter && challenge.starter.blocksXml || "");
    view.workspace.addChangeListener((event) => {
      if (event.isUiEvent) return;
      view.pythonDirty = true;
    });
    window.setTimeout(() => {
      if (window.Blockly && view.workspace) {
        window.Blockly.svgResize(view.workspace);
      }
    }, 80);

    document.getElementById("toolZoomIn").addEventListener("click", () => view.workspace.zoomCenter(1));
    document.getElementById("toolZoomOut").addEventListener("click", () => view.workspace.zoomCenter(-1));
    document.getElementById("toolRecenter").addEventListener("click", () => view.workspace.scrollCenter());
    document.getElementById("toolClear").addEventListener("click", () => {
      if (window.confirm("Clear all blocks from the workspace?")) {
        view.workspace.clear();
        view.pythonDirty = true;
      }
    });

    const copyBtn = document.getElementById("btnCopyPython");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const code = view.pythonView ? view.pythonView.getValue() : (document.getElementById("pythonView") || {}).value || "";
        try {
          await navigator.clipboard.writeText(code);
          const label = copyBtn.querySelector("span");
          if (label) {
            label.textContent = "Copied!";
            window.setTimeout(() => { label.textContent = "Copy"; }, 1400);
          }
        } catch { /* clipboard unavailable */ }
      });
    }
  }

  function setupPythonEditor() {
    const textarea = document.getElementById("pythonEditor");
    if (textarea && window.CodeMirror) {
      view.pythonEditor = window.CodeMirror.fromTextArea(textarea, {
        mode: "python", lineNumbers: true, indentUnit: 2, tabSize: 2
      });
    }
  }

  function currentPythonSource() {
    if (view.pythonEditor) return view.pythonEditor.getValue();
    const textarea = document.getElementById("pythonEditor");
    return textarea ? textarea.value : "";
  }

  function wireBriefDock() {
    const dock = document.getElementById("briefDock");
    const toggle = document.getElementById("briefToggle");
    if (!dock || !toggle) return;
    toggle.addEventListener("click", () => {
      const open = dock.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      briefOpenState.set(challenge.id, open);
      /* the editors keep their size but shift vertically: let Blockly and
         CodeMirror re-measure once the dock height transition settles */
      window.setTimeout(() => {
        if (view.workspace && window.Blockly) window.Blockly.svgResize(view.workspace);
        if (view.pythonEditor) view.pythonEditor.refresh();
        if (view.pythonView) view.pythonView.refresh();
      }, 320);
    });
  }

  function bindTabs() {
    const tabs = Array.from(appEl.querySelectorAll("[data-tab]"));
    const panels = Array.from(appEl.querySelectorAll("[data-panel]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((button) => {
          const active = button === tab;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-selected", String(active));
        });
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.panel !== tab.dataset.tab;
        });
        onTabRevealed(tab.dataset.tab);
      });
    });
  }

  function onTabRevealed(name) {
    if (name === "blockly" && view.workspace && window.Blockly) {
      window.requestAnimationFrame(() => window.Blockly.svgResize(view.workspace));
    } else if (name === "python-view") {
      refreshGeneratedPython();
    } else if (name === "python-edit" && view.pythonEditor) {
      window.requestAnimationFrame(() => view.pythonEditor.refresh());
    }
  }

  function emitPython() {
    const NS = window.RoboAdmin || {};
    if (!view.workspace || !NS.PythonEmitter) {
      return { code: "", warnings: [], error: "The block editor is not available." };
    }
    try {
      const result = NS.PythonEmitter.emit(view.workspace);
      return { code: result.code, warnings: result.warnings || [], error: null };
    } catch (error) {
      return { code: null, warnings: [], error: error && error.message ? error.message : String(error) };
    }
  }

  function refreshGeneratedPython() {
    const textarea = document.getElementById("pythonView");
    if (!textarea && !view.pythonView) return;
    if (!view.pythonView && window.CodeMirror && textarea) {
      view.pythonView = window.CodeMirror.fromTextArea(textarea, {
        mode: "python", lineNumbers: true, readOnly: true, indentUnit: 2, tabSize: 2
      });
    }
    if (!view.pythonDirty && view.pythonView) {
      window.requestAnimationFrame(() => view.pythonView.refresh());
      return;
    }
    const result = emitPython();
    const value = result.error ? `# ${result.error}` : result.code;
    if (view.pythonView) {
      view.pythonView.setValue(value);
      window.requestAnimationFrame(() => view.pythonView.refresh());
    } else if (textarea) {
      textarea.value = value;
      textarea.readOnly = true;
    }
    renderMsgs(document.getElementById("pythonWarnings"),
      result.error ? [] : result.warnings.map((msg) => ({ msg })),
      result.error ? [{ msg: result.error }] : []);
    if (!result.error) view.pythonDirty = false;
  }

  function renderMsgs(container, warnings, errors) {
    if (!container) return;
    const items = []
      .concat((errors || []).map((e) => `<li class="is-error">${escapeHtml(e.msg)}</li>`))
      .concat((warnings || []).map((w) => `<li>${escapeHtml(w.msg)}</li>`));
    if (!items.length) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }
    container.hidden = false;
    container.innerHTML = `<ul>${items.join("")}</ul>`;
  }

  /* ---- run / check ---- */

  async function computeAttempt() {
    return runChallengeAttempt({
      challenge,
      sourceType: challenge.mode,
      sourceText: isBlocks ? "" : currentPythonSource(),
      workspace: view.workspace,
      pythonRunner: ctx.pythonRunner,
      hintsUsed: attempt.hintsUsed
    });
  }

  function reportRunErrors(output) {
    const errors = (output.runStats && output.runStats.errors) || [];
    errors.slice(0, 4).forEach((message) => sim.addFeedback("warn", "Heads up", message));
  }

  async function onRun() {
    if (sim.isRunning()) {
      sim.requestStop();
      return;
    }
    if (view.busy) return;
    view.busy = true;
    setStatus("Running mission...");
    try {
      const output = await computeAttempt();
      if (!output.commandTrace.length) {
        sim.addFeedback("warn", "Nothing to run", isBlocks ? "Drag blocks in from the palette first." : "Add arm commands like arm.home() first.");
        return;
      }
      setRunning(true);
      sim.setSpinner("Running program...");
      const finished = await sim.playTrace(output.commandTrace);
      if (finished && output.finalState && output.finalState.angles) {
        sim.setPose(output.finalState.angles);
      }
      reportRunErrors(output);
      sim.setSpinner("Ready to run...");
      if (finished) {
        sim.addFeedback("ok", "Program finished", "Nice work! Try Check Answer.");
      } else {
        sim.addFeedback("warn", "Stopped", "The program was stopped.");
      }
    } catch (error) {
      sim.addFeedback("error", "Something went wrong", error && error.message ? error.message : String(error));
    } finally {
      setRunning(false);
      view.busy = false;
      setStatus("Skills ready");
    }
  }

  async function onCheck() {
    if (view.busy || sim.isRunning()) return;
    view.busy = true;
    setStatus("Checking answer...");
    try {
      const output = await computeAttempt();
      const result = output.result;
      if (output.finalState && output.finalState.angles) {
        sim.setPose(output.finalState.angles);
      }
      reportRunErrors(output);
      (result.testResults || []).forEach((test) => {
        sim.addFeedback(test.passed ? "ok" : "error", test.passed ? "Pass" : "Check", test.message);
      });

      const wasCompleted = isForge
        ? ctx.forgeProgress.get(forgeMission.missionId, forgeMission.revision).completed
        : Boolean(progressStore.getProgress(ctx.profile.id).completedChallenges[challenge.id]);
      if (!result.passed) {
        attempt.failedChecks += 1;
      }
      if (isForge) {
        ctx.forgeProgress.recordAttempt(forgeMission.missionId, forgeMission.revision, result, {
          hintsUsed: attempt.hintsUsed,
          durationSeconds: Math.max(1, Number(challenge.estimatedMinutes) || 1) * 60
        });
      } else {
        progressStore.recordAttempt(ctx.profile.id, challenge, result, {
          hintsUsed: attempt.hintsUsed,
          durationSeconds: Math.max(1, Number(challenge.estimatedMinutes) || 1) * 60
        });
      }

      if (result.passed) {
        attempt.completed = true;
        showBanner(true, challenge.successMessage || "Mission complete!");
        sim.addFeedback(
          "ok",
          "Mission complete!",
          isForge
            ? (wasCompleted ? "This forged mission was already completed locally." : "Completion saved separately from the permanent curriculum.")
            : (wasCompleted ? "Already conquered - mastery still grows." : `+${xpForChallenge(challenge)} XP earned`)
        );
        markComplete();
        if (!isForge && !wasCompleted) {
          ctx.awardXp(challenge);
        }
      } else {
        const failed = (result.testResults || []).find((test) => !test.passed);
        showBanner(false, failed ? failed.message : "Not yet - check the feedback and try again.");
        if (result.nextHint) {
          setTip(`<strong>Hint:</strong> ${escapeHtml(result.nextHint)}`);
        }
      }
      renderSolutionPanel();
      if (!isForge) {
        ctx.recordActivity();
        ctx.refreshChrome();
      }
      refreshIcons();
    } catch (error) {
      sim.addFeedback("error", "Check failed", error && error.message ? error.message : String(error));
    } finally {
      view.busy = false;
      setStatus(attempt.completed ? "Mission passed" : "Try again");
    }
  }

  function setRunning(isRunning) {
    const btnRun = document.getElementById("btnRun");
    if (btnRun) {
      btnRun.classList.toggle("skl-btn--green", !isRunning);
      btnRun.classList.toggle("skl-btn--coral", isRunning);
      btnRun.innerHTML = isRunning
        ? "<i data-lucide=\"square\" aria-hidden=\"true\"></i><span>Stop</span>"
        : "<i data-lucide=\"play\" aria-hidden=\"true\"></i><span>Run</span>";
      refreshIcons();
    }
    ["btnCheck", "btnHint", "btnReset"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.disabled = isRunning;
    });
    appEl.querySelectorAll("[data-dpad]").forEach((btn) => { btn.disabled = isRunning; });
  }

  function showBanner(pass, message) {
    const banner = document.getElementById("checkBanner");
    if (!banner) return;
    banner.hidden = false;
    banner.className = `skl-check-banner ${pass ? "is-pass" : "is-fail"}`;
    banner.textContent = message;
    window.clearTimeout(banner._timer);
    banner._timer = window.setTimeout(() => { banner.hidden = true; }, 6500);
  }

  function markComplete() {
    const chip = document.getElementById("missionState");
    if (chip) {
      chip.classList.add("is-complete");
      chip.innerHTML = "<i data-lucide=\"circle-check\" aria-hidden=\"true\"></i><span>Complete</span>";
    }
    const pill = document.getElementById("xpPill");
    if (pill) {
      pill.classList.remove("is-pop");
      void pill.offsetWidth;
      pill.classList.add("is-pop");
    }
  }

  function setTip(html) {
    const tip = document.getElementById("tipText");
    if (tip) tip.innerHTML = html;
    const bar = appEl.querySelector(".skl-tipbar");
    if (bar) {
      bar.classList.remove("is-hinting");
      void bar.offsetWidth;
      bar.classList.add("is-hinting");
    }
  }

  function updateHintCount() {
    const el = document.getElementById("hintCount");
    if (el) {
      el.textContent = attempt.hintsUsed
        ? `Hints used: ${attempt.hintsUsed}`
        : isForge
          ? "Hints are available; the private reference solution is never sent to this page."
          : "Solving without hints earns extra mastery.";
    }
  }

  function renderSolutionPanel() {
    const panel = document.getElementById("solutionPanel");
    if (!panel) return;
    if (isForge) {
      panel.classList.remove("is-locked");
      panel.classList.add("skl-solution--forge");
      panel.innerHTML = `
        <summary><i data-lucide="shield-check" aria-hidden="true"></i> Verification Passport summary</summary>
        <div class="skl-solution__body">
          <p><strong>Reference solution stays private.</strong> This browser received only the student mission, public grader checks, safe simulator poses, and the passport summary.</p>
          <ul class="skl-forge-checklist">
            ${passportChecks.map((item) => `<li class="${item.status === "passed" ? "is-passed" : "is-warning"}"><i data-lucide="${item.status === "passed" ? "circle-check" : "circle-alert"}" aria-hidden="true"></i><span><strong>${escapeHtml(item.label)}</strong>${escapeHtml(item.summary)}</span></li>`).join("")}
          </ul>
        </div>
      `;
      refreshIcons();
      return;
    }
    panel.classList.remove("skl-solution--forge");
    const unlocked = canShowSolution(challenge, attempt);
    panel.classList.toggle("is-locked", !unlocked);
    if (unlocked) {
      panel.innerHTML = `
        <summary><i data-lucide="lightbulb" aria-hidden="true"></i> Solution explanation</summary>
        <div class="skl-solution__body">
          <p>${escapeHtml(challenge.solutionNotes || "One solution is shown below.")}</p>
          <pre>${escapeHtml(challenge.solution && challenge.solution.python ? challenge.solution.python : "")}</pre>
        </div>
      `;
    } else {
      panel.open = false;
      panel.innerHTML = `
        <summary><i data-lucide="lock" aria-hidden="true"></i> Solution locked &mdash; complete the mission or make three checks to unlock it.</summary>
      `;
    }
    refreshIcons();
  }

  function wireButtons() {
    if (isForge) {
      document.getElementById("btnForgeBack")?.addEventListener("click", () => ctx.exitForgeMission());
      document.getElementById("btnForgeBackBrief")?.addEventListener("click", () => ctx.exitForgeMission());
    }
    document.getElementById("btnRun").addEventListener("click", () => { void onRun(); });
    document.getElementById("btnCheck").addEventListener("click", () => { void onCheck(); });
    document.getElementById("btnHint").addEventListener("click", () => {
      const hint = getHint(challenge, attempt.hintsUsed);
      attempt.hintsUsed += 1;
      attempt.lastHint = hint;
      setTip(`<strong>Hint ${attempt.hintsUsed}:</strong> ${escapeHtml(hint)}`);
      updateHintCount();
    });
    document.getElementById("btnReset").addEventListener("click", () => {
      if (isBlocks) {
        if (view.workspace) {
          loadBlocksXml(view.workspace, challenge.starter && challenge.starter.blocksXml || "");
          view.pythonDirty = true;
        }
      } else if (view.pythonEditor) {
        view.pythonEditor.setValue(challenge.starter && challenge.starter.python || "");
      } else {
        const textarea = document.getElementById("pythonEditor");
        if (textarea) textarea.value = challenge.starter && challenge.starter.python || "";
      }
      sim.addFeedback("info", "Mission reset", "Starter program restored.");
    });

    const solution = document.getElementById("solutionPanel");
    solution.addEventListener("click", (event) => {
      if (solution.classList.contains("is-locked")) {
        event.preventDefault();
      }
    });

    const needHelp = document.getElementById("btnNeedHelp");
    if (needHelp) {
      needHelp.addEventListener("click", () => {
        if (isForge) {
          const hint = getHint(challenge, attempt.hintsUsed);
          attempt.hintsUsed += 1;
          attempt.lastHint = hint;
          setTip(`<strong>Evidence-based hint ${attempt.hintsUsed}:</strong> ${escapeHtml(hint)}`);
          updateHintCount();
          return;
        }
        if (solution.classList.contains("is-locked")) {
          setTip("<strong>Walkthrough locked:</strong> finish the mission or try <code>Check Answer</code> three times to unlock it. A Hint can get you moving!");
          return;
        }
        solution.open = true;
        solution.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const expand = document.getElementById("btnSimExpand");
    if (expand) {
      expand.addEventListener("click", () => {
        const panel = appEl.querySelector(".skl-sim");
        if (!panel) return;
        if (document.fullscreenElement) {
          void document.exitFullscreen();
        } else if (panel.requestFullscreen) {
          void panel.requestFullscreen();
        }
      });
    }
  }

  function wireSimControls() {
    appEl.querySelectorAll("[data-dpad]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.dpad;
        if (dir === "left") sim.nudge(0, 6);
        else if (dir === "right") sim.nudge(0, -6);
        else if (dir === "up") sim.nudge(1, -6);
        else if (dir === "down") sim.nudge(1, 6);
        else if (dir === "home" && !sim.isRunning()) void sim.tweenHome(900);
      });
    });

    const slider = document.getElementById("speedSlider");
    if (slider) {
      slider.addEventListener("input", () => sim.setSpeed(Number(slider.value) / 100));
    }

    document.getElementById("btnResetScene").addEventListener("click", () => {
      void sim.resetScene().then(() => {
        const topBtn = document.getElementById("btnViewTop");
        if (topBtn) topBtn.classList.remove("is-toggled");
        sim.clearFeedback();
        sim.addFeedback("info", "Scene reset", "Arm back at home pose.");
        sim.setSpinner("Ready to run...");
      });
    });

    document.getElementById("btnViewTop").addEventListener("click", () => {
      const result = sim.toggleTopView();
      const topBtn = document.getElementById("btnViewTop");
      if (result === null) {
        setTip("Top view needs the 3D simulator - it isn't available right now.");
        return;
      }
      topBtn.classList.toggle("is-toggled", result);
    });
  }
}
