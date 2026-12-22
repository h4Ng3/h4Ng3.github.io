;(() => {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  document.addEventListener(
    'click',
    (e) => {
      if (quiet.matches || !e.isTrusted) return
      const el = document.createElement('span')
      el.className = 'perfect'
      el.setAttribute('aria-hidden', 'true')
      el.textContent = 'PERFECT'
      const rect = e.detail ? null : e.target.getBoundingClientRect()
      const x = rect ? rect.left + rect.width / 2 : e.clientX
      const y = rect ? rect.top + rect.height / 2 : e.clientY
      const down = y < 68
      Object.assign(el.style, {
        position: 'fixed',
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 2147483647,
        left: Math.max(6, Math.min(innerWidth - 104, x - 42)) + 'px',
        top: y + (down ? 8 : -28) + 'px',
        font: 'italic bold 17px Space,Arial,sans-serif',
        letterSpacing: '.04em',
        color: '#ffe4a5',
        textShadow: '0 1px 4px #482056,0 0 10px #a659a4b0',
      })
      ;(document.querySelector('dialog[open]') || document.body).append(el)
      el.animate(
        [
          { opacity: 0, transform: 'scale(.75)' },
          { opacity: 1, transform: 'scale(1.06) rotate(-6deg)', offset: 0.16 },
          {
            opacity: 0,
            transform: 'translateY(' + (down ? 36 : -36) + 'px) rotate(-9deg)',
          },
        ],
        { duration: 590, easing: 'ease-out' },
      ).finished.finally(() => el.remove())
    },
    true,
  )
})()
