// A fictional extension of the station archive. All progress stays on this device.
window.nightDesk = function (term, print, run) {
  const log = term.querySelector('#log')
  const banner = term.querySelector('.airfield')
  const clock = banner.querySelector('time')
  const dialog = term.closest('dialog')
  const tick = () => {
    if (dialog.open && !term.hidden) {
      const now = new Date()
      clock.textContent = now.toTimeString().slice(0, 5)
      banner.classList.toggle(
        'early',
        now.getHours() >= 5 && now.getHours() < 17,
      )
    }
  }
  new MutationObserver(tick).observe(dialog, {
    attributes: true,
    attributeFilter: ['open'],
  })
  setInterval(tick, 15000)
  const entries = {
    start: [
      '失物招领　/　22:16',
      '你替值夜人看一会儿柜台。他说去接女儿，五分钟就回来。\n\n桌上有一架用登机牌折的纸飞机。抽屉里，那部被剪了线的电话响了。',
      ['接电话', '展开飞机'],
    ],
    call: [
      '内线　/　无人接听',
      '「叔叔，能帮我看一眼吗？我爸还在不在二号窗？」\n\n你往那边看。长椅上没人。玻璃里倒映着一个穿制服的男人，他低着头，在一张登机牌上写字。',
      ['说他在', '说椅子是空的'],
    ],
    plane: [
      '登机牌　/　儿童票',
      '机翼里藏着一排铅笔字。\n\n「爸，你又把接我的时间写在背面了。这一次，记得写日期。」\n\n七个不同年份的今天，同一班飞机。电话还在响。',
      ['接起来，问她是哪一年', '把飞机投向二号窗'],
    ],
    yes: [
      '内线　/　22:18',
      '「麻烦你跟他说，别站起来。我马上就到了。」\n\n玻璃里的男人果然坐着没动。身后的自动门开合了七次，每次进来一个年纪不同的女孩。只有最小的那个没看见你。',
      ['喊最小的那个', '把听筒递给玻璃里的人'],
    ],
    no: [
      '内线　/　22:18',
      '「那你别挂。他每回去接我，我们都会错过。你帮我想个办法，让他待在原地。」\n\n你翻到值班簿最后一页。上面写着你刚说过的每一个字。下一行空着。',
      ['写下「今日航班取消」', '写下自己的名字'],
    ],
    year: [
      '内线　/　22:19',
      '她报出了明年的年份。\n「昨天爸爸给我折了一架纸飞机。你能替我保管到明天吗？」\n\n在手心里，那张纸已经开始泛黄。',
      ['把飞机收进抽屉', '请她现在就往前走'],
    ],
    wait: [
      '留守　/　末班车',
      '女孩走到空椅子前坐下。天刚亮，值夜人回来了。\n「等很久了吧？」\n她往旁边挪了一点，把书包放到两人中间。\n「五分钟嘛。」',
    ],
    glass: [
      '回声　/　接通',
      '听筒穿过玻璃时，你听见他在另一端说。\n「麻烦你再等五分钟。我去接我女儿。」\n\n电话响了。你这才发现，自己一直坐在二号窗旁。',
    ],
    sign: [
      '替班　/　次日',
      '天亮后，值班簿上多了一份入职申请。你签了字。\n\n他们父女俩离开时经过你的柜台。女孩踮着脚，把一架纸飞机轻轻放在了电话旁边。',
    ],
    fly: [
      '放行　/　晴',
      '纸飞机没有撞上玻璃。它飞过跑道，越过一整座城市，落在一张课桌上。\n\n小女孩拿起铅笔，在第八行工工整整地写下今天。\n这回，她自己画了一张回家的地图。',
    ],
  }
  const paths = {
    start: ['call', 'plane'],
    call: ['yes', 'no'],
    plane: ['year', 'fly'],
    yes: ['wait', 'glass'],
    no: ['wait', 'sign'],
    year: ['glass', 'fly'],
  }
  const key = 'phase.night.v1'
  let state = { page: 'start', ends: [] }
  try {
    const old = JSON.parse(localStorage.getItem(key))
    if (old && Object.hasOwn(entries, old.page) && Array.isArray(old.ends))
      state = {
        page: old.page,
        ends: old.ends.filter((x) => Object.hasOwn(entries, x) && !paths[x]),
      }
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {}
  }
  let active = false
  const numbers = { wait: '05', glass: '02', sign: '07', fly: '08' }
  const lines = {
    wait: '她往旁边挪了一点，把书包放到两人中间。',
    glass: '电话响了。你一直坐在二号窗旁。',
    sign: '申请表上，你的名字还没有干。',
    fly: '这回，她自己画了一张回家的地图。',
  }
  function ticket(page) {
    const canvas = document.createElement('canvas')
    canvas.width = 1320
    canvas.height = 540
    const c = canvas.getContext('2d')
    const [name, arrival] = entries[page][0].split('　/　')
    const palette = {
      wait: '#a64f42',
      glass: '#495385',
      sign: '#356957',
      fly: '#795273',
    }
    const ink = palette[page]
    const paper = '#fff3db'
    c.fillStyle = paper
    c.beginPath()
    c.roundRect(0, 0, 1320, 540, 32)
    c.fill()
    c.fillStyle = ink
    c.fillRect(0, 38, 1320, 84)
    function label(text, x, y, size, color = ink, font = 'system-ui') {
      c.fillStyle = color
      c.font = 'bold ' + size + 'px ' + font
      c.fillText(text, x, y)
    }
    label('夜航   /   失物招领', 54, 94, 37, paper)
    label('H4NG3     •     AIRSIDE', 552, 92, 27, paper, 'monospace')
    label('登机联', 1065, 94, 35, paper)
    label('候机厅', 55, 232, 63)
    label('03', 280, 232, 43)
    c.fillStyle = ink
    c.fillRect(380, 212, 307, 3)
    c.beginPath()
    c.moveTo(675, 202)
    c.lineTo(699, 213)
    c.lineTo(675, 224)
    c.fill()
    label(arrival, 740, 232, 43)
    label(lines[page], 60, 325, 33, '#343043')
    label(
      'GATE      02       /       SEAT      ' + numbers[page] + 'A',
      60,
      430,
      29,
      ink,
      'monospace',
    )
    label(
      new Date().toLocaleDateString('zh-CN') + '    ·    当日有效，明日亦可。',
      60,
      490,
      23,
      ink,
    )
    label(name, 1040, 250, 72)
    label('03  /  ' + numbers[page], 1042, 321, 38, ink, 'monospace')
    c.fillStyle = ink
    for (let i = 0; i < 44; i++)
      c.fillRect(
        1038 + i * 5,
        372,
        ((i * i + Number(numbers[page]) + i) % 4) + 1,
        82,
      )
    c.strokeStyle = ink
    c.setLineDash([7, 10])
    c.lineWidth = 2
    c.beginPath()
    c.moveTo(954, 0)
    c.lineTo(954, 540)
    c.stroke()
    c.globalCompositeOperation = 'destination-out'
    for (const y of [0, 540]) {
      c.beginPath()
      c.arc(954, y, 22, 0, 2 * Math.PI)
      c.fill()
    }
    const link = document.createElement('a')
    link.download = '夜航-' + name + '.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }
  function show(page) {
    active = true
    state.page = page
    if (!paths[page] && !state.ends.includes(page)) state.ends.push(page)
    save()
    log.querySelectorAll('.phone-options').forEach((el) => el.remove())
    const [title, lines, choices] = entries[page]
    print(title, 'ok')
    const first = log.lastElementChild
    print(lines, 'transcript')
    const row = document.createElement('div')
    row.className = 'phone-options'
    const add = (text, command) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = text
      b.onclick = () => run(command)
      row.append(b)
    }
    if (choices)
      choices.forEach((label, i) => add(i + 1 + '  ' + label, String(i + 1)))
    else {
      const keep = document.createElement('button')
      keep.type = 'button'
      keep.className = 'keep-ticket'
      keep.textContent = '取走票根 ↓'
      keep.title = '保存为 PNG'
      keep.onclick = () => ticket(page)
      row.append(keep)
      add('再值一次班', 'lost new')
      add('翻值班簿', 'lost book')
    }
    log.append(row)
    log.scrollTop +=
      first.getBoundingClientRect().top - log.getBoundingClientRect().top
  }
  function command(cmd, arg) {
    if (cmd === 'lost') {
      if (arg === 'book') {
        print(
          state.ends.length
            ? state.ends.map((x) => '✦  ' + entries[x][0]).join('\n') +
                '\n输入 lost new 重新接班。'
            : '值班簿还是空的。输入 lost 接班。',
          'letter',
        )
        if (Object.keys(numbers).every((id) => state.ends.includes(id))) {
          print('封底夹着一页小学生的作文。', 'margin')
          print(
            '《我的爸爸》\n爸爸常常去接我。有时候他从去年出门，有时候从明年出门。\n每次去车站，妈妈都说，见了他你得装作不认识。因为有的爸爸还没有我。\n\n我问她，怎么才知道哪个是我们的。\n她说，你把书包放中间。会把它挪到脚边、怕你坐得挤的，那个就是。',
            'letter',
          )
        }
      } else if (arg && arg !== 'new')
        print('lost 继续　lost new 重新值班　lost book 看已收集的结局')
      else show(arg === 'new' ? 'start' : state.page)
      return true
    }
    if (active && paths[state.page] && ['1', '2'].includes(cmd) && !arg) {
      show(paths[state.page][Number(cmd) - 1])
      return true
    }
    return false
  }
  return command
}
