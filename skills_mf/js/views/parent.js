/* Parent Zone view: local progress summary + data controls + optional account. */

import { progressStore } from "../store.js";
import { escapeHtml, refreshIcons } from "../ui.js";

export function renderParent(ctx, appEl) {
  const { stats } = ctx;
  const profile = stats.profile;
  const account = ctx.account && ctx.account.configured() ? ctx.account.state() : null;
  const signedIn = Boolean(account && account.signedIn);

  const summary = [
    { icon: "user-round", label: "Profile", value: profile ? profile.nickname : "No profile", tile: "#e6f6f8", fg: "#0a7180" },
    { icon: "list-checks", label: "Attempted", value: String(stats.attemptedCount), tile: "#e8f0fb", fg: "#2e6fe0" },
    { icon: "circle-check", label: "Completed", value: String(stats.completedCount), tile: "#e8f5ee", fg: "#1f9d55" },
    { icon: "award", label: "Skills mastered", value: String(stats.masteredSkills), tile: "#fff3d6", fg: "#b07908" },
    { icon: "clock-3", label: "Practice", value: `${stats.totalPracticeMinutes} min`, tile: "#fdf3e2", fg: "#d97706" },
    { icon: "map-pin", label: "Suggested next", value: stats.recommended ? stats.recommended.title : "Path complete", tile: "#ffece7", fg: "#d0361c" }
  ].map((item) => `
    <article class="skl-parentstat skl-panel" style="--tile-bg:${item.tile}; --tile-fg:${item.fg};">
      <span class="skl-parentstat__icon"><i data-lucide="${item.icon}" aria-hidden="true"></i></span>
      <span class="skl-parentstat__copy">
        <span>${escapeHtml(item.label)}</span>
        <strong title="${escapeHtml(item.value)}">${escapeHtml(item.value)}</strong>
      </span>
    </article>
  `).join("");

  const units = stats.unitProgress.map((unit) => `
    <div class="skl-master">
      <span>${escapeHtml(unit.title)}</span>
      <strong>${unit.progress}%</strong>
      <span class="skl-master__bar"><i style="--pct:${unit.progress}%"></i></span>
    </div>
  `).join("");

  const recentRows = stats.recentCompleted.length
    ? stats.recentCompleted.map((item) => `<li><span>${escapeHtml(item.challenge.title)}</span><strong>${escapeHtml(String(item.bestScore))}%</strong></li>`).join("")
    : "<li><span>No completed missions yet.</span><strong>&mdash;</strong></li>";

  const heroLine = signedIn
    ? "Progress is backed up to your parent account. Children stay nickname-only &mdash; no camera, no real robot."
    : "RobotScool Skills stores progress in this browser. Use nicknames only &mdash; no child accounts, optional parent sign-in for online backup.";

  appEl.innerHTML = `
    <section class="skl-center" aria-label="Parent zone">
      <article class="skl-parenthero skl-panel skl-panel--dark skl-reveal">
        <div>
          <h2>Parent Zone</h2>
          <p>${heroLine}</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a class="skl-btn skl-btn--ghost" href="../parents.html">
            <i data-lucide="book-open" aria-hidden="true"></i>
            <span>Parent Info</span>
          </a>
          <a class="skl-btn skl-btn--teal" href="#/dashboard">
            <i data-lucide="arrow-left" aria-hidden="true"></i>
            <span>Back to Skills</span>
          </a>
        </div>
      </article>

      <div class="skl-parent-grid skl-reveal">${summary}</div>

      <div class="skl-parent-columns skl-reveal">
        <article class="skl-sidepanel skl-panel">
          <h3><i data-lucide="chart-no-axes-column" aria-hidden="true"></i> Unit Progress</h3>
          <div class="skl-masterlist">${units}</div>
        </article>
        <article class="skl-sidepanel skl-panel">
          <h3><i data-lucide="history" aria-hidden="true"></i> Recent Activity</h3>
          <ul class="skl-activity">${recentRows}</ul>
        </article>
      </div>

      ${accountPanelHtml(account)}

      ${childProfilesHtml(signedIn)}

      <article class="skl-sidepanel skl-panel skl-parent-actions skl-reveal" aria-label="Progress data actions">
        <h3><i data-lucide="database" aria-hidden="true"></i> Local Progress Data</h3>
        <p>Export a local JSON copy or delete all Skills progress stored in this browser.${signedIn ? " Deleting here clears this device only — your online copy re-imports on next sign-in." : ""}</p>
        <div class="skl-actionrow">
          <button class="skl-btn skl-btn--blue" type="button" id="btnExportProgress">
            <i data-lucide="download" aria-hidden="true"></i>
            <span>Export JSON</span>
          </button>
          <button class="skl-btn skl-btn--danger" type="button" id="btnDeleteProgress">
            <i data-lucide="trash-2" aria-hidden="true"></i>
            <span>Delete Local Progress</span>
          </button>
        </div>
      </article>
    </section>
  `;

  wireDataActions(ctx);
  wireAccountActions(ctx);
  wireChildProfiles(ctx);
  refreshIcons();
}

