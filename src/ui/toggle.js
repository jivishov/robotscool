import './toggle.css'

// Native radios give each group one tab stop, arrow keys and spoken option names.
// Labels and values come from the built-in settings and translation catalogs.
export function toggle(name, title, options, active) {
  return `<fieldset class="toggle" data-${name} aria-label="${title}" style="--options:${options.length}">
    <span class="toggle-thumb" aria-hidden="true"></span>
    ${options.map(({value, label, description, lang}) => `
      <label${lang ? ` lang="${lang}"` : ''} title="${description}">
        <input type="radio" name="${name}" value="${value}" aria-label="${description}" autocomplete="off"${value === active ? ' checked' : ''}>
        <span>${label}</span>
      </label>`).join('')}
  </fieldset>`
}
