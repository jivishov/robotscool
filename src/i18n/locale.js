// Shared by the workbench and printable notebook.
export const languages = { en: 'English', az: 'Azərbaycan dili' };
const preference = 'robotscool.language';

function language(tag) {
  const code = String(tag ?? '').trim().toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(languages, code) ? code : null;
}

export function resolveLocale(query, saved, browser) {
  return language(query) || language(saved) || language(browser) || 'en';
}

export function chooseLocale(browser) {
  if (!browser) return 'en';
  const requested = new URL(browser.location.href).searchParams.get('lang');
  let saved;
  try {
    saved = browser.localStorage.getItem(preference);
    if (language(requested)) browser.localStorage.setItem(preference, language(requested));
  } catch {
    // A language link still works when storage is disabled.
  }
  return resolveLocale(requested, saved, browser.navigator?.language);
}

export const locale = chooseLocale(globalThis.window);

export function translate(messages, source, values) {
  const text = Object.hasOwn(messages, source) ? messages[source] : source;
  if (!values) return text;
  return text.replace(/\{(\w+)\}/g, (token, key) => Object.hasOwn(values, key) ? String(values[key]) : token);
}

export function localizedUrl(href, code = locale) {
  const url = new URL(href);
  url.searchParams.set('lang', language(code) || 'en');
  return url.href;
}
