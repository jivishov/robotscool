import { languages, locale, translate } from './locale.js';
export { chooseLocale, languages, locale, localizedUrl, resolveLocale, translate } from './locale.js';

// English source messages double as stable fallback text. Only the selected
// translation catalog is requested, before lessons or tools are constructed.
export async function translatorFor(code) {
  const messages = code === 'az' ? (await import('./az.js')).default : {};
  return (source, values) => translate(messages, source, values);
}

export const tr = await translatorFor(locale);

// Only used for the built-in lesson templates. A learner's own comments
// and code are always restored verbatim from their saved draft.
export function localizeStarter(source) {
  return source?.replace(/^([ \t]*#[ \t]*)(.+)$/gm, (_, prefix, note) => prefix + tr(note));
}

// Display formatting never touches editable Python or values passed to the simulator.
export function decimal(number, digits = 1) {
  const value = number.toFixed(digits);
  return locale === 'az' ? value.replace('.', ',') : value;
}

export function localizeDocument(doc) {
  doc.documentElement.lang = locale;
  doc.documentElement.dir = 'ltr';
  doc.title = tr(doc.title);
  const description = doc.querySelector('meta[name=description]');
  if (description) description.content = tr(description.content);
  for (const code of [...Object.keys(languages), 'x-default']) {
    const link = doc.createElement('link');
    link.rel = 'alternate';
    link.hreflang = code;
    const url = new URL(doc.location.href);
    url.hash = '';
    if (code === 'x-default') url.searchParams.delete('lang');
    else url.searchParams.set('lang', code);
    link.href = url.href;
    doc.head.append(link);
  }
}