/* ------------------------------------------------------------------ */
/* Optional online-account panel                                        */
/* ------------------------------------------------------------------ */

function accountPanelHtml(account) {
  if (!account) return ""; // accounts not configured for this build

  if (!account.signedIn) {
    return `
      <article class="skl-sidepanel skl-panel skl-reveal" aria-label="Online backup">
        <h3><i data-lucide="cloud" aria-hidden="true"></i> Online Backup <span class="skl-tag">Optional</span></h3>
        <p>Save progress to a parent account and sync across devices. Sign-in is parent-only (Google) &mdash; children never get accounts, and only your email is stored.</p>
        <div class="skl-actionrow">
          <button class="skl-btn skl-btn--blue" type="button" id="btnAcctSignIn">
            <i data-lucide="log-in" aria-hidden="true"></i>
            <span>Sign in with Google</span>
          </button>
        </div>
      </article>`;
  }

  const statusText = account.pending ? "Syncing…" : (SYNC_LABEL[account.status] || "Backed up");
  const lastSync = account.lastSyncAt ? `Last synced ${formatWhen(account.lastSyncAt)}` : "Not synced yet";
  return `
    <article class="skl-sidepanel skl-panel skl-reveal" aria-label="Online backup">
      <h3><i data-lucide="cloud" aria-hidden="true"></i> Online Backup <span class="skl-tag skl-tag--on">On</span></h3>
      <p class="skl-account-line"><i data-lucide="user-round-check" aria-hidden="true"></i> Signed in as <strong>${escapeHtml(account.email || "parent")}</strong></p>
      <p class="skl-account-sub">${escapeHtml(statusText)} &middot; ${escapeHtml(lastSync)}</p>
      <div class="skl-actionrow">
        <button class="skl-btn skl-btn--blue" type="button" id="btnSyncNow">
          <i data-lucide="refresh-cw" aria-hidden="true"></i>
          <span>Sync now</span>
        </button>
        <button class="skl-btn skl-btn--ghost" type="button" id="btnAcctSignOut">
          <i data-lucide="log-out" aria-hidden="true"></i>
          <span>Sign out</span>
        </button>
      </div>
      <details class="skl-danger">
        <summary>Delete online account</summary>
        <p>Permanently deletes your parent account and every synced child profile from the cloud. Progress stays on this device and you can keep playing as a guest.</p>
        <button class="skl-btn skl-btn--danger" type="button" id="btnDeleteAccount">
          <i data-lucide="trash-2" aria-hidden="true"></i>
          <span>Delete Online Account &amp; Data</span>
        </button>
      </details>
    </article>`;
}

const SYNC_LABEL = {
  pending: "Saving…",
  syncing: "Syncing…",
  synced: "Backed up",
  offline: "Offline — will retry",
  error: "Sync error"
};

