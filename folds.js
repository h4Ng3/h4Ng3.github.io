;(() => {
  const key = 'phase.folds.v1'
  const $ = (selector) => document.querySelector(selector)
  let clean = () => {}
  const read = () => {
    try {
      const items = JSON.parse(localStorage.getItem(key))
      if (Array.isArray(items))
        return items.filter(
          (item) =>
            item &&
            typeof item.title === 'string' &&
            typeof item.name === 'string' &&
            typeof item.url === 'string' &&
            /^\/(?!\/)/.test(item.url) &&
            new URL(item.url, location.origin).origin === location.origin,
        )
    } catch {}
    return []
  }
  function save(items) {
    try {
      localStorage.setItem(key, JSON.stringify(items))
      return true
    } catch {
      return false
    }
  }
  function display(el) {
    const items = read()
    el.hidden = !items.length
    el.replaceChildren()
    if (el.hidden) return
    const title = document.createElement('summary')
    title.textContent = '上次折过的页角'
    const list = document.createElement('details')
    list.open = items.length < 5
    list.append(title)
    for (const { title, name, url } of items) {
      const row = document.createElement('div')
      const link = document.createElement('a')
      link.href = url
      link.textContent = title
      if (name) {
        const section = document.createElement('small')
        section.textContent = '　/　' + name
        link.append(section)
      }
      const remove = document.createElement('button')
      remove.setAttribute('aria-label', '移除折角 ' + title + ' ' + name)
      remove.textContent = '×'
      remove.onclick = () => {
        if (save(read().filter((x) => x.url !== url))) display(el)
      }
      row.append(link, remove)
      list.append(row)
    }
    el.append(list)
  }
  window.initFolds = () => {
    clean()
    clean = () => {}
    const shelf = $('#folds')
    if (shelf) display(shelf)
    const reader = $('.reader')
    if (!reader) return
    const headings = [...reader.querySelectorAll('.prose :is(h2,h3,h4)[id]')]
    const title = reader.querySelector('h1').textContent.trim()
    const first = reader.querySelector('.reading-tools .fold')
    let timer
    const message = $('#fold-status')
    function bind(button, id, name) {
      const url = location.pathname + (id ? '#' + encodeURIComponent(id) : '')
      const label = name || title
      function update(active) {
        button.setAttribute('aria-pressed', active)
        button.title = (active ? '移除折角 · ' : '折角 · ') + label
        button.setAttribute('aria-label', button.title)
        if (!id) button.textContent = active ? '已折角' : '折角'
      }
      update(read().some((item) => item.url === url))
      button.onclick = () => {
        const items = read()
        const active = !items.some((item) => item.url === url)
        const ok = save(
          active
            ? [{ title, name, url }, ...items]
            : items.filter((x) => x.url !== url),
        )
        if (ok) update(active)
        message.textContent = ok
          ? active
            ? '已折角，在「文章」里接着读'
            : '已移除折角'
          : '浏览器无法保存折角'
        clearTimeout(timer)
        timer = setTimeout(() => {
          message.textContent = ''
        }, 2300)
      }
    }
    bind(first, '', '')
    const links = [...reader.querySelectorAll('.tocbox a[href^="#"]')]
    const map = new Map()
    for (const link of links) {
      try {
        map.set(decodeURIComponent(link.hash.slice(1)), link)
      } catch {}
    }
    for (const heading of headings) {
      const button = document.createElement('button')
      button.className = 'fold flag'
      button.type = 'button'
      bind(button, heading.id, heading.textContent.trim())
      heading.append(button)
    }
    let frame = 0,
      current
    function mark() {
      frame = 0
      let next = null
      for (const h of headings) {
        if (h.getBoundingClientRect().top > 115) break
        next = map.get(h.id) || next
      }
      if (next === current) return
      current?.removeAttribute('aria-current')
      current = next
      current?.setAttribute('aria-current', 'location')
      const box = reader.querySelector('.tocbox')
      if (current && box.open && innerWidth > 950) {
        const y =
          current.getBoundingClientRect().top - box.getBoundingClientRect().top
        if (y < 0 || y > box.clientHeight - 32) box.scrollTop += y - 80
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(mark)
    }
    const quiet = $('#quiet')
    function toggle() {
      const isQuiet = reader.classList.toggle('quiet')
      quiet.setAttribute('aria-pressed', isQuiet)
      quiet.textContent = isQuiet ? '退出专注' : '专注阅读'
      schedule()
    }
    quiet.onclick = toggle
    function escape(e) {
      if (
        e.key === 'Escape' &&
        reader.classList.contains('quiet') &&
        !$('dialog[open]')
      )
        toggle()
    }
    addEventListener('keydown', escape)
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    schedule()
    clean = () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      removeEventListener('keydown', escape)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }
})()
