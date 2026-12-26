;(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)]
  const body = document.body,
    root = document.documentElement,
    panel = $('#panel'),
    reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const list = JSON.parse($('#audioBar').dataset.list),
    audio = new Audio()
  let index = -1,
    typing,
    observer,
    searchData,
    request
  audio.preload = 'none'
  audio.volume = 0.38
  function load(i) {
    index = i
    const name = list[i][2]
    audio.preload = 'auto'
    audio.src = name.includes('.') ? name : '/media/' + name + '.wav'
  }
  const room = $('#records'),
    sheet = $('#record-sheet'),
    dock = $('#restore-record')
  const select = $('#liner select'),
    slot = $('#cloud-frame')
  const localSlot = $('#local-slot')
  audio.controls = true
  localSlot.append(audio)
  let pending
  try {
    const last = localStorage.getItem('phase.record')
    if ([...select.options].some((o) => o.value === last)) select.value = last
  } catch {}
  const findSong = $('#find-record'),
    finder = $('#record-search'),
    keyword = $('#record-query'),
    matches = $('#record-matches')
  const normalize = (text) => text.normalize('NFKC').toLowerCase().trim()
  const originButton = $('#record-origin'),
    clearOrigin = $('#clear-origin')
  const aliases = {
    オンゲキ: 'ongeki ogenki 音击 音撃',
    maimai: '舞萌 舞萌dx',
    CHUNITHM: '中二节奏 中二',
    Arcaea: '韵律源点',
    '孤独摇滚！': 'ぼっち・ざ・ろっく！ bocchi',
    '超时空辉夜姬！': '超かぐや姫！ cosmic princess kaguya',
    'SOUND VOLTEX': 'sdvx',
    Rotaeno: '旋转音律',
    主播女孩重度依赖: 'needy girl overdose',
  }
  const catalogue = Array.from(select.options, (option) => {
    const origin = option.dataset.origin
    return {
      option,
      origin,
      text: normalize([option.text, origin, aliases[origin] || ''].join(' ')),
    }
  })
  let activeOrigin = ''
  function setOrigin(origin) {
    const current = select.value
    activeOrigin = origin
    clearOrigin.hidden = !origin
    clearOrigin.dataset.origin = origin
    clearOrigin.textContent = origin + '  ×'
    select.replaceChildren(
      ...catalogue
        .filter((row) => !origin || row.origin === origin)
        .map((row) => row.option),
    )
    select.value = current
    for (const button of $$('.rec-transport button'))
      button.disabled = select.length < 2
  }
  function credit(option) {
    const { song, artist, origin } = option.dataset
    $('.rec-title').textContent = song
    const names = origin.split(' × ')
    const contributors = (artist || '')
      .split(' / ')
      .filter((name) => !names.includes(name))
    $('#record-artist').textContent = contributors.join(' / ')
    $('#record-artist').hidden = !contributors.join('')
    originButton.hidden = !origin
    originButton.dataset.origin = origin
    originButton.textContent = origin
    originButton.title = '查看同一来源的曲目'
    originButton.setAttribute('aria-label', '按本家筛选 ' + origin)
  }
  originButton.onclick = () => {
    setOrigin(originButton.dataset.origin)
    toggleSearch(true)
  }
  clearOrigin.onclick = () => {
    setOrigin('')
    if (!finder.hidden) {
      searchSong()
      keyword.focus({ preventScroll: true })
    } else select.focus({ preventScroll: true })
  }
  function searchSong() {
    const words = normalize(keyword.value).split(/\s+/)
    matches.replaceChildren()
    for (const { option, text, origin } of catalogue) {
      if (activeOrigin && origin !== activeOrigin) continue
      if (!words.every((w) => text.includes(w))) continue
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = option.text
      if (origin && !activeOrigin) {
        const label = document.createElement('small')
        label.textContent = origin
        label.dataset.origin = origin
        button.append(label)
      }
      if (select.value === option.value)
        button.setAttribute('aria-current', 'true')
      button.onclick = () => {
        if (select.value !== option.value) {
          select.value = option.value
          tune()
        }
        toggleSearch(false)
        findSong.focus({ preventScroll: true })
      }
      matches.append(button)
    }
    if (!matches.childElementCount) matches.textContent = '没找到，换个词试试？'
    matches.scrollTop = 0
  }
  function toggleSearch(open) {
    finder.hidden = !open
    $('#liner').hidden = open
    findSong.setAttribute('aria-expanded', open)
    if (open) {
      keyword.value = ''
      searchSong()
      keyword.focus({ preventScroll: true })
    }
  }
  findSong.onclick = () => toggleSearch(finder.hidden)
  keyword.oninput = searchSong
  finder.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Enter' && e.target === keyword) {
      e.preventDefault()
      matches.firstElementChild?.click()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const next =
        e.target === keyword
          ? e.key === 'ArrowDown'
            ? matches.firstElementChild
            : matches.lastElementChild
          : e.key === 'ArrowDown'
            ? e.target.nextElementSibling
            : e.target.previousElementSibling
      ;(next || keyword).focus()
    }
  }
  function stopRecord() {
    toggleSearch(false)
    if (activeOrigin) setOrigin('')
    clearTimeout(pending)
    if (!room.hidden) audio.pause()
    slot.replaceChildren()
    room.hidden = true
    body.classList.remove('record-open')
  }
  function foldRecord(fold) {
    sheet.hidden = fold
    dock.hidden = !fold
    if (fold) dock.focus({ preventScroll: true })
  }
  function openRecords() {
    const opening = room.hidden
    room.hidden = false
    body.classList.add('record-open')
    foldRecord(false)
    if (opening) {
      if (!audio.paused) select.value = 'local-' + index
      tune()
    }
  }
  function tune({ force = false, warmup = false } = {}) {
    const option = select.selectedOptions[0]
    credit(option)
    if (!warmup) {
      try {
        localStorage.setItem('phase.record', option.value)
      } catch {}
    }
    const local = option.value.startsWith('local-')
    localSlot.hidden = !local
    slot.hidden = $('.rec-foot').hidden = local
    // Reuse the exact player, including its loading state, when opening the sheet.
    if (!force && slot.firstElementChild?.dataset.songId === option.value)
      return
    clearTimeout(pending)
    slot.replaceChildren()
    if (local) {
      const next = Number(option.value.slice(6))
      if (index !== next) load(next)
      return
    }
    audio.pause()
    const frame = document.createElement('iframe')
    frame.dataset.songId = option.value
    frame.loading = 'eager'
    frame.title = option.text
    frame.height = 86
    frame.src =
      'https://music.163.com/outchain/player?type=2&id=' +
      option.value +
      '&auto=0&height=66'
    slot.classList.add('waiting')
    const reveal = () => {
      if (frame.parentNode === slot) slot.classList.remove('waiting')
    }
    frame.onload = reveal
    pending = setTimeout(reveal, 12000)
    slot.append(frame)
    $('.rec-foot a').href = 'https://music.163.com/song?id=' + option.value
  }
  function skipRecord(step) {
    select.selectedIndex =
      (select.selectedIndex + select.length + step) % select.length
    tune()
  }
  select.onchange = () => tune()
  $('#previous-record').onclick = () => skipRecord(-1)
  $('#next-record').onclick = () => skipRecord(1)
  $('#shuffle-record').onclick = () =>
    skipRecord(1 + Math.floor(Math.random() * (select.length - 1)))
  $('#reload-record').onclick = () => tune({ force: true })
  $('#fold-record').onclick = () => foldRecord(true)
  dock.onclick = openRecords
  $('#stop-record').onclick = stopRecord
  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      !room.hidden &&
      !sheet.hidden &&
      !$('dialog[open]')
    ) {
      if (!finder.hidden) {
        toggleSearch(false)
        findSong.focus({ preventScroll: true })
      } else foldRecord(true)
    }
  })
  $('#beats').addEventListener('toggle', () => {
    if ($('#beats').open && !room.hidden && slot.firstChild) stopRecord()
  })
  // Warm just the saved track (or the first song). Playback still requires a click.
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)) tune({ warmup: true })
  audio.onended = () => {
    if (room.hidden) return
    select.value = 'local-' + ((index + 1) % list.length)
    tune()
    audio.play().catch(() => {})
  }
  audio.onplay = audio.onpause = () => {
    body.classList.toggle('playing', !audio.paused)
  }
  const query = $('#query'),
    results = $('#results')
  let picked = -1
  function highlight(host, text, terms) {
    let cursor = 0
    const lower = text.toLowerCase()
    while (cursor < text.length) {
      let at = text.length,
        hit = ''
      for (const word of terms) {
        const i = lower.indexOf(word, cursor)
        if (i >= 0 && i < at) {
          at = i
          hit = word
        }
      }
      host.append(text.slice(cursor, at))
      if (!hit) break
      const tag = document.createElement('mark')
      cursor = at + hit.length
      tag.textContent = text.slice(at, cursor)
      host.append(tag)
    }
  }
  query.oninput = async () => {
    try {
      searchData ??= fetch('/search.json', { mode: 'same-origin' }).then(
        (r) => {
          if (!r.ok) throw Error()
          return r.json()
        },
      )
      const posts = await searchData
      const terms = [
        ...new Set(
          query.value.trim().toLowerCase().split(/\s+/).filter(Boolean),
        ),
      ]
      picked = -1
      results.replaceChildren()
      results.scrollTop = 0
      const matches = []
      for (const post of posts) {
        if (typeof post.url !== 'string' || !post.url.startsWith('/')) continue
        const target = new URL(post.url, location.origin)
        if (
          target.origin !== location.origin ||
          target.protocol !== location.protocol
        )
          continue
        const title = post.title.toLowerCase()
        const fields = (title + ' ' + post.content).toLowerCase()
        const sections = post.sections?.length
          ? post.sections
          : [{ text: post.content, id: '' }]
        const has = (s, t) => s.includes(t)
        const all = (
          fields +
          ' ' +
          sections.map((s) => s.text).join(' ')
        ).toLowerCase()
        if (!terms.every((t) => has(all, t))) continue
        let best = -1,
          snippet = '',
          id = ''
        for (const part of sections) {
          const text = part.text.toLowerCase()
          const found = terms.filter((t) => has(text, t))
          if (found.length <= best) continue
          best = found.length
          id = best ? part.id : ''
          const start = best ? Math.max(0, text.indexOf(found[0]) - 28) : 0
          snippet =
            (start ? '…' : '') +
            part.text.slice(start, start + 98) +
            (part.text.length > start + 98 ? '…' : '')
        }
        if (id) target.hash = encodeURIComponent(id)
        const score = terms.reduce(
          (sum, t) => sum + (has(title, t) ? 8 : has(fields, t) ? 2 : 0),
          best,
        )
        matches.push({ score, target, snippet, title: post.title })
      }
      for (const item of matches
        .sort((a, b) => b.score - a.score)
        .slice(0, 30)) {
        const link = document.createElement('a')
        link.href = item.target.href
        highlight(link, item.title, terms)
        if (terms.length) {
          const snippet = document.createElement('small')
          highlight(snippet, item.snippet, terms)
          link.append(snippet)
        }
        results.append(link)
      }
      if (!results.children.length) results.textContent = '没找到，换个词试试？'
    } catch {
      searchData = null
      results.textContent = '搜索索引暂时打不开。'
    }
  }
  query.onkeydown = (e) => {
    if (e.isComposing || !results.children.length) return
    const links = [...results.children]
    if (e.key === 'Enter') {
      e.preventDefault()
      links[Math.max(0, picked)]?.click()
    } else if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      links[picked]?.removeAttribute('aria-current')
      picked =
        picked < 0
          ? e.key === 'ArrowDown'
            ? 0
            : links.length - 1
          : (picked + links.length + (e.key === 'ArrowDown' ? 1 : -1)) %
            links.length
      links[picked].setAttribute('aria-current', 'true')
      links[picked].scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  }
  function show(id) {
    $$('#panel section').forEach((s) => (s.hidden = s.id !== id))
    panel.showModal()
    if (id !== 'term' || !matchMedia('(pointer:coarse)').matches)
      $('#' + id + ' input')?.focus()
    else $('#log').focus({ preventScroll: true })
    if (id === 'search') $('#query').oninput()
  }
  function slide(d) {
    const hero = $('.hero'),
      i = (+hero.dataset.scene + d + 4) % 4
    history.replaceState(history.state, '', '/?v=' + (i + 1))
    current = location.pathname + location.search
    /* Home always opens the configured artwork. */
    edition(i, true)
  }
  let seenIntro = false
  try { seenIntro = sessionStorage.getItem('phase-intro') === '1' } catch {}
  function edition(i, animate = false) {
    const hero = $('.hero')
    const line = $('#type')
    const str = JSON.parse(line.dataset.sign)[i]
    $('#greeting').textContent = [
      "Hey, I'm",
      'Dear stranger,',
      '> whoami',
      'Side A',
    ][i]
    $('.read').textContent = [
      '翻翻文章　↗',
      '翻翻文章 ↘',
      '全部笔记 ↗',
      '选文章　▶',
    ][i]
    $('.read').href = i === 1 ? '#notes' : '/blog/'
    $('.more').textContent = ['认识一下 ↓', '关于我', '个人档案 ↓', '关于我 ↓'][
      i
    ]
    clearInterval(typing)
    line.classList.remove('typing')
    line.textContent = str
    if (!seenIntro && !reduced.matches) {
      seenIntro = true
      try { sessionStorage.setItem('phase-intro', '1') } catch {}
      line.classList.add('typing')
      line.textContent = ''
      let n = 0
      typing = setInterval(() => {
        line.textContent = str.slice(0, ++n)
        if (n >= str.length) {
          clearInterval(typing)
          line.classList.remove('typing')
        }
      }, 80)
    }
    const img = $('picture img')
    $('.cut').setAttribute(
      'href',
      matchMedia('(max-width:700px)').matches
        ? '/media/mobile.webp'
        : '/media/clock.webp',
    )
    $('picture source').srcset =
      '/media/' + ['mobile', 'wave', 'tower', 'music'][i] + '.webp'
    img.src = '/media/' + ['clock', 'wave', 'tower', 'music'][i] + '.webp'
    hero.dataset.scene = i
    document.dispatchEvent(new Event('phasechange'))
    if (animate && !reduced.matches)
      img.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 620 })
  }
  const actions = {
    print: () => window.print(),
    search: () => show('search'),
    term: () => show('term'),
    menu: () => show('menu'),
    close: () => panel.close(),
    top: () => scrollTo(0, 0),
    moon: () =>
      (root.dataset.mode = localStorage.mode =
        root.dataset.mode === 'night' ? 'day' : 'night'),
    records: openRecords,
    song: (b) => {
      setOrigin('')
      toggleSearch(false)
      select.value = 'local-' + b.dataset.index
      tune()
      openRecords()
      audio.play().catch(() => {})
    },
    prev: () => slide(-1),
    next: () => slide(1),
    comments: (b) => {
      const s = document.createElement('script')
      s.src = 'https://giscus.app/client.js'
      s.crossOrigin = 'anonymous'
      s.async = true
      Object.assign(s.dataset, {
        repo: 'h4Ng3/h4Ng3.github.io',
        repoId: 'R_kgDOWPn6vA',
        category: 'Announcements',
        categoryId: 'DIC_kwDOWPn6vM4DNRIt',
        mapping: 'pathname',
        lang: 'zh-CN',
        theme: root.dataset.mode === 'night' ? 'dark' : 'light',
        reactionsEnabled: '1',
      })
      b.replaceWith(s)
    },
    copy: async (b) => {
      const code = b.parentNode.querySelector('td.code pre') || b.parentNode
      const plain = code.cloneNode(true)
      plain.querySelectorAll('button').forEach((el) => el.remove())
      plain.querySelectorAll('br').forEach((el) => el.replaceWith('\n'))
      const text = plain.textContent
      try {
        await navigator.clipboard.writeText(text)
        b.textContent = '已复制'
      } catch {
        b.textContent = '请手动复制'
      }
      setTimeout(() => (b.textContent = '复制'), 1800)
    },
  }
  document.addEventListener('click', (e) => {
    const t = e.target,
      b = t.closest('[data-action]'),
      a = t.closest('a')
    if (t === panel || t.closest('#zoom')) return panel.close()
    if (t.matches('article img,.gallery img')) {
      e.preventDefault()
      $('#zoom img').src = t.src
      show('zoom')
      return
    }
    if (b && Object.hasOwn(actions, b.dataset.action))
      actions[b.dataset.action](b)
    if (a && a.getAttribute('href')?.startsWith('#') && a.hash) {
      e.preventDefault()
      const dest = document.getElementById(fragmentId(a.hash))
      if (dest) {
        history.replaceState({ y: scrollY }, '', location.href)
        history.pushState({}, '', a.hash)
        dest.scrollIntoView()
      }
      return
    }
    if (
      !a ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      a.target ||
      a.origin !== location.origin ||
      !a.pathname.endsWith('/') ||
      (a.hash && a.pathname === location.pathname)
    )
      return
    e.preventDefault()
    visit(a.href)
  })
  document.addEventListener('keydown', (e) => {
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.target.closest('input,textarea,select,[contenteditable]') ||
      $('dialog[open]')
    )
      return
    if (e.key === '`' || e.key === '/') {
      e.preventDefault()
      show(e.key === '/' ? 'search' : 'term')
    }
  })
  function progress() {
    body.classList.toggle('down', scrollY > 40)
    const end = $('.prose')?.getBoundingClientRect().bottom
    $('#progress').style.width = end
      ? Math.min(
          100,
          (scrollY / Math.max(1, end + scrollY - innerHeight)) * 100,
        ) + '%'
      : '0'
  }
  addEventListener('scroll', progress, { passive: true })
  function init() {
    const hero = $('.hero')
    clearInterval(typing)
    if (hero) {
      let begin
      hero.addEventListener(
        'touchstart',
        (e) => {
          begin = e.touches[0]
        },
        { passive: true },
      )
      hero.addEventListener(
        'touchend',
        (e) => {
          if (!begin || e.touches.length || e.target.closest('button,a')) return
          const dx = e.changedTouches[0].clientX - begin.clientX,
            dy = e.changedTouches[0].clientY - begin.clientY
          if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.7)
            slide(dx < 0 ? 1 : -1)
          begin = null
        },
        { passive: true },
      )
    }
    if (hero) {
      const v = Number(new URLSearchParams(location.search).get('v')) - 1
      const i = [0, 1, 2, 3].includes(v) ? v : Number(hero.dataset.default - 1)
      /* Home always opens the configured artwork. */
      edition(i)
    }
    if (hero && !reduced.matches) {
      hero.onpointermove = (e) => {
        if (e.pointerType !== 'mouse') return
        hero.style.setProperty(
          '--x',
          (e.clientX / innerWidth - 0.5) * -16 + 'px',
        )
        hero.style.setProperty(
          '--y',
          (e.clientY / innerHeight - 0.5) * -12 + 'px',
        )
      }
    }
    observer?.disconnect()
    observer = new IntersectionObserver((changes) =>
      changes.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add('appear')
          observer.unobserve(x.target)
        }
      }),
    )
    $$('.reveal,.finish,.banner>div').forEach((el) => observer.observe(el))
    $$('nav a').forEach((a) =>
      a.classList.toggle('here', a.pathname === location.pathname),
    )
    if (innerWidth <= 950 && $('.tocbox')) $('.tocbox').open = false
    $$('.highlight,.prose>pre').forEach((el) => {
      const b = document.createElement('button')
      b.textContent = '复制'
      b.dataset.action = 'copy'
      el.append(b)
    })
    if ($('article'))
      window.renderMathInElement?.($('article'), {
        throwOnError: false,
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
          { left: '$', right: '$', display: false },
        ],
      })
    window.initFolds()
    progress()
  }
  function fragmentId(hash) {
    try {
      return decodeURIComponent(hash.slice(1))
    } catch {
      return hash.slice(1)
    }
  }
  history.scrollRestoration = 'manual'
  async function visit(url, pop = false) {
    panel.close()
    request?.abort()
    request = new AbortController()
    try {
      if (new URL(url, location.href).origin !== location.origin) return
      const res = await fetch(url, {
        signal: request.signal,
        mode: 'same-origin',
      })
      if (!res.ok || !res.headers.get('content-type')?.includes('text/html'))
        throw Error()
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html')
      if (!doc.querySelector('main')) throw Error()
      if (!pop) {
        history.replaceState({ y: scrollY }, '', location.href)
        history.pushState({}, '', url)
      }
      current = location.pathname + location.search
      document.title = doc.title
      $('main').replaceWith(doc.querySelector('main'))
      scrollTo({ top: history.state?.y || 0, behavior: 'instant' })
      init()
      if (location.hash)
        document.getElementById(fragmentId(location.hash))?.scrollIntoView()
      if (!reduced.matches)
        $('main').animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 280 })
    } catch (err) {
      if (err.name !== 'AbortError') location.assign(url)
    }
  }
  let current = location.pathname + location.search
  addEventListener('popstate', () => {
    if (current !== location.pathname + location.search)
      visit(location.href, true)
    else if (location.hash)
      document.getElementById(fragmentId(location.hash))?.scrollIntoView()
    else if (!location.hash) scrollTo({ top: history.state?.y || 0 })
  })
  init()
})()
