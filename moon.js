;(() => {
  const $ = (s) => document.querySelector(s)
  const story = [
    [
      '初醒 · Eternal Core',
      '我刚醒的时候，四周全是蝴蝶。我还特意去找牵着它们的线呢。后来有一只停得够近，我才发现……它的翅膀里，有一整片海。',
      '玻璃里怎么会有海？',
    ],
    [
      '好日子',
      '那是别人的记忆。有人在海边笑，有人在等一个久别的人回家。我追着那些碎片走了好远。奇怪吧？我连自己要回哪儿都不知道。',
      '你也会难过吗？',
    ],
    [
      '白色的天空 · Luminous Sky',
      '一开始不会。后来，再看见有人重逢，我已经分不清他们在笑，还是上一片玻璃里的人在笑。头顶的光越来越厚。我连抬手去碰它的念头都没了。',
      '你是怎么醒过来的？',
    ],
    [
      '裂缝 · Fracture Ray',
      '白茫茫的一片里，忽然有了一点红。真刺眼啊。可我偏偏想再看它一眼。我伸出手，那片密不透风的天空裂开了。我终于又想知道，明天会发生什么。',
      '后来遇见了谁？',
    ],
    [
      '另一个人',
      '一个穿黑衣服的女孩。你大概知道她叫对立。那时候我只觉得，太好了，终于有个人能和我说话了。我没想过，跟了她一路的那些玻璃，给她看过什么。',
      '她看见的和你不同？',
    ],
    [
      '两种记忆',
      '我伸手就能碰到的幸福，她找了那么久都找不到。灾难、离别、死去的人……我以为，把我的碎片也给她看看就好了。现在想想，我连她想不想看都没问过。',
      '她接受了吗？',
    ],
    [
      '风暴 · Black Fate',
      '她朝我伸手的时候，我还在盼她肯留下。直到胸口那片玻璃烧起来。我记得自己在想，怎么会这么疼？然后我才明白，我有多想活下去。',
      '钟为什么停了？',
    ],
    [
      '宿命 · Final Verdict',
      '她的手离我那么近。七种颜色散开，连时间也停了。我有空去想，等它重新走动，只把她推远一点，行不行？……你看，我到现在还在想这件事。',
      '时间又开始走了。',
    ],
    [
      '大教堂 · Testify',
      '是我杀了对立。等我回过神来，我还扶着她。手臂上落了几滴温热的东西，我低下头，才知道自己在哭。',
      '你想对她说什么？',
    ],
    [
      '空位 · Loveless Dress',
      '我想问问她，第一次见面那天，她到底希望我做什么。让我闭嘴？让我走开？哪一样都好。可我坐了好久，也没有人来打断我。',
      '还能找回她吗？',
    ],
    [
      '钟摆 · Last',
      '我能碰到这个世界最深的地方。可如果我把维系这里的一切都拿来救她，那些也在这里醒过来的人呢？……要是换作你，你会伸手吗？',
    ],
    [
      '拒绝命运 · One Last Dream',
      '我去找她的记忆。连那些让我害怕的、曾被我推开的痛苦，我也一片一片去找。可最深的绝望，还有我们初次相遇的那一刻，我没能一起带回来。',
      '代价是什么？',
    ],
    [
      '灰色的世界',
      '我用尽了这个世界的力量。光从四面八方涌来，最后一点也落进她身体里。四周全灰了。等了好久，我才敢靠近，去听她有没有呼吸。',
      '她醒来了吗？',
    ],
    [
      '同行 · One Last Dream',
      '嗯。她听不懂我为什么一直道歉，却还是抱住了我。起初是她牵着我走。走着走着，我们就不用再等对方了。……我很喜欢那一小段路。',
    ],
    [
      '接受 Arcaea · A Perfect Wish',
      '我没有把那只手伸下去。世界收走了她的身体，抹掉地上的血，白色重新铺到天边。这里的人都得到了幸福。只有我还记得，那片白色底下曾经有什么。',
      '那你呢？',
    ],
    [
      '长明 · A Perfect Wish',
      '我留在高处，看那些记忆安安静静地漂着。偶尔，我还会从头看一遍。你问我要看多久？……这里的钟走得很准。只是它再也不必等谁了。',
    ],
    [
      '另一种可能 · Zero',
      '如果那片白色一直没有裂开呢？也许我会就那样坐着，披着洁白的头纱，任那些美好的记忆覆过我。连自己还想从那里出来，都会忘掉。',
      '回到那一点红。',
    ],
  ]
  // Optional original conversations, separate from the main reading order.
  const asides = {
    0: [
      '你还记得那片海吗？',
      '记得。浪快要碰到一个孩子的鞋尖了。每次我把玻璃翻回来，浪就退到老远的地方。后来我才发觉，我一直在等那双鞋弄湿。',
    ],
    1: [
      '你想过回家吗？',
      '想过呀。我甚至想好了，进门的时候要说「我回来啦」。可等我试着在心里说一遍，屋里好安静。我不知道该给谁留出接话的那一拍。',
    ],
    3: [
      '为什么偏偏是红色？',
      '因为我不喜欢它。……听起来很傻吧？我已经很久没有不喜欢过什么了。能说出一句「讨厌」，我才知道，看着那些玻璃的我还在。',
    ],
    4: [
      '她是怎样的人？',
      '你看，我差一点又要说「她很孤单」了。那天看见人影，急着跑过去、怕她一眨眼就消失的，明明是我。',
    ],
    5: [
      '你想把幸福分给她？',
      '要是我把那片海递过去，她看见的却是淹死在里面的人呢？我那时觉得同一片玻璃，两个人凑近些，就能看见一样的东西。',
    ],
    6: [
      '你恨过她吗？',
      '疼得厉害的时候，我想让她也尝一尝。只那么一瞬。可后来每次想起她，我总会想，她在这样的「一瞬」里住了多久？',
    ],
    7: [
      '能让钟再停一会儿吗？',
      '好。\n……\n你知道吗，停住时间最可怕的地方，是我可以把一句话想上一千遍，她却连一个字也来不及回答。',
    ],
    8: [
      '如果把时间拨回去呢？',
      '我试着把记忆倒过来看。碎石一块块飞回了穹顶，她从我怀里站起身。再往前一点，她又举起了手。……我才知道自己想回去的，是我们还不认识的时候。',
    ],
    9: [
      '她也想救过谁吗？',
      '有个黑发女孩，手里攥着自家窗户的碎片。她想让时间往回走，让所有人都回来。她拼尽了力气。\n我倒有这样的力量。等我知道她许过什么愿时，已经太迟了。',
    ],
    10: [
      'Arcaea 是谁的愿望？',
      '另一个世界里，有个白发女孩害怕死亡，许下一个愿。于是有了这里，替逝去的人留下一份灵魂的拓印。可她许愿时还活着。这个世界只能照着她的样子，尽力描出一个我。',
    ],
    11: [
      '那还是原来的她吗？',
      '我不知道。我找回了她的声音，却不能替她决定该用这声音说什么。就算她睁开眼，第一句话是叫我走开……我也想听她亲口说。',
    ],
    13: [
      '现在你还看那些玻璃吗？',
      '我偶尔还是会想起那片海。可要是她肯和我去一次，我会把玻璃留在家里。\n这一次，就算鞋湿了也没关系。',
    ],
    14: [
      '她的记忆还在吗？',
      '在。我能找到她抬起眼睛的每一个瞬间。可我若是现在朝她挥挥手，没有一片玻璃里的她，会因此多看我一眼。',
    ],
    15: [
      '我能陪你坐一会儿吗？',
      '好呀。你走的时候，能不能和我说一声？\n这里有数不清的重逢。我想好好听一次，别人是怎样向我道别的。',
    ],
  }
  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      $('.reply:not([hidden])') &&
      !document.querySelector('dialog[open]')
    )
      $('.bye').click()
  })
  const count = () =>
    [1, 2, 3].filter((n) => localStorage['fragment' + n]).length
  // Keep the original chapter IDs so that old bookmarks still work.
  story.push(
    [
      '潮声',
      '有一回我把两片玻璃贴到一起。一片是海，一片是有人推开窗。你猜怎么了？我真的以为自己闻到了海风。\n于是我开始给那些不相干的记忆找邻居。',
      '后来拼成了什么？',
    ],
    [
      '没有门的屋子',
      '一间屋子。窗外有海，桌上有刚切开的梨，椅子上搭着一件小外套。我每天都往里添一点东西。\n直到有一天，我想给自己添把椅子，才发现我始终站在窗外。',
      '那一刻，你难过吗？',
    ],
    [
      '掌心',
      '天空碎开以后，我先低头看了看手。刚才那一下，是我自己伸的。\n你一定觉得这没什么。可我高兴得把手握紧，又张开，试了好几次。',
      '你一个人走了多久？',
    ],
    [
      '在遇见她之前',
      '久到我连第一句话都预备好了。要是遇见人，就问她，能不能陪我去找一片真正的海。\n结果我一见到她，竟把海忘得干干净净。',
      '她是谁？',
    ],
    [
      '同一片天空',
      '她站在那儿，我忽然看清了我们之间的玻璃。一边那么亮，一边那么暗。它们挨得很近，却都悬着，一动也不动。\n我第一次觉得，原来这里也可以这么安静。',
      '你们说了什么？',
    ],
    [
      '没听完的话',
      '她生气的时候，我急着解释，急着证明我没有恶意。她开口，我却在心里练习自己接下来该怎么说。\n后来我常常想，我那时要是肯少说一句，至少还能多记住她一句。',
      '后来呢？',
    ],
    [
      '逆行的碎片',
      '那阵风里，有几块玻璃忽然沿原路退了回去。起初我以为是她做的。可她在那么高的地方，看不见我脚边这一点点异常。\n我盯着它们，竟然笑了。',
      '为什么笑？',
    ],
    [
      '只剩一个愿望',
      '因为我居然还能好奇呀。疼成那个样子，我还想知道下一秒会怎样。\n我终于听清自己心里有个声音，一遍遍说，想活下去。然后整个世界都像是听见了。',
      '接着呢？',
    ],
    [
      '最后一句',
      '我叫她停手。直到现在我还能想起，她回答时那种很轻、很累的声音。\n她说的道理，我其实早就明白。能选择停手的，从来就有两个人。',
      '光，你做了什么？',
    ],
    [
      '没能问出口的名字',
      '从前我以为，只要我记得她的脸、她说话的声音，我们就还能再见。可我试着叫她。\n每一片玻璃都把我的声音送了回来。一声也没有叫我「光」。',
      '她来这里以前呢？',
    ],
    [
      '窗玻璃',
      '我后来才知道，那个黑发女孩也曾握着一片玻璃。她原来的世界只剩灰和雪。她想把时间拨回去，救回所有人。\n我能让时间停下来。她要是早一点认识我，会不会问我借一会儿？',
      '而你从哪里来？',
    ],
    [
      '最初的愿望',
      '另一个世界里，一个活着的白发女孩害怕死亡。她的愿望造出 Arcaea，替许多已经离去的人留下一份灵魂的拓印。\n可她自己还活着呀。于是这个世界尽它所能，照着她的样子，描出了我。',
      '所以你能改变这里？',
    ],
    [
      '一块也不许少',
      '玻璃一块块聚过来。可我每捡起她的一片记忆，就有别处的光熄下去。我不敢数。\n很久以前，我拿别人的记忆替自己拼了一间屋子。这一次，我知道每扇窗后面都住着人。',
      '你还是继续了。',
    ],
    [
      '等她呼吸',
      '我把手放在她鼻尖前面。自己的手在发抖，什么也试不出来。\n于是我屏住气，等着。那一小会儿，我比有能力停下时间的时候，更盼着下一秒快点来。',
      '她醒来了吗？',
    ],
    [
      '那片白色',
      '我曾经想过，如果能让每个人都不再难过，那该多好。如今我站在高处，没有谁会再被那样的痛苦追上。\n可是，当我想把这个好消息告诉她时，才发现自己又在找她。',
      '你会一直守在这里吗？',
    ],
  )
  const route = [
    0, 1, 17, 18, 2, 3, 19, 20, 4, 21, 5, 22, 6, 23, 24, 7, 25, 8, 9, 26, 27,
    28, 10,
  ]
  const paths = [route, [10, 11, 29, 12, 30, 13], [10, 14, 31, 15]]
  const after = {},
    before = {}
  for (const path of paths)
    for (let j = 1; j < path.length; j++) {
      after[path[j - 1]] = path[j]
      before[path[j]] = path[j - 1]
    }
  after[16] = 3
  before[16] = 2
  story[1][2] = '你还记得哪一片？'
  story[3][2] = '你做的第一件事是什么？'
  story[6][2] = '风里发生了什么？'
  story[9][2] = '你试过叫她吗？'
  story[12][2] = '你在等什么？'
  story[14][2] = '那是你想要的世界吗？'
  asides[9] = [
    '要是她能打断你呢？',
    '我想她会皱眉头，问我到底要坐到什么时候。\n我练过很多遍怎么向她道歉。可要是真听见这句，我多半只会说，马上，等我一下。',
  ]
  asides[10] = [
    '如果什么都不选呢？',
    '我们可以在这里坐一会儿。等你想好了，再把手放上来。我不催你。',
  ]
  asides[18] = [
    '桌上的梨是谁的？',
    '不知道。可那个人把梨切成了七块。你看，连这样的事我都记得。所以我总觉得，那时屋里一定还有人。',
  ]
  asides[23] = [
    '你怕时间倒流吗？',
    '怕。要是所有东西都退回去，我会不会又变回那个只看得见好事的女孩？那样，就算遇见她一百次，我也只会犯同一个错。',
  ]
  asides[27] = [
    '你会把时间借给她吗？',
    '以前我一定会说，会呀。现在我想先问问她，要回到哪一天。也许她想多留一会儿的，是个我怎么也猜不到的普通下午。',
  ]
  asides[28] = [
    '你是那个女孩吗？',
    '她没见过对立。我见过。光是这一件事，已经够我把我们分开了。',
  ]
  asides[31] = [
    '她的声音还在吗？',
    '在。可我如果改口说一句从前没说过的话，玻璃里的她仍会照旧回答。你看，我能记住她说过的每个字，却猜不到她今天会说什么。',
  ]
  const talk = [
    [
      '你在看钟吗？我坐了这么久，已经能听出哪颗齿轮该上油了。',
      '你敲键盘的时候，我偷偷跟着数了几拍。删掉重写的那几下，尤其好认。',
      '有一颗星星总爱躲在我头发后面。你要是看见了，别告诉它我知道。',
      '刚才翻到哪一页啦？我替你按着。这里偶尔风很大。',
    ],
    [
      '你见过海吗？我知道它是什么颜色，还不知道踩进去有多凉。',
      '我发现一件事。玻璃里的梨怎么放都不会坏。可是……我有点想知道它熟透了是什么味道。',
      '下次要是遇见一片下雨的记忆，我想把它放在窗边。晴天太多啦。',
    ],
    [
      '今天想挑件不喜欢的事做。嗯，比如……把这根老是缠住我的发带解开。',
      '我把手伸出去，影子也跟着伸出去。以前怎么没发现，这么简单的事也挺好玩？',
      '你选一条路吧。等走到下一个岔口，就轮到我选了。',
    ],
    [
      '你等过人吗？我总忍不住往她来的方向多走一点。最后连约好碰头的地方都看不见了。',
      '你说慢一点。我这次想把话听完，再想该怎么回答。',
      '刚刚看见一道黑影，还以为是她。原来是只鸟。唉，我居然朝它招了手。',
    ],
    [
      '刚才那一秒……你也觉得很长吗？',
      '齿轮卡住时，我以前总想伸手拨一下。今天就让它自己走吧。',
      '能陪我听十下钟声吗？不用数出声。我只是想知道旁边有人。',
    ],
    [
      '我给身边空出了一点地方。你坐吧。……没关系，不用问是留给谁的。',
      '有时候我会故意把一句话说错，等谁来纠正我。你刚才是不是也想开口？',
      '今天先别替我把玻璃擦亮，好吗？我想看看上面留下的指印。',
    ],
    [
      '我最近学会了一件事。两个人散步，走在前面的那个偶尔也可以倒着走。这样就能看见她笑。',
      '鞋湿了。别笑，我特意往水里多走了两步。',
      '要找她吗？顺着脚印走就好。走到两行忽然变成一团的地方，就是我们停下来吵着要往哪边走的地方。',
    ],
    [
      '你来之前，我看了好久的日落。只要愿意，我能一直把它留在最漂亮的时候。今天我们看它落完吧。',
      '每次你跟我说话，我都不知道下一句是什么。我喜欢这件事。',
      '你走的时候记得说声再见。要是下次还来，我就试着说一句，欢迎回来。',
    ],
    [
      '有条路很长，有条路只有两个人那么宽。今天先不选。你愿意在这里陪我坐一小会儿吗？',
      '你把两个结局都听完了呀。那今天换我问你。你会想在哪一句，替我多停一会儿？',
      '我把那扇窗打开了。今天吹进来的风，好像真的有一点咸。',
    ],
  ]
  function phase() {
    const n = Number(localStorage.moonChapter)
    if (
      (n === 13 || n === 15) &&
      localStorage.ending13 &&
      localStorage.ending15
    )
      return 8
    if (!story[n]) return 0
    if (n === 13) return 6
    if (n === 15) return 7
    if (n === 16) return 1
    if (!route.includes(n)) return 5
    const x = route.indexOf(n)
    return x < 5 ? 1 : x < 8 ? 2 : x < 12 ? 3 : x < 17 ? 4 : 5
  }
  const replies = [
    [
      [
        '哪一颗？',
        '听，咔嗒……咔嗒……吱。就是那个每次都慢半拍，还非要唱出来的。',
      ],
      ['我又写错了。', '难怪。我正想夸你这段副歌，已经弹得很熟了呢。'],
      [
        '它说想跟我走。',
        '那拜托你一件事。天亮的时候，别把它误当成掉在口袋里的糖。',
      ],
      [
        '我忘了看到哪儿了。',
        '从有折角的地方开始吧。要是读过了，就当是我想再听一次。',
      ],
    ],
    [
      [
        '海水好凉。',
        '要先把脚尖伸进去，等它习惯了再走吗？……那我得请浪花也等一等。',
      ],
      ['熟透了会很甜。', '那我还是想要一个会坏的。明天分你一半，趁它还甜。'],
      [
        '我喜欢听雨。',
        '那你坐近一点。我找到一片落在铁皮屋顶上的，听起来像一大群人轻轻地鼓掌。',
      ],
    ],
    [
      [
        '我帮你解？',
        '等等，先让我自己试试。……好啦，现在可以帮忙了。你不许笑。',
      ],
      ['试试跟它握手。', '碰到了！可惜它只肯把手掌贴上来，不肯勾小指。'],
      ['往没有脚印的地方走吧。', '好。回来的时候，就有两行了。'],
    ],
    [
      [
        '我也会走过去。',
        '那要是走岔了呢？……啊，原来可以约好，走岔了就都回到起点。',
      ],
      [
        '我说完啦。',
        '嗯，我听见了。刚才安静了一小会儿，我是在想，你说最后几个字的时候为什么笑了。',
      ],
      [
        '它回头了吗？',
        '回啦。歪了歪脑袋，一副「你认识我吗」的样子。倒有点像她。',
      ],
    ],
    [
      ['再等一秒吧。', '好。……真奇怪。有人愿意等，时间反而走得快了。'],
      ['它要是不走了呢？', '那我就把耳朵贴在你手腕上。那里还有一只小小的钟。'],
      ['我在。', '嗯。数到第几下了？……算了，刚才顾着听你的声音，忘记数了。'],
    ],
    [
      ['我坐一会儿就走。', '不急。椅子拉近一点吧，中间还够放两杯茶。'],
      ['那我偏不纠正。', '……你已经接我的话了呀。谢谢你。'],
      [
        '我也留一个。',
        '好，挨着我的吧。以后就算只剩这一片，也知道当时有两个人。',
      ],
    ],
    [
      [
        '这样走会摔跤。',
        '我也是摔过才知道的。她笑完才拉我起来。顺序我记得很清楚。',
      ],
      ['海水凉吗？', '凉！比我想象的还要凉。可是第二朵浪过来的时候，我没躲。'],
      ['最后谁赢了？', '我们一人走了一边。绕过那棵树，又碰头了。'],
    ],
    [
      ['落下去就看不到了。', '嗯。那我就能记得，今天是和谁一起看完的。'],
      ['猜猜我要说什么。', '你故意的吧？……我猜，你接下来会笑。'],
      ['欢迎回来。', '哎，那是我准备说的。……好吧。我回来了。'],
    ],
    [
      [
        '再坐一分钟。',
        '那就把这一分钟留在这里。下次你来的时候，我们从第二分钟开始。',
      ],
      ['在她等你的时候。', '我也想。可她大概已经回过头来，催我快一点了。'],
      [
        '窗外是什么？',
        '没看清。风把帘子吹到我脸上了。你帮我拉住这一边，好吗？',
      ],
    ],
  ]
  function chat(first = false) {
    const stage = phase(),
      lines = talk[stage]
    let words, reply
    if (first && !localStorage.metHikari) {
      localStorage.metHikari = '1'
      reply = [
        '好呀，往旁边挪一点。',
        '来，这里。脚可以悬在外面，不过别碰到分针。它看起来慢，推起人来可有力气了。',
      ]
      words =
        '你好，我叫光。嗯，就是从你指缝里漏过去的那个光。\n这儿还有一点地方，要坐吗？'
    } else if (
      count() < 3 &&
      (!localStorage.starWhisper || Number(localStorage.starWhisper) % 6 === 0)
    ) {
      localStorage.starWhisper = '1'
      words =
        count() === 0
          ? '你看，钟边有几颗星星，外面还裹着一层薄薄的玻璃。刚才我的发带碰到一颗，它竟然响了一下。'
          : '刚才那一声，是你碰到星星了吗？再听听，好像还有声音从别的地方传过来。'
      reply = [
        '我也想试试。',
        '轻轻碰一下带菱形光晕的那几颗吧。要是三颗都肯响，我就把刚学会的节拍敲给你听。',
      ]
    } else {
      localStorage.starWhisper = String(
        (Number(localStorage.starWhisper) || 0) + 1,
      )
      const key = 'chatBag' + stage
      let pool = (localStorage[key] || '')
        .split(',')
        .filter(Boolean)
        .map(Number)
        .filter((i) => lines[i])
      if (!pool.length) pool = lines.map((_, i) => i)
      const choices = pool.filter((i) => i !== Number(localStorage.lastChat))
      const pick = choices.length ? choices : pool
      const i = pick[Math.floor(Math.random() * pick.length)]
      localStorage.lastChat = i
      localStorage[key] = pool.filter((n) => n !== i).join(',')
      words = lines[i]
      reply = replies[stage][i]
    }
    const options = [
      ['随便聊聊', () => chat()],
      ['听光的故事', () => intro()],
    ]
    if (localStorage.ending13 && localStorage.ending15)
      options.push([
        '两条路都走过了',
        () =>
          say(
            '一小段时间',
            '我有过漫长得看不见尽头的日子，也有过一条走不了多远的路。你要我挑一段留下来，我想挑她放慢脚步，等我跟上的那几秒。',
            [
              ['再聊一会儿', () => chat()],
              ['再见，光。', close],
            ],
          ),
      ])
    if (reply)
      options.unshift([
        reply[0],
        () =>
          say('Hikari', reply[1], [
            ['随便聊聊', () => chat()],
            ['听光的故事', () => intro()],
            ['待会儿见', close],
          ]),
      ])
    if (count() === 3 && !localStorage.beatDone)
      options.push(['听听星星的节拍', invite])
    options.push(['待会儿见', close])
    say('Hikari', words, options)
  }
  const close = () => $('.bye').click()
  function intro(jump) {
    const n = Number(localStorage.moonChapter),
      opts = []
    if (jump !== undefined) opts.push(['听这段回忆', jump])
    if (story[n]) opts.push(['继续 · ' + story[n][0].split(' · ')[0], n])
    opts.push(['从头听起', 0], ['只想闲聊', () => chat()])
    if (localStorage.ending13 || localStorage.ending15)
      opts.push(['回到终章选择', 10])
    say(
      '开始之前',
      '接下来是一段完整的互动剧情，从光的初醒讲到《Silent Answer》的两种结局，含剧透。\n这是根据原作写的同人对话。随时可以停下，这台设备会记住你读到的章节。',
      opts,
    )
  }
  function say(title, line, options) {
    const box = $('.reply')
    box.hidden = false
    box.classList.toggle(
      'verdict',
      title === '钟摆 · Last' && options[0][1] === 11,
    )
    box.classList.toggle(
      'reading',
      story.some((s) => s[0] === title) ||
        ['道别', '回声', '钟声之后'].includes(title),
    )
    $('.words').textContent = line
    $('.reply strong').textContent = '宿命光　·　' + title
    $('.choices').replaceChildren()
    for (const [text, act] of options) {
      const b = document.createElement('button')
      b.textContent = text
      b.onclick = () => (typeof act === 'function' ? act() : read(act))
      if (box.classList.contains('verdict') && [11, 14].includes(act)) {
        b.className = 'fate path' + act
        const small = document.createElement('small')
        small.textContent = act === 11 ? 'REFUSE FATE' : 'ACCEPT ARCAEA'
        b.append(small)
        b.setAttribute('aria-label', text)
      }
      $('.choices').append(b)
    }
    box.scrollTop = 0
    $('.choices button')?.focus({ preventScroll: true })
  }
  function read(i) {
    localStorage.moonChapter = i
    $('.clock-layer').classList.toggle('still', i === 7)
    tick()
    const [title, line, next] = story[i],
      options = []
    if (i === 13 || i === 15) {
      localStorage['ending' + i] = 'seen'
      options.push(
        [
          asides[i][0],
          () =>
            say('钟声之后', asides[i][1], [
              i === 15
                ? [
                    '那，我先走啦。',
                    () =>
                      say(
                        '道别',
                        '嗯。再见。\n……原来听见这两个字以后，还会有一小会儿，能看见你。',
                        [
                          ['轻轻挥手', close],
                          ['回到分岔处', 10],
                        ],
                      ),
                  ]
                : [
                    '走慢一点吧。',
                    () =>
                      say(
                        '回声',
                        '她刚才也是这么说的。\n所以，今天晚一点到也没关系。',
                        [
                          ['再见，光。', close],
                          ['回到分岔处', 10],
                        ],
                      ),
                  ],
              ['回到分岔处', 10],
              ['随便聊聊', () => chat()],
            ]),
        ],
        ['回到分岔处', 10],
        ['随便聊聊', () => chat()],
      )
    } else if (i === 10) options.push(['拒绝命运', 11], ['接受 Arcaea', 14])
    else options.push([next, after[i]])
    if (asides[i] && i !== 13 && i !== 15) {
      const [question, answer] = asides[i]
      options.push([
        question,
        () =>
          say(
            title,
            answer,
            i === 10
              ? [
                  ['回到选择', 10],
                  ['先歇一会儿', close],
                ]
              : [
                  ['接着说', after[i]],
                  ['回到刚才', i],
                ],
          ),
      ])
    }
    if (i === 2) options.push(['如果没有醒来呢？', 16])
    if (i !== 0) options.push(['上一段', before[i]])
    say(title, line, options)
  }

  function tick() {
    if (!$('.unlock') || $('.clock-layer.still')) return
    const now = new Date(),
      m = now.getMinutes() + now.getSeconds() / 60
    $('.hour-hand').setAttribute(
      'transform',
      'rotate(' + ((now.getHours() % 12) + m / 60) * 30 + ')',
    )
    $('.minute-hand').setAttribute('transform', 'rotate(' + m * 6 + ')')
    $('.unlock time').textContent = now.toTimeString().slice(0, 8)
  }
  function draw() {
    if (!$('.unlock')) return
    document
      .querySelectorAll('.glint')
      .forEach((b) =>
        b.classList.toggle(
          'found',
          !!localStorage['fragment' + b.dataset.star],
        ),
      )
    const canReplay = count() === 3 && localStorage.beatDone === '1'
    $('.unlock').disabled = !canReplay
    $('.unlock span').hidden = !canReplay
  }
  function init() {
    if (!$('.meet')) return
    $('.reply').hidden = true
    $('.clock-layer').classList.remove('still')
    tick()
    draw()
  }
  document.addEventListener('phasechange', init)
  init()
  setInterval(tick, 1000)
  const dlg = $('#beats'),
    pad = $('#drum'),
    grade = $('#grade'),
    head = $('#beats h2'),
    hint = $('#beats p'),
    board = $('#keys'),
    menu = $('#modes')
  let ctx,
    wasPlaying = false,
    frame,
    mode = 'beat',
    state = 'idle',
    epoch = 0,
    score,
    round,
    pattern,
    position,
    target,
    turn,
    zero,
    hits
  const keys = [...board.children],
    beat = 625
  const quiet = matchMedia('(prefers-reduced-motion:reduce)')
  const modes = {
    beat: [
      '接住八拍',
      '先听四拍预备。光圈缩到金环时，点圆心或按空格。',
      8,
      'beatBest',
    ],
    echo: [
      '碎片回声',
      '看亮起的顺序，再按原样点回来。共三轮，依次记住 3、4、5 个音。也可以按 1、2、3。',
      12,
      'echoBest',
    ],
    chase: [
      '追星',
      '点亮起的星，或按对应数字键。共 12 颗，星星会越来越快。',
      12,
      'chaseBest',
    ],
  }
  function delay(fn, t) {
    const id = epoch
    setTimeout(() => {
      if (id === epoch && dlg.open) fn()
    }, t)
  }
  function reset() {
    epoch++
    cancelAnimationFrame(frame)
    ctx?.close().catch(() => {})
    ctx = null
    state = 'idle'
    pad.style.setProperty('--alpha', 0)
    keys.forEach((b) => b.classList.remove('lit'))
    menu.replaceChildren()
    board.hidden = true
    pad.hidden = false
    pad.textContent = '开始'
  }
  function buttons(items) {
    menu.replaceChildren()
    for (const [text, fn] of items) {
      const b = document.createElement('button')
      b.textContent = text
      b.onclick = fn
      menu.append(b)
    }
  }
  function ready(name) {
    reset()
    mode = name
    const [title, desc, total, key] = modes[mode]
    head.textContent = title
    hint.textContent = desc
    grade.textContent = '最好成绩　' + (localStorage[key] || 0) + ' / ' + total
    if (localStorage.beatDone) buttons([['换个玩法', chooseMode]])
    pad.focus()
  }
  function chooseMode() {
    reset()
    pad.hidden = true
    head.textContent = '还想玩哪一种？'
    hint.textContent = '每种玩法都单独记录最高分。'
    grade.textContent = ''
    buttons([
      ...Object.keys(modes).map((k) => [
        modes[k][0] +
          '　' +
          (localStorage[modes[k][3]] || 0) +
          ' / ' +
          modes[k][2],
        () => ready(k),
      ]),
      ['先回去', () => dlg.close()],
    ])
    menu.firstChild.focus()
  }
  // An original musical illustration of the memories, separate from story progress.
  function invite() {
    const choices = [
      ['记忆也有声音吗？', listen],
      ['晚点再听', close],
    ]
    if (localStorage.heardChimes) choices.splice(1, 0, ['再试八拍', unlock])
    say(
      '三枚碎片',
      '你刚才碰到的三颗星，凑近看，像不像一小片一小片的玻璃？\n在那个白茫茫的世界里，我和对立都忘了自己从哪儿来。飘向我们的玻璃却记得好多人的往事。我们叫它们 Arcaea。',
      choices,
    )
  }
  function listen() {
    if (window.AudioContext) {
      try {
        ctx?.close().catch(() => {})
        ctx = new AudioContext()
        const chime = ctx
        ;[659, 784, 988, 784, 659, 784, 988].forEach((f, i) =>
          tone(f, i * 0.38),
        )
        setTimeout(() => {
          if (ctx === chime) {
            chime.close().catch(() => {})
            ctx = null
          }
        }, 2700)
      } catch {}
    }
    say(
      '听一听',
      '有呀。浪花拍岸，雨点敲窗，还有两个人走在一起，鞋跟一前一后落在石阶上。\n我把你找到的三个音排了两遍。第二遍的最后，我空了一拍。你有没有也想伸手，替我把它补上？',
      [
        ['让我接那一拍。', rhythm],
        ['再听一次', listen],
        ['晚点再听', close],
      ],
    )
  }
  function rhythm() {
    if (ctx) tone(784)
    localStorage.heardChimes = '1'
    say(
      '轮到你了',
      '玩 Arcaea 时，短短的一声，可以轻点一下。声音拖长了，就按住它。遇见弯弯的光弧，手指也跟着它走。\n在这里，我们先玩个简单的。我数四下，你跟着钟声敲八拍。这样，这段记忆里就有你的声音了。',
      [
        ['一起敲八拍', unlock],
        ['再听一次', listen],
        ['下次吧', close],
      ],
    )
  }
  function unlock() {
    if (count() < 3) return
    close()
    wasPlaying = document.body.classList.contains('playing')
    if (wasPlaying) $('#local-slot audio').pause()
    dlg.showModal()
    if (localStorage.beatDone) chooseMode()
    else ready('beat')
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.matches('.bye')) {
      if (ctx && !dlg.open) {
        ctx.close().catch(() => {})
        ctx = null
      }
      $('.meet').focus({ preventScroll: true })
      $('.reply').hidden = true
      $('.clock-layer').classList.remove('still')
      tick()
    }
    if (b.matches('.meet')) {
      if ($('.reply').hidden) chat(true)
      else if ($('.reply').classList.contains('reading')) close()
      else chat(true)
    }
    if (b.matches('.glint')) {
      const n = +b.dataset.star
      if (window.AudioContext) {
        try {
          const bell = new AudioContext()
          const oscillator = bell.createOscillator(),
            gain = bell.createGain()
          oscillator.frequency.value = [0, 659, 784, 988][n]
          oscillator.connect(gain)
          gain.connect(bell.destination)
          gain.gain.setValueAtTime(0.048, bell.currentTime)
          gain.gain.exponentialRampToValueAtTime(
            0.0001,
            bell.currentTime + 0.65,
          )
          oscillator.onended = () => bell.close().catch(() => {})
          oscillator.start()
          oscillator.stop(bell.currentTime + 0.7)
        } catch {}
      }
      localStorage['fragment' + n] = 1
      draw()
      if (count() === 3 && !localStorage.beatDone) return invite()
      say(
        '记忆碎片　' + count() + ' / 3',
        [
          '',
          '海面上都是亮点。要是我当时知道那是谁的夏天就好了。',
          '那一点红……原来闭上眼睛，也还是看得见啊。',
          '嘘。仔细听。这里有两个人的脚步声。',
        ][n],
        [
          [
            count() === 3 ? '听听节拍' : '再找找',
            count() === 3 ? unlock : close,
          ],
          ['听这段回忆', () => intro([0, 0, 3, 13][n])],
        ],
      )
    }
    if (b.matches('.unlock') && !b.disabled) unlock()
  })
  function tone(f, when = 0) {
    if (!ctx) return
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime + when
    o.frequency.value = f
    g.gain.setValueAtTime(0.09, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
    o.connect(g)
    g.connect(ctx.destination)
    o.start(t)
    o.stop(t + 0.23)
  }
  function finish() {
    const [name, , total, key] = modes[mode]
    reset()
    localStorage[key] = Math.max(score, Number(localStorage[key]) || 0)
    localStorage.beatDone = '1'
    draw()
    pad.hidden = true
    head.textContent = name + ' · ' + score + ' / ' + total
    hint.textContent =
      mode === 'beat'
        ? '八拍结束了。想试试别的玩法吗？'
        : '要不要再来一轮，或者换个玩法？'
    grade.textContent = '最好成绩　' + localStorage[key] + ' / ' + total
    buttons([
      ...Object.keys(modes)
        .filter((k) => k !== mode)
        .map((k) => [modes[k][0], () => ready(k)]),
      ['再玩一次', () => ready(mode)],
      ['先不玩了', () => dlg.close()],
    ])
    menu.firstChild.focus()
  }
  function play() {
    const t = performance.now() - zero,
      i = Math.round(t / beat)
    if (t > 7 * beat + 220) return finish()
    const f = (t / beat + 5) % 1
    pad.style.setProperty('--beat', quiet.matches ? 1 : 1 + (1 - f) * 0.85)
    pad.style.setProperty('--alpha', f > 0.84 || f < 0.12 ? 1 : 0.45)
    pad.textContent =
      t < -100
        ? '预备 ' + Math.ceil(-t / beat)
        : String(Math.max(1, Math.min(8, i + 1)))
    frame = requestAnimationFrame(play)
  }
  function begin() {
    score = 0
    round = 0
    turn = 0
    target = -1
    menu.replaceChildren()
    if (window.AudioContext) {
      try {
        ctx = new AudioContext()
        ctx.resume().catch(() => {})
      } catch {
        ctx = null
      }
    }
    if (mode === 'beat') {
      state = 'tap'
      hits = new Set()
      zero = performance.now() + beat * 4 + 100
      grade.textContent = '0 / 8'
      for (let i = 0; i < 12; i++)
        tone(i < 4 ? 330 : i % 4 ? 660 : 880, 0.1 + (i * beat) / 1000)
      play()
    } else {
      pad.hidden = true
      board.hidden = false
      keys[0].focus({ preventScroll: true })
      if (mode === 'echo') echo()
      else {
        state = 'wait'
        grade.textContent = '准备好了吗？'
        delay(chase, 850)
      }
    }
  }
  function light(i) {
    keys.forEach((b, j) => b.classList.toggle('lit', j === i))
    if (i >= 0) tone([392, 494, 587][i])
  }
  function echo() {
    state = 'listen'
    round++
    position = 0
    pattern = Array.from({ length: round + 2 }, () =>
      Math.floor(Math.random() * 3),
    )
    if (pattern.every((i) => i === pattern[0]))
      pattern[1] = (pattern[0] + 1) % 3
    grade.textContent = '第 ' + round + ' 轮　先听…'
    pattern.forEach((n, j) => {
      delay(() => light(n), 550 + j * 630)
      delay(() => light(-1), 970 + j * 630)
    })
    delay(
      () => {
        state = 'repeat'
        grade.textContent = '轮到你了　0 / ' + pattern.length
      },
      550 + pattern.length * 630,
    )
  }
  function chase() {
    if (turn === 12) return finish()
    state = 'chase'
    turn++
    target =
      target < 0
        ? Math.floor(Math.random() * 3)
        : (target + 1 + Math.floor(Math.random() * 2)) % 3
    light(target)
    grade.textContent = '第 ' + turn + ' 颗　接住 ' + score + ' 颗'
    const id = turn
    delay(
      () => {
        if (state === 'chase' && turn === id) nextStar(false)
      },
      1250 - turn * 54,
    )
  }
  function nextStar(ok) {
    state = 'wait'
    light(-1)
    if (ok) score++
    grade.textContent = ok ? '接住了！' : '错过了'
    delay(chase, 240)
  }
  function input(n) {
    if (state === 'chase') return nextStar(n === target)
    if (state !== 'repeat') return
    const ok = n === pattern[position]
    if (ok) score++
    light(n)
    position++
    const index = position
    delay(() => {
      if (position === index) light(-1)
    }, 185)
    grade.textContent =
      (ok ? '对了' : '听错啦') + '　' + position + ' / ' + pattern.length
    if (position === pattern.length) {
      grade.textContent = '第 ' + round + ' 轮结束　累计 ' + score + ' / 12'
      state = 'wait'
      delay(round === 3 ? finish : echo, 740)
    }
  }
  function tap() {
    if (state === 'idle') return begin()
    if (state !== 'tap') return
    const t = performance.now() - zero,
      i = Math.round(t / beat),
      diff = t - i * beat
    if (i < 0 || i > 7 || hits.has(i)) return
    if (Math.abs(diff) < 170) {
      tone([659, 784, 988, 784][i % 4])
      hits.add(i)
      score++
    }
    grade.textContent =
      (Math.abs(diff) < 85
        ? 'PERFECT'
        : Math.abs(diff) < 170
          ? 'GOOD'
          : diff < 0
            ? '太早了'
            : '慢了一点') +
      '　' +
      score +
      ' / 8'
  }
  keys.forEach((b, i) => (b.onclick = () => input(i)))
  pad.onclick = tap
  dlg.onkeydown = (e) => {
    if (e.code === 'Space' && state === 'tap') {
      e.preventDefault()
      if (!e.repeat) tap()
    }
    if (['1', '2', '3'].includes(e.key) && !e.repeat) input(Number(e.key) - 1)
  }
  dlg.querySelector('.dismiss').onclick = () => dlg.close()
  dlg.onclose = () => {
    reset()
    if (wasPlaying && !document.body.classList.contains('playing'))
      $('#local-slot audio').play().catch(() => {})
  }
})()
