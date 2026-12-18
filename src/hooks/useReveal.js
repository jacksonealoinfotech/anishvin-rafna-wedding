import { useEffect } from 'react'

// Adds .in to every [data-r] element as it scrolls into view (CSS handles the animation)
export default function useReveal(active) {
  useEffect(() => {
    if (!active) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' })
    document.querySelectorAll('[data-r]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [active])
}
