import { escapeHtml, refreshIcons } from "../ui.js";

const TITLES = {
  INVALID_LINK: "Invalid mission link",
  NOT_FOUND: "Mission not found",
  UNAVAILABLE: "Mission unavailable",
  TIMEOUT: "Mission service timed out",
  UNREACHABLE: "Mission service unreachable",
  API_ERROR: "Mission could not load",
  SCHEMA_MISMATCH: "Mission package rejected",
  RUNTIME_UNAVAILABLE: "Python runtime unavailable"
};

export function renderForgeError(ctx, appEl, error) {
  const title = TITLES[error?.code] || "Mission could not load";
  appEl.innerHTML = `
    <section class="skl-forge-error skl-panel" role="alert">
      <div class="skl-forge-error__mark"><i data-lucide="shield-alert" aria-hidden="true"></i></div>
      <p class="skl-forge-kicker">RobotScool Mission Forge</p>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(error?.message || "The generated mission could not be loaded safely.")}</p>
      <div class="skl-forge-error__actions">
        ${error?.retryable ? '<button class="skl-btn skl-btn--teal" id="btnForgeRetry" type="button"><i data-lucide="refresh-cw" aria-hidden="true"></i>Retry</button>' : ""}
        <button class="skl-btn skl-btn--light" id="btnForgeCatalog" type="button"><i data-lucide="map" aria-hidden="true"></i>Return to Skills catalog</button>
      </div>
    </section>
  `;
  document.getElementById("btnForgeRetry")?.addEventListener("click", () => window.location.reload());
  document.getElementById("btnForgeCatalog")?.addEventListener("click", () => ctx.exitForgeMission());
  refreshIcons();
}