function formatWhen(iso) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "recently";
  const diff = Date.now() - t;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.round(diff / 60000)} min ago`;
  if (diff < 86400000) return `${Math.round(diff / 3600000)} h ago`;
  return new Date(t).toLocaleDateString();
}

/* ------------------------------------------------------------------ */
/* Per-child profile management (the cloud-tombstone trigger)           */
/* ------------------------------------------------------------------ */

function childProfilesHtml(signedIn) {
  const profiles = progressStore.read().profiles || [];
  if (!profiles.length) return "";
  const rows = profiles.map((p) => `
    <li class="skl-childrow">
      <span class="skl-avatar" aria-hidden="true">${escapeHtml((p.nickname || "?").charAt(0).toUpperCase())}</span>
      <span class="skl-childrow__name">${escapeHtml(p.nickname)}</span>
      <small>${escapeHtml(p.ageBand || "")}</small>
      <button class="skl-linkbtn skl-linkbtn--danger" type="button" data-del-profile="${escapeHtml(p.id)}">
        <i data-lucide="trash-2" aria-hidden="true"></i><span>Delete</span>
      </button>
    </li>
  `).join("");
  return `
    <article class="skl-sidepanel skl-panel skl-reveal" aria-label="Child profiles">
      <h3><i data-lucide="users" aria-hidden="true"></i> Child Profiles</h3>
      <p>Each child keeps a nickname-only profile. Deleting one removes its progress ${signedIn ? "from this device and your online account" : "from this browser"}.</p>
      <ul class="skl-childlist">${rows}</ul>
    </article>`;
}

/* ------------------------------------------------------------------ */
/* Wiring                                                               */
/* ------------------------------------------------------------------ */

function wireDataActions(ctx) {
  document.getElementById("btnExportProgress").addEventListener("click", () => {
    const blob = new Blob([progressStore.exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "robotscool-skills-progress.json";
    link.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnDeleteProgress").addEventListener("click", () => {
    if (window.confirm("Delete all local RobotScool Skills progress in this browser?")) {
      progressStore.clearAllProgress();
      ctx.onProfileChanged();
    }
  });
}

function wireAccountActions(ctx) {
  const signIn = document.getElementById("btnAcctSignIn");
  if (signIn) signIn.addEventListener("click", () => ctx.account.signIn());

  const signOut = document.getElementById("btnAcctSignOut");
  if (signOut) signOut.addEventListener("click", () => ctx.account.signOut());

  const syncNow = document.getElementById("btnSyncNow");
  if (syncNow) {
    syncNow.addEventListener("click", async () => {
      syncNow.disabled = true;
      try { await ctx.account.syncNow(); } finally { syncNow.disabled = false; }
    });
  }

  const del = document.getElementById("btnDeleteAccount");
  if (del) {
    del.addEventListener("click", async () => {
      const typed = window.prompt("This permanently deletes your online parent account and all synced child data. Local progress stays on this device.\n\nType DELETE to confirm:");
      if (typed !== "DELETE") return;
      del.disabled = true;
      try {
        await ctx.account.deleteAccount();
        // The signed-out re-render has already replaced this panel; confirm
        // the irreversible step explicitly so the parent isn't left guessing.
        window.alert("Your online account and synced data were deleted. Progress on this device is untouched.");
      } catch (error) {
        window.alert("Could not delete the account. Please try again.\n\n" + (error && error.message ? error.message : ""));
        del.disabled = false;
      }
    });
  }
}

function wireChildProfiles(ctx) {
  document.querySelectorAll("[data-del-profile]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.delProfile;
      const target = (progressStore.read().profiles || []).find((p) => p.id === id);
      const name = target ? target.nickname : "this profile";
      const online = ctx.account && ctx.account.configured() && ctx.account.state().signedIn;
      const msg = online
        ? `Delete ${name}'s profile and progress? This removes it from this device and your online account.`
        : `Delete ${name}'s profile and progress from this browser?`;
      if (!window.confirm(msg)) return;
      progressStore.deleteProfile(id); // wrapped by syncEngine when signed in -> cloud tombstone
      ctx.onProfileChanged();
    });
  });
}
