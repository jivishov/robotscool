import {languages, locale, localizedUrl, tr} from '../i18n/index.js'
import './language.css'

// A native select gives touch, keyboard and screen-reader users the same choices.
export const languagePicker = `<label class="language-picker">
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.4" ry="9.5"/><path d="M2.5 12h19"/>
  </svg>
  <span aria-hidden="true">${locale.toUpperCase()}</span>
  <select data-language aria-label="${tr('Language')}" title="${tr('Change language')}">
    ${Object.entries(languages).map(([code,name]) =>
      `<option value="${code}" lang="${code}" ${locale === code ? 'selected' : ''}>${name}</option>`).join('')}
  </select>
</label>`

export function mountLanguage(root, current) {
  const select = root.querySelector('[data-language]')
  select.addEventListener('change', () => {
    if (select.value === locale) return
    // Reload only this lesson or map. Progress, Blockly and Python drafts
    // have locale-independent storage keys and are restored by the workbench.
    const {seriesId, mapOpen, saveWarning} = current()
    if (saveWarning && !window.confirm(tr('Changing the language reloads the page. Unsaved work in this tab will be lost. Continue?'))) {
      select.value = locale
      return
    }
    const url = new URL(localizedUrl(location.href, select.value))
    url.searchParams.set('series', seriesId)
    if (mapOpen) url.hash = 'map'
    else if (url.hash !== '#control-desk') url.hash = 'workbench'
    location.assign(url.href)
  })
  return select
}
