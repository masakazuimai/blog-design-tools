
import { t } from './i18n.js?v=20261202a'

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function renderResults(listEl, results, onDownload) {
  listEl.replaceChildren()
  results.forEach((result) => {
    listEl.appendChild(buildResultItem(result, onDownload))
  })
}

function buildResultItem(result, onDownload) {
  const li = document.createElement('li')
  li.className = 'result-item'

  const thumb = document.createElement('img')
  thumb.className = 'result-thumb'
  thumb.alt = ''
  if (result.previewUrl) thumb.src = result.previewUrl
  li.appendChild(thumb)

  const info = document.createElement('div')
  const name = document.createElement('div')
  name.className = 'result-name'
  name.textContent = result.outputName ?? result.file.name
  info.appendChild(name)

  if (result.status === 'done') {
    const meta = document.createElement('div')
    meta.className = 'result-meta'
    const percent = Math.round((1 - result.newSize / result.origSize) * 100)
    const cls = percent >= 0 ? 'saving' : 'growing'
    const sign = percent >= 0 ? `-${percent}%` : `+${Math.abs(percent)}%`
    meta.innerHTML =
      `${formatBytes(result.origSize)} → ${formatBytes(result.newSize)} ` +
      `<span class="${cls}">${sign}</span>` +
      t.dims(result.outW, result.outH)
    info.appendChild(meta)

    if (result.blob.type === 'image/svg+xml' && result.newSize > result.origSize) {
      const warning = document.createElement('p')
      warning.className = 'hint'
      warning.textContent = t.svgSizeWarning
      info.appendChild(warning)
    }
  } else {
    const status = document.createElement('div')
    status.className = `result-status${result.status === 'error' ? ' error' : ''}`
    status.textContent = result.status === 'error' ? result.errorMessage : t.processing
    info.appendChild(status)
  }
  li.appendChild(info)

  if (result.status === 'done') {
    const actions = document.createElement('div')
    actions.className = 'result-actions'
    const button = document.createElement('button')
    button.className = 'dl-button'
    button.textContent = t.download
    button.addEventListener('click', () => onDownload(result))
    actions.appendChild(button)
    li.appendChild(actions)
  }

  return li
}

export function renderSummary(barEl, textEl, results) {
  const done = results.filter((r) => r.status === 'done')
  if (done.length === 0) {
    barEl.hidden = true
    return
  }
  const origTotal = done.reduce((sum, r) => sum + r.origSize, 0)
  const newTotal = done.reduce((sum, r) => sum + r.newSize, 0)
  const percent = Math.round((1 - newTotal / origTotal) * 100)
  const sign = percent >= 0 ? `-${percent}%` : `+${Math.abs(percent)}%`
  textEl.innerHTML = t.summary(done.length, formatBytes(origTotal), formatBytes(newTotal), sign)
  barEl.hidden = false
}
