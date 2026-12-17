/* Profile creation / picker view. */

import { progressStore } from "../store.js";
import { escapeHtml, refreshIcons } from "../ui.js";

export function renderProfile(ctx, appEl) {
  const existing = progressStore.read().profiles || [];
  const picks = existing.map((profile) => `
    <button class="skl-profilepick" type="button" data-profile="${escapeHtml(profile.id)}">
      <span class="skl-avatar" aria-hidden="true">${escapeHtml((profile.nickname || "?").charAt(0).toUpperCase())}</span>
      <span>${escapeHtml(profile.nickname)}</span>
      <small>${escapeHtml(profile.ageBand || "")}</small>
    </button>
  `).join("");

  appEl.innerHTML = `
    <section class="skl-profile skl-panel skl-reveal">
      <div class="skl-profile__copy">
        <h2>RobotScool <em>Skills</em></h2>
        <p>Learn robotics programming through short simulator missions. Start with Blockly, see the Python, and build mastery step by step.</p>
        <ul class="skl-profile__list">
          <li><i data-lucide="target" aria-hidden="true"></i> Solve robot missions and earn XP.</li>
          <li><i data-lucide="play" aria-hidden="true"></i> Run your code and watch the arm move.</li>
          <li><i data-lucide="puzzle" aria-hidden="true"></i> Level up from blocks to Python.</li>
          <li><i data-lucide="shield-check" aria-hidden="true"></i> Simulator only &mdash; no robot required.</li>
        </ul>
      </div>
      <form class="skl-profile__form" id="profileForm">
        <h3>Create a Local Profile</h3>
        <p>Use a nickname only. Progress stays in this browser.</p>
        <label class="skl-field">
          <span>Nickname</span>
          <input id="profileNickname" name="nickname" type="text" maxlength="32" autocomplete="off" required placeholder="Demo Student">
        </label>
        <label class="skl-field">
          <span>Age band</span>
          <select id="profileAgeBand" name="ageBand" required>
            <option value="9-11">9-11</option>
            <option value="12-15">12-15</option>
            <option value="Parent/Teacher Demo">Parent/Teacher Demo</option>
          </select>
        </label>
        <button class="skl-btn skl-btn--teal skl-btn--big" type="submit">
          <i data-lucide="rocket" aria-hidden="true"></i>
          <span>Start Skills</span>
        </button>
        ${picks ? `
          <div class="skl-profile__existing">
            <p>Or continue as:</p>
            ${picks}
          </div>
        ` : ""}
        ${accountCardHtml(ctx)}
      </form>
    </section>
  `;

  document.getElementById("profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    progressStore.createProfile({
      nickname: form.get("nickname"),
      ageBand: form.get("ageBand")
    });
    ctx.onProfileChanged();
  });

  appEl.querySelectorAll("[data-profile]").forEach((button) => {
    button.addEventListener("click", () => {
      progressStore.setActiveProfile(button.dataset.profile);
      ctx.onProfileChanged();
    });
  });

  const signInBtn = document.getElementById("gateSignIn");
  if (signInBtn) signInBtn.addEventListener("click", () => ctx.account.signIn());
  const signOutBtn = document.getElementById("gateSignOut");
  if (signOutBtn) signOutBtn.addEventListener("click", () => ctx.account.signOut());

  refreshIcons();
}

/* A quiet, secondary parent-account affordance below the kid-facing form. It
   never competes with "Start Skills": guests still get straight into local
   play, and this is an optional "save online" upgrade. */
function accountCardHtml(ctx) {
  if (!ctx || !ctx.account || !ctx.account.configured()) return "";
  const { signedIn, email, pending } = ctx.account.state();

  if (signedIn) {
    const note = pending
      ? `<span class="skl-gateacct__status"><i data-lucide="loader" aria-hidden="true"></i> Loading synced profiles…</span>`
      : `<span class="skl-gateacct__status">Synced profiles appear above. New profiles you create here are added to this account.</span>`;
    return `
      <div class="skl-gateacct" role="group" aria-label="Parent account">
        <p class="skl-gateacct__signed"><i data-lucide="cloud" aria-hidden="true"></i> Signed in as <strong>${escapeHtml(email || "parent")}</strong></p>
        ${note}
        <button class="skl-linkbtn" id="gateSignOut" type="button">Not you? Sign out</button>
      </div>`;
  }

  return `
    <div class="skl-gateacct" role="group" aria-label="Parent account">
      <p class="skl-gateacct__lead"><i data-lucide="cloud" aria-hidden="true"></i> Parents: save progress online</p>
      <button class="skl-btn skl-btn--light" id="gateSignIn" type="button">
        <i data-lucide="log-in" aria-hidden="true"></i>
        <span>Sign in with Google</span>
      </button>
      <small class="skl-gateacct__fine">Optional. Only the parent's Google email is stored — kids stay nickname-only. Progress syncs across devices.</small>
    </div>`;
}
