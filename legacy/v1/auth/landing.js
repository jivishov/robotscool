import * as authService from "../skills_mf/js/authService.js";

const SKILLS_URL = "skills_mf/skills.html";

document.addEventListener("DOMContentLoaded", init);

async function init() {
  const googleButton = document.getElementById("continueGoogle");
  const guestButton = document.getElementById("continueGuest");
  const status = document.getElementById("authStatus");
  const configured = authService.isConfigured();

  guestButton.addEventListener("click", () => enterSkills());
  googleButton.addEventListener("click", () => startGoogleSignIn(googleButton, status));

  if (!configured) {
    googleButton.disabled = true;
    status.textContent = "Google sign-in is not configured for this copy yet. You can continue as a guest.";
    return;
  }

  if (!authService.hasStoredSession() && !authService.hasAuthCodeInUrl()) return;

  setBusy(googleButton, true);
  status.dataset.tone = "info";
  status.textContent = "Finishing your secure sign-in…";
  const { session, error } = await authService.boot();
  if (session) {
    status.textContent = "Signed in. Opening Skills…";
    enterSkills();
    return;
  }

  setBusy(googleButton, false);
  status.dataset.tone = "error";
  status.textContent = error ? "Google sign-in did not finish. Please try again." : "Your session expired. Please sign in again.";
}

async function startGoogleSignIn(button, status) {
  setBusy(button, true);
  status.dataset.tone = "info";
  status.textContent = "Opening Google sign-in…";
  try {
    await authService.signInWithGoogle();
  } catch (error) {
    console.warn("RobotScool sign-in could not start:", error);
    setBusy(button, false);
    status.dataset.tone = "error";
    status.textContent = "Google sign-in could not start. Please try again or continue as a guest.";
  }
}

function setBusy(button, busy) {
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
  const label = button.querySelector("span");
  if (label) label.textContent = busy ? "Connecting to Google…" : "Continue with Google";
}

function enterSkills() {
  window.location.assign(new URL(SKILLS_URL, window.location.href));
}
