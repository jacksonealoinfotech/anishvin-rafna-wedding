// Copy text, falling back to a hidden textarea where the Clipboard API is unavailable (e.g. plain http)
export function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
  return new Promise((resolve, reject) => {
    const a = document.createElement('textarea')
    a.value = text
    a.style.position = 'fixed'
    a.style.opacity = '0'
    document.body.appendChild(a)
    a.select()
    try {
      if (document.execCommand('copy')) resolve()
      else reject(new Error('copy failed'))
    } catch (e) { reject(e) }
    a.remove()
  })
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
