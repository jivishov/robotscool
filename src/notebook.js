import { chooseLocale, locale, localizeDocument, localizedUrl, tr, translatorFor } from './i18n/index.js';
import { languagePicker } from './ui/language.js';

// Translate only the printed prompts. Keep every editable field in place
// through language changes so classroom notes never need to leave the page.
const nav = document.querySelector('nav');
const back = nav.querySelector('a');
const title = document.title;
const description = document.querySelector('meta[name=description]');
const summary = description.content;
const labels = [...document.querySelectorAll('nav a span, nav button, .brand span, h1, h2 span, p, footer span:first-child')]
  .map(node => [node, node.innerHTML]);
const accessible = [...document.querySelectorAll('[aria-label]')].map(node => [node, node.getAttribute('aria-label')]);

localizeDocument(document);
nav.insertAdjacentHTML('beforeend', languagePicker);
const picker = nav.querySelector('select');

const tables = [...document.querySelectorAll('table')].map(table => {
  const heading = table.parentNode.querySelector('h2 span');
  const fields = table.dataset.fields.split('|');
  const header = table.createTHead().insertRow();
  const columns = ['Test', ...fields].map(name => {
    const cell = document.createElement('th');
    cell.scope = 'col';
    header.append(cell);
    return {cell, name};
  });
  const body = table.createTBody();
  const inputs = ['A', 'B'].flatMap(survey => {
    const row = body.insertRow();
    const cell = document.createElement('th');
    cell.scope = 'row';
    cell.textContent = survey;
    row.append(cell);
    return fields.map(field => {
      const input = document.createElement('input');
      input.maxLength = 14;
      row.insertCell().append(input);
      return {input, survey, field};
    });
  });
  return t => {
    const lesson = heading.textContent;
    table.setAttribute('aria-label', t('{lesson} observations', {lesson}));
    for (const {cell, name} of columns) cell.textContent = t(name);
    for (const {input, survey, field} of inputs) {
      input.setAttribute('aria-label', t('{lesson} · survey {survey} · {field}', {lesson, survey, field: t(field)}));
    }
  };
});

function render(code, t) {
  document.documentElement.lang = code;
  document.title = t(title);
  description.content = t(summary);
  back.href = localizedUrl(back.href, code);
  picker.value = code;
  picker.setAttribute('aria-label', t('Language'));
  picker.title = t('Change language');
  nav.querySelector('.language-picker span').textContent = code.toUpperCase();
  // The two introductory paragraphs use <strong> in both bundled catalogs.
  for (const [node, source] of labels) node.innerHTML = t(source);
  for (const [node, source] of accessible) node.setAttribute('aria-label', t(source));
  for (const update of tables) update(t);
}

render(locale, tr);
picker.addEventListener('change', async () => {
  const code = picker.value;
  const t = await translatorFor(code);
  if (code !== picker.value) return;
  history.replaceState(null, '', localizedUrl(location.href, code));
  chooseLocale(window);
  render(code, t);
});
