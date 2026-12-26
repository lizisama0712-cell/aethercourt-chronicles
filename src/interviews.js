import { witnesses, publicReplies } from './story/witnesses.js'
import { places, stats, esc } from './cast.js'
import { icon } from './icons.js'

// 口述与城市中的来信各自编目。访谈只记录第一次决定，重读不会叠加奖励。
export const testimony = {
  hall: [
    '一张病历，两条队伍',
    '我父亲的旧牌和邻居刚领的纸条，哪个先递上去？值夜的说今晚只够开一道窗。',
    [
      [
        '派一名医士在队前分诊',
        '他让我把旧牌翻过来，背面正好能记体温。邻居的孩子今晚先看。',
        { trust: 3, credit: -2 },
      ],
      [
        '按登记次序叫号，另备急救铃',
        '父亲把铃推到队伍中间。他说，谁够得着谁拉。明天记得问问守铃的人。',
        { order: 2, power: -1 },
      ],
    ],
  ],
  rail: [
    '还差一张桌子',
    '车已经发走，一张车底检查单给雨泡散了。我有三个人可以问，可总得有人接下一班。',
    [
      [
        '让下一班晚开三分钟，逐人核实',
        '把晚点原因一块儿挂上去吧。旅客站在雨里，也有权知道自己为什么等。',
        { order: 3, trust: -1 },
      ],
      [
        '请交班员留下，另付夜班钱',
        '先给他一条干毛巾。等字迹能辨认了，重抄那份还请钉在原纸旁。',
        { trust: 2, credit: -2 },
      ],
    ],
  ],
  kin: [
    '停下的怀表',
    '我把表拨回九点十四分，放到他们桌上。他们说，走不动的表，不能证明列车是几点停的。那它还能留下吗？',
    [
      [
        '作为遗物单独登记，原件交还家属',
        '这上头有他手上的汗渍。登记之后，麻烦给我一张收条，别让下一个人又来要表。',
        { trust: 2, credit: -1 },
      ],
      [
        '申请独立校时，先注明无法定时',
        '我愿意等师傅来。打开表盖的时候，请喊我在旁边看着。',
        { order: 2, power: -1 },
      ],
    ],
  ],
  traveler: [
    '雨里有两条路',
    '我妹妹看见两条蓝线，指着积水问我哪条是出口。明早又要下雨了，带路的人先站在哪里？',
    [
      [
        '值班员守在积水边，带走末班旅客',
        '我把路线图留给他。别照我站着的高度看，要再低一些。',
        { trust: 2, credit: -1 },
      ],
      [
        '临时封一处水洼，开一条亮灯的绕行线',
        '路长了一截。能把灯调低一点吗？湿地反出来的光，还是会把真路盖住。',
        { order: 2, power: -2 },
      ],
    ],
  ],
  market: [
    '称一尾鱼',
    '要不你也拎拎看？玻璃鱼怕摔，我把木屑也放进了秤盘。明码标价这第一笔，究竟该怎么算？',
    [
      [
        '给街口添一座公秤，包装分计',
        '挂在背风面吧。长街的穿堂风，能让秤多跳一格。',
        { order: 2, credit: -2 },
      ],
      [
        '先用旧秤，买卖双方一起归零',
        '好，我把木屑用的纸袋换成透明的，客人也好看清楚。要复秤的话，摊主得多等一会儿。',
        { trust: 2, order: -1 },
      ],
    ],
  ],
  light: [
    '门上的那片光',
    '灯亮的时候，一位客人在门外站了很久。他说没听见开门，另一位却捂着耳朵。你会怎么改？',
    [
      [
        '门边装一条会震动的扶手',
        '等我磨圆棱角。扶着它的手，有的得在这扇门前停很久。',
        { trust: 3, power: -2 },
      ],
      [
        '留一名引导员，让等候者先试提示音',
        '我试过站在他们的位置了。换班的时候，一定要说清哪一边已经试过。',
        { order: 2, credit: -1 },
      ],
    ],
  ],
  archive: [
    '未盖章的动词',
    '旧通告贴出去了。勘误被我攥在手里。今天有人凭第一版跑了三站路，我该先把哪一份给他看？',
    [
      [
        '两份并排，标出改动的时刻',
        '我去拿细线，把两张纸缝在一处。免得风一吹，又只剩一句保证。',
        { order: 3, credit: -1 },
      ],
      [
        '先替他办回程，再当面读勘误',
        '他把车票收下了，问我明天还在不在。我答应了他，这回我把“会”字圈了起来。',
        { trust: 3, credit: -2 },
      ],
    ],
  ],
  roof: [
    '最末一班船',
    '潮水再退半尺就靠不了岸。桥那头还有人往这儿跑。要是等，我就得借一点升降台的电。',
    [
      [
        '点亮泊位灯，让最后一船等一等',
        '有人朝灯挥了一下手。他说不是要过河，他跑来给夜班带饭。过会儿你也分一碗。',
        { trust: 2, power: -2 },
      ],
      [
        '准时离港，派人带路去夜宿点',
        '那人把饭盒交给了带路的。我记下了他的名字，明早靠岸就把盒子还给他。',
        { power: 2, credit: -1 },
      ],
    ],
  ],
}
export const contacts = (place) => (place === 'rail' ? ['rail', 'kin', 'traveler'] : [place])
export const residentFor = (key) =>
  key === 'kin'
    ? witnesses[6]
    : key === 'traveler'
      ? witnesses[7]
      : witnesses.find((w) => w.scene === key && Number.isInteger(w.actor))
