export function parseRoute(hash = window.location.hash) {
  const raw = String(hash || "#/dashboard").replace(/^#/, "") || "/dashboard";
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "challenge" && parts[1]) {
    return { name: "challenge", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "unit" && parts[1]) {
    return { name: "unit", id: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === "parent") {
    return { name: "parent" };
  }
  return { name: "dashboard" };
}

export function navigate(route) {
  window.location.hash = route;
}

export function onRouteChange(callback) {
  window.addEventListener("hashchange", () => callback(parseRoute()));
}
