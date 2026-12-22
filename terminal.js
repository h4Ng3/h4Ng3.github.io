;(() => {
  const term = document.querySelector('#term'),
    log = term.querySelector('#log'),
    input = term.querySelector('#cmd')
  const memory = [],
    gifts = JSON.parse(term.dataset.gifts)
  let cursor = 0,
    buffer = '',
    signal = false,
    stat = false,
    tape = false,
    channel = 0
  let stacks = ['ADC', 'CAB', 'BAD', 'DCB', ''],
    undo = []
  function print(line = '', style = '') {
    const span = document.createElement('span')
    span.className = style
    span.textContent = line || ' '
    log.append(span)
    while (log.childElementCount > 120) log.firstChild.remove()
    log.scrollTop = log.scrollHeight
  }
  let store
  try {
    store = window['localStorage']
    store.setItem('phase.tty.probe', '1')
    store.removeItem('phase.tty.probe')
  } catch {
    store = {
      getItem(key) {
        return this[key] ?? null
      },
      setItem(key, value) {
        this[key] = String(value)
      },
    }
    print('浏览器未开启本地保存，离开页面后记录会消失。', 'margin')
  }
  const solved = (i) => store['ttySolved' + i] === 'yes'
  // This is an in-page fictional archive. None of these commands accesses the host.
  const notes = [
    '你来得真早！飞机还没落地，候机厅里已经有人在认领我的遗物了。\n我坐在二号窗旁，看见一个穿白衣服的女孩。她朝我挥手。我挥了回去。玻璃里的我却没有动。　——值夜人',
    '第五舱空了，秤上却还留着两个人的重量。\n他们说要替 Arcaea 收走所有痛苦。今天我照着值班簿，给女儿写了封信。写到称呼才发现，我只记得自己有个女儿。　——同一笔迹',
    '你来的那天，天亮得晚了六格。\n那六格里，一扇窗没有按时熄灭。我终于想起她的名字。原来那晚来认领遗物的人，是来领回我的。\n纸背有一行更小的字：爸，别把这张也交给他们。下一班飞机上，还有一个你。',
  ]
  const margins = [
    '票根边注 · 四份证词依次归第 1 至 4 个时隙的乘客保管。找到说谎的那份，再找它对应的航班。',
    '货签背面 · 静默记录仪随那趟航班到站。它还留在清点结束后唯一的空舱里。',
    '落款 · 第 03 号观测站 / 尚未发生的明天',
  ]
  function note(i) {
    if (!solved(i)) return print('这张纸条还没到。')
    const custom = typeof gifts[i - 1] === 'string' ? gifts[i - 1].trim() : ''
    print('纸条 0' + i + '\n' + (custom || notes[i - 1]), 'letter')
    print(margins[i - 1], 'margin')
  }
  let rewardStart
  function prize(i) {
    store['ttySolved' + i] = 'yes'
    print(
      '✓  FLAG 0' +
        i +
        (store instanceof Storage
          ? '  /  已记录在这个浏览器'
          : '  /  本次会话有效'),
      'ok',
    )
    rewardStart = log.lastElementChild
    note(i)
  }

  const master = '3162425364153264',
    surface = '2643125341264153'
  const reels = {
    A: '1732453671253462',
    B: '5623546312571263',
    C: '3456232547315724',
    D: '3652143265436271',
    E: '3127542135476531',
    F: '5432162534121732',
    G: '6174325463256471',
    H: '2643125341264153',
  }
  // The witness track is independent of the brightness and direction of the glass.
  const strips = {
    K: ['门铃', '雨棚', '站长，请把那些痛苦的记忆'],
    R: ['雨棚', '纸页', '送往白塔。等名单印完，'],
    E: ['纸页', '风铃', '再逐个删去他们的名字。'],
    M: ['风铃', '潮汐', '然后把剩下的碎片交还给光。'],
    A: ['潮汐', '落锁', '她会以为所有人都得救了。'],
    N: ['雨棚', '纸页', '还给失主。请翻到名单最后一页，'],
    V: ['纸页', '风铃', '把她的地址抄下来。'],
    L: ['风铃', '潮汐', '等她走出门，烧掉名单。'],
    S: ['潮汐', '落锁', '她不该知道自己也是失主。'],
    P: ['门铃', '雨棚', '站长，请把柜子里的信'],
  }
  const stamps = {
    K: '右袖 · 白灰',
    R: '右袖 · 白灰',
    E: '左袖 · 墨水',
    M: '右袖 · 白灰',
    A: '右袖 · 白灰',
    N: '左袖 · 墨水',
    V: '右袖 · 白灰',
    L: '左袖 · 墨水',
    S: '左袖 · 墨水',
    P: '左袖 · 墨水',
  }
  const stageKey = 'ttyReelV1'
  const storedStage = Number(store.getItem(stageKey))
  let scene =
    Number.isInteger(storedStage) &&
    storedStage >= 0 &&
    storedStage <= 5 &&
    store.getItem(stageKey) !== null
      ? storedStage
      : solved(3)
        ? 5
        : 0
  let offset = 0,
    cut = '',
    seen = new Set(),
    inspected = new Set()
  const workKey = 'phase.tty.work'
  try {
    const work = JSON.parse(store.getItem(workKey))
    if (work && work.scene === scene) {
      if (Number.isInteger(work.offset) && work.offset >= 0 && work.offset < 16)
        offset = work.offset
      if (Array.isArray(work.seen))
        seen = new Set(work.seen.filter((x) => /^(spaced)?I{1,3}$/.test(x)))
      if (Array.isArray(work.inspected))
        inspected = new Set(
          work.inspected.filter(
            (x) => typeof x === 'string' && Object.hasOwn(strips, x),
          ),
        )
      if (
        typeof work.cut === 'string' &&
        work.cut.length === 5 &&
        new Set(work.cut).size === 5 &&
        [...work.cut].every((x) => inspected.has(x))
      )
        cut = work.cut
    }
  } catch {}
  function rememberDesk() {
    try {
      store.setItem(
        workKey,
        JSON.stringify({
          scene,
          offset,
          cut,
          seen: [...seen],
          inspected: [...inspected],
        }),
      )
    } catch {}
  }
  const accessKey = 'phase.tty.access'
  let discovered = solved(1) || store.getItem(accessKey) === 'yes'
  function connect() {
    discovered = true
    try {
      store.setItem(accessKey, 'yes')
    } catch {}
    channel = solved(2) ? 3 : solved(1) ? 2 : 1
    if (channel === 1) return challenge()
    if (channel === 2) {
      restoreCargo()
      note(1)
      return rules()
    }
    replay()
    if (scene === 3 && inspected.size)
      print(
        '已看底片　' + [...inspected].join(' ') + (cut ? '　试拼　' + cut : ''),
        'margin',
      )
    if (scene === 4 && seen.size)
      print(
        '已试投　' + [...seen].filter((x) => !x.startsWith('spaced')).join(' '),
        'margin',
      )
  }
  function save(n) {
    scene = n
    store[stageKey] = String(n)
  }
  const rotor = (s, n) => s.slice((16 - n) % 16) + s.slice(0, (16 - n) % 16)
  function plot(rows) {
    print('', 'film')
    const chart = log.lastElementChild
    chart.replaceChildren()
    for (const [label, data] of [
      ['格', Array.from({ length: 16 }, (_, i) => i + 1)],
      ...rows,
    ]) {
      const row = document.createElement('div')
      const title = document.createElement('b')
      title.textContent = label
      row.append(title)
      for (const val of data) {
        const cell = document.createElement('i')
        if (label === '格' || label === '差异') cell.textContent = val
        else {
          cell.style.setProperty('--h', Number(val) * 12 + '%')
          cell.className = 'bar'
          cell.title = '高度 ' + val
          cell.textContent = val
        }
        row.append(cell)
      }
      chart.append(row)
    }
    log.scrollTop = log.scrollHeight
  }
  function scope() {
    const top = rotor(master, offset)
    print('基准已向右移动 ' + offset + ' 格　/　表盘循环', 'margin')
    plot([
      ['基准', top],
      ['底片', surface],
      ['差异', [...top].map((x, i) => (x === surface[i] ? '·' : '╳'))],
    ])
    print(
      'shift N 设定基准向右平移的总格数。digits 看数值。\n底片固定不动。正常位置高度应相等，╳ 表示不相等。调到只剩连续六个 ╳，那就是被改写的部分。\n用 lift 起点 终点 取出这六格，首尾都算，从 1 数起。',
    )
  }
  function atlas() {
    const shard = surface.slice(5, 11)
    plot([
      ['切片', shard],
      ...Object.entries(reels).filter(([id]) => id !== 'H'),
    ])
    print(
      '切片来自 A 至 G 中的某一卷，连续六格。伪造者从背面翻印，左右顺序反了，亮度也统一调高或调低了若干级。\n例如原片 1 3 2，翻过来是 2 3 1，整体加一级就是 3 4 2。\ndigits 字母 查看单卷。用 mark 卷号 起点 终点 指认原片，按原片从左往右报数。',
    )
  }
  function bench() {
    print('剪辑台　/　白塔听证会　　五张连拍照片被拆成了十条字幕。', 'ok')
    print(
      '两人在同一时间各念了一份五句的稿子。每个时间点有两张照片，每张只拍到一只手、窗外景物和一句字幕。用 view 字母 查看一张，例如 view A。',
    )
    print(
      '值夜人：我要找下令删去名字的那个人。整段从门铃到落锁，邻接处景物必须吻合。有人把两份稿子各撕走一条，互换了袖口标签。找回五句原话。',
    )
    print(
      '底片索引　' +
        Object.keys(strips).sort().join(' ') +
        '\nsplice 五个字母 试拼；proof 查验；logbook 看当晚的值班记录。',
    )
  }
  function routeDesk() {
    print('白塔的更正单　/　无人签名', 'ok')
    print(
      '删除名字的命令是给白塔的。控制台却要求把它再广播一次。\n三条线路只标着 I、II、III。收件人有时会用两个词署名。用 trial 线路 姓名 模拟投递，例如 trial I sora。所有试投只改副本，随时可重试。\n要求逐条测试三路，找出会清空姓名和会截断内容的线路。要让截断实际发生一次，才能交卷。\n值班簿：既要让失主保有名字，也要让光看见原件。只有一条线同时办得到。用 route 线路 交卷。',
    )
  }
  function replay() {
    if (scene < 5)
      print(
        '白塔档案　' + (scene + 1) + ' / 5　·　guide 详细说明　hint 提示',
        'margin',
      )
    if (scene === 0) {
      print('III　/　不存在的到站广播', 'ok')
      print(
        '清单上写着「世界修复完成，失踪人数 0」。签收栏却只有一枚湿漉漉的手印。\n纸条的边角各压着半行字。note 1 / note 2 取回纸条，case 调出旧案。输入 mount 航班 舱号 接入记录仪。\nreplay 回看当前步骤，hint 提示，rewind 从本案开头重来。',
      )
    } else if (scene === 1) scope()
    else if (scene === 2) atlas()
    else if (scene === 3) bench()
    else if (scene === 4) routeDesk()
    else {
      note(3)
      print('记录已封存。rewind 可重查，纸条仍会保留。')
    }
  }
  function archive(cmd, args, arg) {
    if (cmd === 'replay') return replay()
    if (cmd === 'guide' || cmd === 'help') {
      print(
        'III　白塔档案　·　' +
          [
            '01 / 05 接线',
            '02 / 05 校准',
            '03 / 05 溯源',
            '04 / 05 拼片',
            '05 / 05 试投',
            '已封存',
          ][scene],
        'ok',
      )
      print(
        [
          '先看 note 1、note 2 和 case。第一张指向一个航班字母，第二张指向一个舱号。\n格式示例　mount A 1。输入顺序不是上一题的移动顺序。',
          '共 16 格，按表头从左向右数。shift 1 把最右的一格移到第一格；shift 0 复位，每次都以原基准为起点。\n切取示例　lift 2 7。digits 显示每格高度。',
          '只比较连续六格，不可跨卷或首尾相接。方向要反过来，亮度的改变量可以为负，每格必须相同。\n例　digits B，然后 mark B 2 7。第二个数字始终大于第一个。',
          'logbook 查两个人的特征。view A 看字幕与左右景物。对每段，右侧景物必须等于下一段左侧景物。每个时刻二选一，只有一个时刻的两张标签互换了。\n用 splice ABCDE 预览五条已看过的字幕，再用 proof 核对。拼错直接重新 splice。',
          '输入 trial I blue moon 可以检查两个词是否都保留。I、II、III 都要试，即使回执说成功也要核对原文。\n用 route 加罗马数字提交。错误只回滚模拟，不丢失证据。',
          'note 1、note 2、note 3 可重读纸条。rewind 只重置第三题的调查步骤，已获得的纸条保留。',
        ][scene],
      )
      return print('replay 看现场　hint 看提示　clear 清屏　case 看旧案')
    }
    if (cmd === 'case') {
      challenge(true)
      print(
        '结案顺序　F H C D A E G B\n货舱　1 AAA / 2 BBB / 3 CCC / 4 DDD / 5 空',
      )
      return
    }
    if (cmd === 'rewind') {
      offset = 0
      cut = ''
      seen.clear()
      inspected.clear()
      save(0)
      return replay()
    }
    if (cmd === 'hint')
      return print(
        [
          '先找假证言的序号。它指向的时隙和证言里的两个航班无关。',
          '首尾相接。先盯住基准最右边的三个刻度，试着在底片开头找到它们。',
          '把切片倒着读，再比较相邻两格升了多少、降了多少。注意相似的假片。',
          '白灰属于下令的人。两份稿子在同一张照片上交换了标签。先确定提到删名的那一格，再沿两边找白灰。',
          '用带空格的姓名做测试。核对两个收件人的内容，尤其注意空格之后。',
          '纸条都在这里了。',
        ][scene],
      )
    if (scene === 0 && cmd === 'mount') {
      if (arg !== 'h 5') return print('这组航班与货舱没有共同的交接记录。')
      save(1)
      return replay()
    }
    if (scene === 1) {
      if (cmd === 'shift' && /^(?:[0-9]|1[0-5])$/.test(arg)) {
        offset = +arg
        return scope()
      }
      if (cmd === 'digits')
        return print(
          '基准 ' + rotor(master, offset) + '\n底片 ' + surface,
          'scope',
        )
      if (cmd === 'lift') {
        const top = rotor(master, offset)
        const mismatch = [...top].flatMap((n, j) =>
          n === surface[j] ? [] : [j + 1],
        )
        if (mismatch.length !== 6 || arg !== mismatch[0] + ' ' + mismatch[5])
          return print('有残影。切口必须刚好包住全部六格。')
        save(2)
        return replay()
      }
    }
    if (scene === 2) {
      const key = args[0]?.toUpperCase()
      if (cmd === 'digits' && Object.hasOwn(reels, key))
        return print(key + '  ' + reels[key], 'scope')
      if (cmd === 'mark') {
        const start = +args[1],
          end = +args[2]
        if (
          args.length !== 3 ||
          !Object.hasOwn(reels, key) ||
          key === 'H' ||
          !Number.isInteger(start) ||
          start < 1 ||
          end > 16 ||
          end - start !== 5
        )
          return print('格式　mark A 1 6')
        const src = [...reels[key].slice(start - 1, end)].reverse()
        if (new Set(src.map((x, i) => x - surface[5 + i])).size !== 1)
          return print('翻印后亮度差不一致。')
        save(3)
        return replay()
      }
    }
    if (scene === 3) {
      if (cmd === 'logbook')
        return print(
          '白塔工地刚散工，签发人右袖沾满白灰。另一人用左手誊写，袖口蹭上蓝墨。\n照片按同一扇窗外的景物排次序。两个袖口标签在同一格被对调。',
        )
      if (cmd === 'view' && Object.hasOwn(strips, arg.toUpperCase())) {
        const k = arg.toUpperCase(),
          [a, b, line] = strips[k]
        inspected.add(k)
        return print(
          k + '　' + a + ' → ' + b + '　' + stamps[k] + '\n「' + line + '」',
        )
      }
      if (cmd === 'splice') {
        const ids = [...arg.toUpperCase().replace(/\s/g, '')]
        if (
          new Set(ids).size !== 5 ||
          ids.length !== 5 ||
          ids.some((k) => !Object.hasOwn(strips, k))
        )
          return print('需要五条不同的字幕。')
        if (ids.some((k) => !inspected.has(k)))
          return print('存在未查看的底片。先用 view 检查。')
        cut = ids.join('')
        return print(
          ids.map((k) => strips[k][2]).join('') +
            '\n' +
            ids.map((k) => stamps[k][0]).join('　'),
          'letter',
        )
      }
      if (cmd === 'proof') {
        if (!cut) return print('请先试拼。')
        const ids = [...cut]
        if (
          strips[ids[0]][0] !== '门铃' ||
          strips[ids[4]][1] !== '落锁' ||
          ids.slice(1).some((k, i) => strips[ids[i]][1] !== strips[k][0])
        )
          return print('窗外的景物跳帧了。')
        if (
          ids.filter((k) => stamps[k][0] === '左').length !== 1 ||
          !ids.includes('E')
        )
          return print('无法同时证明签发人身份和删名命令。')
        save(4)
        return replay()
      }
    }
    if (scene === 4) {
      const wire = args[0]?.toUpperCase()
      if (
        cmd === 'trial' &&
        ['I', 'II', 'III'].includes(wire) &&
        args.length >= 2
      ) {
        const word = args.slice(1).join(' ')
        seen.add(wire)
        if (word.includes(' ')) seen.add('spaced' + wire)
        const record = wire === 'I' ? '[空白]' : word
        const copy = wire === 'III' ? word.split(' ')[0] : word

        return print(
          '回执 ' +
            wire +
            '　投递成功\n失主姓名 「' +
            record +
            '」\n光的副本 「' +
            copy +
            '」',
        )
      }
      if (cmd === 'route') {
        if (
          !['I', 'II', 'III'].every((w) => seen.has(w)) ||
          !seen.has('spacedIII')
        )
          return print(
            '复核不足。先试完三条线路，再用带空格的双段姓名检查疑似线路。',
          )
        if (arg.toUpperCase() !== 'II')
          return print('干预失败。模拟已回滚，核对两栏的完整内容。')
        save(5)
        prize(3)
        print('信号已停止。note 1 / 2 / 3 可重读，rewind 可重查。')
        return
      }
    }
    print('这台记录仪没有响应。replay 重显当前步骤，hint 取一条提示。')
  }

  function challenge(old = false) {
    print('I   /   乱序的航班', 'ok')
    print(
      '候机厅的钟停了，八趟航班的到站表被水泡花了。你要恢复它们从早到晚的顺序。',
    )
    print(
      'A 到 H 各出现一次，最早是第 1 格，最晚第 8 格。调度台保留下来的记录全部可信。',
    )
    print(
      '  C 比 F 晚 2 格　　A 比 H 晚 3 格\n  D 和 B 的编号相差 4，先后未知\n  E 和 C 的编号之和为 9',
      'scope',
    )
    print(
      '另外有四份证言，恰好一份是假的。\n  ① G 比 A 晚　　② B 比 D 早\n  ③ H 在第 2 格　④ F 比 E 早',
    )
    if (!old) {
      print(
        '提交　order 后跟八个字母，例如 order ABCDEFGH。\nguide 查看例子　hint 获取提示　replay 重读题目',
        'margin',
      )
      timetable()
    }
  }
  function timetable() {
    log.querySelectorAll('.timetable').forEach((node) => node.remove())
    const alphabet = 'ABCDEFGH'
    const key = 'phase.tty.schedule'
    const saved = store.getItem(key) || ''
    let sequence =
      /^[A-H]{8}$/.test(saved) && new Set(saved).size === 8
        ? [...saved]
        : [...alphabet]
    const desk = document.createElement('div')
    desk.className = 'timetable'
    const caption = document.createElement('div')
    caption.textContent = '点两格交换航班，排好后再提交。'
    const list = document.createElement('div')
    let selected = -1
    function repaint() {
      Array.from(list.children).forEach((node, i) => {
        node.textContent = sequence[i]
        node.setAttribute(
          'aria-label',
          '时隙 ' + (i + 1) + ' 航班 ' + sequence[i],
        )
        node.setAttribute('aria-pressed', selected === i)
      })
    }
    for (let i = 0; i < 8; i++) {
      const keycap = document.createElement('button')
      keycap.type = 'button'
      keycap.dataset.hour = i + 1
      keycap.onclick = () => {
        if (selected === -1) selected = i
        else {
          const from = selected
          selected = -1
          ;[sequence[from], sequence[i]] = [sequence[i], sequence[from]]
          try {
            store.setItem(key, sequence.join(''))
          } catch {}
        }
        repaint()
      }
      list.append(keycap)
    }
    repaint()
    const submit = document.createElement('button')
    submit.textContent = '提交排班 ↵'
    submit.onclick = () => run('order ' + sequence.join(''))
    desk.append(caption, list, submit)
    log.append(desk)
  }
  function board() {
    log.querySelectorAll('.bays').forEach((el) => el.remove())
    print(
      '步数  ' + undo.length + ' / 16　·　先选起点，再选终点。顶部为舱口。',
      'margin',
    )
    const bays = document.createElement('div')
    bays.className = 'bays'
    const colors = { A: '#ffcca1', B: '#a0edd1', C: '#b7c9ff', D: '#f1bbf9' }
    let from = null
    stacks.forEach((stack, i) => {
      const bay = document.createElement('button')
      bay.type = 'button'
      bay.setAttribute(
        'aria-label',
        i + 1 + ' 号舱，自底向上 ' + (stack || '空'),
      )
      bay.setAttribute('aria-pressed', 'false')
      for (const letter of [...stack.padEnd(3, '·')].reverse()) {
        const item = document.createElement('b')
        item.textContent = letter
        if (colors[letter]) item.style.setProperty('--tag', colors[letter])
        bay.append(item)
      }
      bay.append(String(i + 1))
      bay.onclick = () => {
        if (channel !== 2) return
        if (!from) {
          if (!stack) return
          from = bay
          bay.setAttribute('aria-pressed', 'true')
          return
        }
        const source = from
        from = null
        source.setAttribute('aria-pressed', 'false')
        if (source !== bay)
          run(
            'move ' + (Array.from(bays.children).indexOf(source) + 1) + (i + 1),
          )
      }
      bays.append(bay)
    })
    log.append(bays)
    log.scrollTop = log.scrollHeight
  }
  function rules() {
    print('II   /   失重货舱', 'ok')
    print(
      '到站的货箱混在了一起。五个舱各有三个位置，A、B、C、D 各有三箱。每列为一个货舱，上面是舱口，· 表示空位。',
    )
    print(
      '每步只能取出最上面的一箱。目标舱要有空位，并且要么是空舱，要么最上面一箱的字母相同。',
    )
    print(
      '目标　1 AAA　2 BBB　3 CCC　4 DDD　5 空\n舱号固定，最多 16 步。',
      'scope',
    )
    board()
    print(
      'move 25 表示从 2 号舱移一箱到 5 号舱。多步用空格隔开。达成目标自动结算。\nboard 查看　undo 撤一步　reset 重置\nguide 示例　hint 提示　note 1 重读纸条',
      'margin',
    )
  }
  function solve(order) {
    if (!/^[a-h]{8}$/.test(order) || new Set(order).size !== 8)
      return print('每个字母恰好出现一次。')
    const n = (c) => order.indexOf(c) + 1
    const valid =
      n('c') === n('f') + 2 &&
      n('a') === n('h') + 3 &&
      Math.abs(n('d') - n('b')) === 4 &&
      n('e') + n('c') === 9
    const witness = [
      n('g') > n('a'),
      n('b') < n('d'),
      n('h') === 2,
      n('f') < n('e'),
    ]
    if (!valid || witness.filter(Boolean).length !== 3)
      return print('与记录不符。')
    log
      .querySelectorAll('.timetable button')
      .forEach((b) => (b.disabled = true))
    prize(1)
    channel = 2
    rules()
  }
  function move(steps) {
    if (!steps.length || steps.some((t) => !/^[1-5]{2}$/.test(t)))
      return print('格式  move 25 45')
    const copy = [...stacks],
      changes = []
    for (const s of steps) {
      const a = +s[0] - 1,
        b = +s[1] - 1,
        c = copy[a].slice(-1)
      if (
        undo.length + changes.length >= 16 ||
        a === b ||
        !c ||
        copy[b].length === 3 ||
        (copy[b] && !copy[b].endsWith(c))
      )
        return print('在 ' + s + ' 处无法移动，整条指令已撤销。')
      changes.push([...copy])
      copy[a] = copy[a].slice(0, -1)
      copy[b] += c
    }
    stacks = copy
    undo.push(...changes)
    board()
    if (stacks.join('/') === 'AAA/BBB/CCC/DDD/') {
      log.querySelectorAll('.bays button').forEach((el) => (el.disabled = true))
      prize(2)
      channel = 3
      replay()
    }
  }
  function run(command) {
    const original = input.value
    input.value = command
    term.querySelector('form').requestSubmit()
    input.value = original
    if (!matchMedia('(pointer:coarse)').matches)
      input.focus({ preventScroll: true })
  }
  const night = window.nightDesk(term, print, run)
  const pad = term.querySelector('#tty-pad'),
    scratch = pad.querySelector('textarea')
  const padKey = 'phase.tty.scratch'
  try {
    scratch.value = store.getItem(padKey) || ''
  } catch {}
  scratch.oninput = () => {
    try {
      store.setItem(padKey, scratch.value)
    } catch {
      pad.querySelector('label').textContent = '便笺 · 本次会话有效'
    }
  }
  function togglePad() {
    pad.hidden = !pad.hidden
    term.classList.toggle('writing', !pad.hidden)
    if (!pad.hidden) scratch.focus()
    else input.focus()
  }
  pad.querySelector('button').onclick = togglePad
  const tools = term.querySelector('#tty-actions')
  function actions() {
    tools.replaceChildren()
    const keys =
      channel === 2
        ? ['board', 'undo']
        : channel === 1
          ? ['board']
          : channel
            ? ['replay']
            : ['help', 'ls', 'lost', ...(discovered ? ['resume'] : [])]
    for (const key of [
      ...keys,
      ...(channel ? ['exit'] : []),
      'memo',
      'clear',
    ]) {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent =
        {
          exit: '离开',
          resume: '续查',
          memo: '便笺',
          clear: '清屏',
          lost: '失物招领',
          undo: '撤回',
          board: channel === 1 ? '排班' : '货舱',
          replay: '重读',
        }[key] || key
      b.title = key
      b.onclick = key === 'memo' ? togglePad : () => run(key)
      tools.append(b)
    }
  }
  function commands() {
    const plain = [
      'ls',
      'stat',
      'cat',
      'date',
      'whoami',
      'help',
      'clear',
      'memo',
      'history',
    ]
    const stages = [
      ['mount'],
      ['shift', 'digits', 'lift'],
      ['digits', 'mark'],
      ['logbook', 'view', 'splice', 'proof'],
      ['trial', 'route'],
      ['rewind'],
    ]
    if (!channel)
      return [
        ...plain,
        'lost',
        ...(discovered ? ['resume'] : []),
        ...(stat && tape ? ['tune'] : []),
      ]
    return [
      ...plain,
      'exit',
      'guide',
      'hint',
      'replay',
      ...(solved(1) ? ['papers', 'note'] : []),
      ...(channel === 1
        ? ['order', 'board']
        : channel === 2
          ? ['move', 'board', 'reset', 'undo']
          : ['case', ...stages[scene]]),
    ]
  }
  function complete(e) {
    const raw = input.value.toLowerCase()
    if (!raw || e.shiftKey || input.selectionStart !== raw.length) return
    const names = ['about.txt', 'notes.txt', ...(signal ? ['.side-b'] : [])]
    const pool = [
      ...commands(),
      ...names.flatMap((name) => ['cat ' + name, 'stat ' + name]),
    ]
    const hits = pool.filter((c) => c.startsWith(raw))
    if (!hits.length || input.dataset.lastTab === raw) return
    input.dataset.lastTab = raw
    e.preventDefault()
    if (hits.length === 1 || hits.includes(raw))
      input.value = (hits.includes(raw) ? raw : hits[0]) + ' '
    else {
      let prefix = hits[0]
      while (!hits.every((h) => h.startsWith(prefix)))
        prefix = prefix.slice(0, -1)
      input.value = prefix
      print(hits.join('   '), 'margin')
    }
  }
  const cargoKey = 'phase.tty.cargo'
  function rememberCargo() {
    try {
      store.setItem(cargoKey, JSON.stringify([...undo, stacks]))
    } catch {}
  }
  function restoreCargo() {
    try {
      const saved = JSON.parse(store.getItem(cargoKey))
      if (!Array.isArray(saved) || !saved.length || saved.length > 17) return
      if (
        !saved.every(
          (row) =>
            Array.isArray(row) &&
            row.length === 5 &&
            row.every(
              (x) => typeof x === 'string' && /^[ABCD]{0,3}$/.test(x),
            ) &&
            [...row.join('')].sort().join('') === 'AAABBBCCCDDD',
        )
      )
        return
      stacks = saved.pop()
      undo = saved
    } catch {}
  }
  function dispatch(line) {
    const [cmd, ...args] = line.toLowerCase().split(/\s+/)
    const arg = args.join(' ')
    if (!channel && discovered && cmd === 'resume') return connect()
    if (channel && cmd === 'exit') {
      channel = 0
      term.classList.remove('in-case')
      term.querySelector('.termTop small').textContent = 'TTY 03'
      log.replaceChildren()
      return print('已回到候机厅。输入 resume 可继续调查。', 'margin')
    }
    if (cmd === 'memo') return togglePad()
    if (cmd === 'history')
      return print(
        memory
          .slice(0, -1)
          .map((entry, i) => i + 1 + '  ' + entry)
          .join('\n') || '还没有输入记录。',
        'margin',
      )
    if (!channel && night(cmd, arg)) return
    if (cmd === 'clear') {
      log.replaceChildren()
      return
    }
    if (channel && cmd === 'papers') {
      for (const i of [1, 2, 3]) if (solved(i)) note(i)
      return
    }
    if (channel && cmd === 'note') {
      if (!/^[123]$/.test(arg))
        return print('用 note 加纸条编号，例如 note 1。')
      return note(+arg)
    }
    if (channel === 3 && !['ls', 'date', 'whoami', 'cat', 'stat'].includes(cmd))
      return archive(cmd, args, arg)
    if (channel && (cmd === 'guide' || cmd === 'help')) {
      print(
        channel === 1
          ? '先把时隙写成 1 2 3 4 5 6 7 8。假设 F 在 3，C 就在 5，中间隔一格。先按四条调度记录排除不合适的排列，再数四份证言中有多少成立。三真一假才可以交卷。\n不用单独提交说谎者，但请记住它的序号。'
          : '从舱底往上读，假设 1 号舱是 AB·，2 号是 CB·。move 12 会得到 A·· 和 CBB。一次只能拿一个，不能越过上层的 B 去拿 A。\nmove 12 23 连走两步。只要其中一步不合法，整条指令都不生效。undo 每次只撤一步。',
      )
      return print('replay 重读题面　hint 获取提示　clear 清屏，不丢进度。')
    }
    if (channel && cmd === 'hint')
      return print(
        channel === 1
          ? '先枚举 F 和 C，再由和为 9 定下 E。四份证言要留到最后检验。'
          : '刚开始只有第五舱能收货。看看哪一对舱口字母相同，能一起暂存。之后要尽快腾空一整舱。',
      )
    if (cmd === 'help')
      return print(
        'ls           目录\ncat 文件名   读文件\nstat 文件名  文件信息\nwhoami       当前身份\ndate         本地时间\nlost         失物招领 · 输入 1 或 2 做选择\nmemo         打开或收起便笺\nhistory      本次输入记录\nclear        清屏\nTab 补全　↑ ↓ 翻历史　Ctrl+L 清屏　Ctrl+U 删到行首',
      )
    if (cmd === 'date') return print(new Date().toLocaleString('zh-CN'))
    if (cmd === 'whoami') return print('guest   /   只读会话')
    if (cmd === 'ls') {
      if (arg === '-a' || arg === '-la' || arg === '-al') signal = true
      return print(
        'about.txt    notes.txt' +
          (arg.includes('a') && signal ? '    .side-b' : ''),
      )
    }
    if (cmd === 'cat' && arg === 'about.txt')
      return print('h4Ng3\n逆向、CTF，偶尔写点代码。')
    if (cmd === 'cat' && arg === 'notes.txt')
      return print(
        '文章  ' +
          term.dataset.count +
          ' 篇\n上次校时有三路信号。记录比目录多一份。',
      )
    if (cmd === 'stat' && ['notes.txt', 'about.txt'].includes(arg))
      return print(
        arg +
          '  r--   ' +
          (arg === 'notes.txt' ? '3 entries / 2 listed' : '1 entry'),
      )
    if (signal && arg === '.side-b') {
      if (cmd === 'stat') {
        stat = true
        return print(
          'reel 03   /  marker − 00:37\nread head  MMSS    ·    tune <head>',
        )
      }
      if (cmd === 'cat') {
        tape = true
        return print(
          '01    09:58\n02    05:15\n03    08:12\nmarker 为分:秒。偏移量在文件信息里。',
        )
      }
    }
    if (cmd === 'tune' && stat && tape) {
      if (arg !== String(8 - 1).padStart(2, '0') + String(60 + 12 - 37))
        return print('…沙沙…')
      return connect()
    }
    if (channel === 1 && cmd === 'board') return timetable()
    if (channel === 1 && cmd === 'order') return solve(arg.replace(/\s/g, ''))
    if (channel && cmd === 'replay')
      return channel === 1 ? challenge() : rules()
    if (channel === 2) {
      if (cmd === 'move') return move(args)
      if (cmd === 'board') return board()
      if (cmd === 'reset') {
        stacks = ['ADC', 'CAB', 'BAD', 'DCB', '']
        undo = []
        return board()
      }
      if (cmd === 'undo') {
        if (undo.length) stacks = undo.pop()
        return board()
      }
    }
    print(
      channel
        ? '没有这个操作。guide 查看例子，replay 重读题面。'
        : '没有这条记录。输入 help 查看可用指令。',
    )
  }
  input.addEventListener('input', () => delete input.dataset.lastTab)
  input.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Tab') return complete(e)
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault()
      log.replaceChildren()
      return
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'u') {
      e.preventDefault()
      input.setRangeText('', 0, input.selectionEnd, 'start')
      return
    }
    if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    if (cursor === memory.length) buffer = input.value
    cursor = Math.max(
      0,
      Math.min(memory.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)),
    )
    input.value = cursor === memory.length ? buffer : memory[cursor]
    input.setSelectionRange(input.value.length, input.value.length)
  }
  const more = document.createElement('button')
  more.type = 'button'
  more.className = 'tty-more'
  more.hidden = true
  more.textContent = '向下阅读 ↓'
  log.after(more)
  more.onclick = () =>
    log.scrollBy({ top: log.clientHeight * 0.8, behavior: 'instant' })
  const indicate = () => {
    more.hidden =
      !channel || log.scrollHeight - log.scrollTop - log.clientHeight < 5
  }
  log.addEventListener('scroll', indicate)
  new ResizeObserver(indicate).observe(log)
  term.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    delete input.dataset.lastTab
    const line = input.value.trim()
    if (!line) return
    input.value = ''
    buffer = ''
    if (memory.length === 50) memory.shift()
    memory.push(line)
    cursor = memory.length
    print('$ ' + line, 'prompt')
    const prompt = log.lastElementChild
    rewardStart = null
    const initialChannel = channel,
      wasCargo = channel === 2
    dispatch(line)
    if (channel === 3) rememberDesk()
    if (wasCargo && channel === 2) rememberCargo()
    if (initialChannel !== channel) actions()
    if (channel) {
      term.classList.add('in-case')
      log.querySelectorAll('.phone-options').forEach((el) => el.remove())
      const top = term.querySelector('.termTop small')
      top.replaceChildren(['', 'I', 'II', 'III'][channel] + '　')
      for (const [key, text] of [
        ['replay', '题面'],
        ['guide', '说明'],
        ['hint', '提示'],
        ...(solved(1) ? [['papers', '纸条']] : []),
      ]) {
        const button = document.createElement('button')
        button.textContent = text
        button.title = key
        button.onclick = () => {
          run(key)
        }
        top.append(button)
      }
      const start = rewardStart || prompt.nextElementSibling
      if (start)
        log.scrollTop +=
          start.getBoundingClientRect().top - log.getBoundingClientRect().top
      indicate()
    }
  }
  actions()
  print('值夜人不在。柜台下面的电话响了两声。')
  print('lost  代个班　　help  查看指令', 'margin')
})()
