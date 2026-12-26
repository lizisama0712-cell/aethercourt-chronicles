// 镜头采用米和秒，角度用弧度。场景坐标遵循 glTF，人物面向 +Z。
export const lenses = {
  entrance: [2.48, 0.88, 0, 0.05, 0.16],
  full: [2.31, 0.941, 0, 0.06, 0.08],
  waist: [1.456, 1.236, 0, 0.05, 0.085],
  face: [0.73, 1.429, 0, 0.06, 0.033],
  hands: [1.5, 1.223, 0.07, 0.11, 0.123],
  basin: [0.668, 1.032, 0.105, 0.24, 0.315],
  stage: [2.085, 1.056, 0, 0.04, 0.166],
  fan: [1.694, 1.207, 0, 0.08, 0.085],
}
export const strikes = [20 / 24, 35 / 24]
function cut(seconds, action, face, subtitle, framing, from, to, state = {}) {
  return { seconds, action, face, subtitle, framing, from, to, ...state }
}
function show(title, scene, cuts) {
  let total = 0
  const shots = cuts.map((c) => {
    const start = total
    total += c.seconds
    return { ...c, start, end: total }
  })
  return { title, scene, shots, duration: total }
}
export const vignettes = [
  show('停摆的第四格', 'hall', [
    cut(3.6, 'idle', '', '第四格已经转红，议会厅却还亮着。', 'entrance', -0.73, -0.21),
    cut(3.8, 'speak', 'sad', '昨夜的耗用算在我名下。诊所那笔，先别动。', 'face', 0.23, 0.05),
    cut(2.35, 'skill', '', '轮到我们自己熄一盏灯了。', 'stage', -0.47, 0.18, { sound: 'bell' }),
    cut(3.1, 'doubt', '', '等等，走廊的灯和站台共用一条线。', 'waist', 0.38, 0.25),
    cut(4.2, 'speak', 'smile', '那就把桌子挪到窗边。今天的账，在太阳底下算。', 'waist', -0.1, -0.4),
  ]),
  show('门轴上的粉笔', 'light', [
    cut(3.65, 'idle', '', '门外的孩子用粉笔，在地上画了一扇更小的门。', 'entrance', 0.61, 0.17),
    cut(3.6, 'speak', 'sad', '她问我，遇到不敢开的大门，能不能改走这扇。', 'face', -0.24, -0.1),
    cut(2.4, 'skill', '', '我试着推了一下。', 'waist', 0.42, -0.1, { sound: 'bell' }),
    cut(3.2, 'agree', 'smile', '她在另一头，替我配了一声吱呀。', 'face', 0.03, 0.3),
    cut(4.3, 'speak', '', '明天我来值班。把这块地留着，好吗？', 'full', -0.3, -0.76),
  ]),
  show('把噪音留在带子里', 'rail', [
    cut(3.3, 'idle', '', '试音第三次，广播里又多出一阵沙沙声。', 'full', -0.56, -0.18),
    cut(3.75, 'object', 'angry', '别剪！往前倒两格。听见没？', 'face', 0.3, -0.06),
    cut(2.42, 'skill', 'smile', '一，二，起！', 'stage', 0.63, -0.4, { sound: 'card' }),
    cut(3.45, 'speak', 'smile', '那是工人拿着扳手，给我敲的拍子。', 'waist', -0.2, 0.13),
    cut(3.9, 'victory', 'smile', '下一站，给东环夜班的各位来一首。', 'entrance', 0.15, 0.61),
  ]),
  show('第五处反光', 'roof', [
    cut(3.6, 'idle', '', '低空平台的栏杆上，忽然多了一处反光。', 'entrance', -0.5, -0.21),
    cut(3.35, 'doubt', 'surprise', '四束光都在这里。多出来的那一束呢？', 'face', 0.28, 0.04),
    cut(2.36, 'skill', '', '把远近两张图叠起来。', 'full', -0.47, 0.26, { sound: 'bell' }),
    cut(3.75, 'speak', 'smile', '找到了。楼下那户人家，刚换了新窗。', 'waist', 0.14, -0.21),
    cut(3.8, 'agree', '', '记在图边，留块地方给下一个看见它的人。', 'stage', -0.17, -0.42),
  ]),
  show('等到第二声', 'hall', [
    cut(3.6, 'idle', '', '议会厅散了会。门还开着，夜班的人刚到。', 'entrance', -0.77, -0.18, {
      rice: [0, 1],
    }),
    cut(3.9, 'speak', 'smile', '靠窗的先坐。你那一勺，我还热着呢。', 'face', 0.28, -0.04, {
      rice: [1, 1],
    }),
    cut(3.2, 'agree', 'smile', '领到饭的往里面坐坐，给后来的人挪个位置。', 'hands', -0.38, 0.06, {
      rice: [1, 0],
    }),
    cut(56 / 24, 'skill', '', '第一声，开饭。第二声，等人。', 'basin', -0.14, 0.13, {
      rice: [0, 0],
      strikes,
    }),
    cut(
      4.6,
      'speak',
      'smile',
      '听见第二声就慢慢走。无论多晚，都有你一个座。',
      'waist',
      -0.12,
      -0.48,
      { rice: [0, 0] }
    ),
  ]),
  show('借来的半张桌', 'market', [
    cut(3.5, 'idle', '', '市集里只有一张空桌，桌边站了三个摊主。', 'entrance', 0.65, 0.23),
    cut(3.8, 'speak', 'smile', '半张摆货，半张修秤。你要借的又是哪半张？', 'face', 0.18, -0.15),
    cut(2.38, 'skill', '', '把一日分成三段。', 'fan', -0.5, 0.35, { sound: 'card' }),
    cut(3.65, 'doubt', 'sad', '唔，收摊后还得有人来抹桌子。', 'waist', -0.22, 0.17),
    cut(4.4, 'speak', 'smile', '这一段写我。怎么，郡主就不能拿抹布了？', 'full', 0.24, 0.54),
  ]),
  show('少印了一个字', 'archive', [
    cut(3.2, 'idle', '', '档案馆关门前，有人送回了两张回执。', 'entrance', -0.64, -0.23),
    cut(3.9, 'speak', '', '这张写着已经受理。另一张写着可以受理。', 'face', -0.24, 0.06),
    cut(2.37, 'skill', '', '再印一份。两栏并排。', 'hands', 0.07, 0.51, { sound: 'card' }),
    cut(3.15, 'object', 'angry', '不，一枚章补不了那个字。', 'waist', -0.32, -0.05),
    cut(4.25, 'speak', 'smile', '请原来的经手人也签下名字。这趟路我陪你走。', 'full', 0.05, 0.52),
  ]),
  show('给下一页留一盏灯', 'archive', [
    cut(3.65, 'idle', '', '三十年前的来信，被夹在了明年的日历里。', 'entrance', 0.57, 0.16),
    cut(3.4, 'doubt', 'sad', '我能找到寄信的日期，却找不到回信。', 'face', 0.26, 0),
    cut(2.35, 'skill', '', '再往前翻一页。', 'stage', -0.38, 0.3, { sound: 'card' }),
    cut(3.9, 'speak', '', '这里有人用铅笔写下了收信人的新住址。', 'hands', 0.41, 0.12),
    cut(4.2, 'agree', 'smile', '今晚就写到这里。下一页，等她自己来填。', 'waist', -0.12, -0.51),
  ]),
]
export function sampleShot(show, time) {
  const index = show.shots.findIndex((s) => s.end > time)
  const i = index < 0 ? show.shots.length - 1 : index
  const shot = show.shots[i]
  const elapsed = Math.min(shot.seconds, Math.max(0, time - shot.start))
  const f = elapsed / shot.seconds
  const k = f * f * (3 - 2 * f)
  return { shot, index: i, elapsed, progress: f, angle: shot.from + (shot.to - shot.from) * k }
}
export function newPerformance(id, motion) {
  return {
    id,
    time: 0,
    playing: motion,
    yaw: 0,
    pitch: 0,
    zoom: 1,
    clean: false,
    repeat: false,
    revision: 0,
  }
}
