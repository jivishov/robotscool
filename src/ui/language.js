import {languages, locale, localizedUrl, tr} from '../i18n/index.js'
import {toggle} from './toggle.js'
import './language.css'

export const languagePicker = toggle('language', tr('Language'), Object.entries(languages).map(
  ([code, name]) => ({value:code, label:code.toUpperCase(), description:name, lang:code})
), locale)

export function mountLanguage(root, current) {
  const picker = root.querySelector('[data-language]')
  const original = picker.querySelector(':checked')
  // Back/forward navigation can bring back the previous document from memory.
  window.addEventListener('pageshow', event => {
    if (event.persisted) original.checked = true
  })
  picker.addEventListener('change', async ({target}) => {
    if (target.value === locale) return
    if (current().saveWarning && !window.confirm(tr('Changing the language reloads the page. Unsaved work in this tab will be lost. Continue?'))) {
      original.checked = true
      original.focus()
      return
    }
    // Let the thumb settle before leaving the page. Reduced motion has no transition.
    const thumb = picker.querySelector('.toggle-thumb')
    await Promise.allSettled(thumb.getAnimations().map(animation => animation.finished))
    if (!target.checked) return
    if (picker.disabled) {
      original.checked = true
      return
    }
    const {seriesId, mapOpen} = current()
    const url = new URL(localizedUrl(location.href, target.value))
    url.searchParams.set('series', seriesId)
    if (mapOpen) url.hash = 'map'
    else if (url.hash !== '#control-desk') url.hash = 'workbench'
    location.assign(url.href)
  })
  return picker
}