export function answerFor(s, place) {
  return [0, 1].find((i) => s.evidence.some((e) => e.id === 'visit-' + place + '-' + i)) ?? -1
}
export const visitCount = (s) => Object.keys(testimony).filter((k) => answerFor(s, k) >= 0).length
export function answer(c, place, choice) {
  if (!testimony[place] || ![0, 1].includes(choice) || answerFor(c.s, place) >= 0) return false
  const w = residentFor(place)
  const [title, question, options] = testimony[place]
  const [line, response, cost] = options[choice]
  if (
    !c.evidence({
      id: 'visit-' + place + '-' + choice,
      title,
      source: places[w.scene] + ' · ' + w.name,
      text: w.name + '　' + question + '\n\n书记　' + line + '。\n\n' + w.name + '　' + response,
    })
  )
    return false
  c.note(title, '在' + places[w.scene] + '答复' + w.name + '，' + line + '。', '走访')
  c.remember(c.s.hero, '听到' + w.name + '的请求后，你决定' + line + '。', 1)
  c.change(cost)
  c.sound('bell')
  return true
}
export function conversation(c, place) {
  const person = residentFor(place),
    group = contacts(person.scene)
  const [title, question, options] = testimony[place]
  const press = answerFor(c.s, place),
    narrow = c.narrow && !c.short
  const quote = publicReplies(person, c.s.story.history).at(-1)
  c.stage({
    scene: person.scene,
    hero: person.actor,
    x: narrow ? 0.5 : 0.274,
    y: narrow ? 0.294 : 0.57,
    scale: narrow ? 0.536 : 1.07,
    action: press === -1 ? 'speak' : 'agree',
    face: press === -1 ? '' : 'smile',
    dim: 0.12,
  })
  return `<div class="visit-screen"><section class="visit">
  <div class="visit-lead"><span class="eyebrow">${icon(person.icon, 16)}　${places[person.scene]}　/　街访</span><button class="round" aria-label="返回街区" data-act="goodbye">${icon('close')}</button></div>
  ${group.length > 1 ? `<nav class="visit-tabs">${group.map((key) => `<button class="btn small ${key === place ? 'primary' : 'ghost'}" data-act="contact" data-v="${key}">${residentFor(key).name}${answerFor(c.s, key) >= 0 ? icon('check', 13) : ''}</button>`).join('')}</nav>` : ''}
  <h2>${title}</h2><h3>${person.name} <small>　${person.role}</small></h3>
  ${quote ? `<p class="visit-reminder">${esc(quote.text)}</p>` : ''}
  <p>${question}</p>
  ${
    press < 0
      ? `<div class="visit-options">${options
          .map(
            ([line, , cost], i) =>
              `<button data-act="answer" data-v="${i}"><span>${line}</span><small>${Object.entries(
                cost
              )
                .map(([k, n]) => stats[k] + ' ' + (n > 0 ? '+' : '') + n)
                .join('　')}</small></button>`
          )
          .join('')}</div>`
      : `<p class="visit-said">书记　·　${options[press][0]}。</p><p>${options[press][1]}</p>
  <div class="actions"><button class="btn ghost" data-go="files">查看记录</button><button class="btn primary" data-act="goodbye">回到街区 ${icon('arrow')}</button></div>`
  }
  </section></div>`
}
