// 实录片混音。配乐保留三首游戏内乐曲，击盆和观测音直接取自同一套 Web Audio 合成器。
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

const folder = path.resolve(process.env.REEL_DIR || '../newreel')
const out = (name) => path.join(folder, name)
const cues = JSON.parse(fs.readFileSync(out('cues.json'), 'utf-8'))
assert.equal(cues.filter((e) => e.sound === 'bowl').length, 2)
const delay = Math.round(cues[0].time * 1000)
const tracks = ['dawn', 'accord', 'tempest', 'dawn'].flatMap((name) => [
  '-i',
  'assets/music/' + name + '.mp3',
])
const filters = [
  '[1:a]atrim=0:51.5,asetpts=PTS-STARTPTS,volume=3dB,afade=t=in:d=0.32[a]',
  '[2:a]atrim=5:21,asetpts=PTS-STARTPTS,volume=7.8dB[b]',
  '[3:a]atrim=9:22,asetpts=PTS-STARTPTS,volume=1.5dB[c]',
  '[4:a]atrim=54.5:64,asetpts=PTS-STARTPTS,volume=3dB,afade=t=out:st=7.95:d=1.55[d]',
  '[a][b]acrossfade=d=2:c1=qsin:c2=qsin[ab]',
  '[ab][c]acrossfade=d=2:c1=qsin:c2=qsin[abc]',
  '[abc][d]acrossfade=d=2:c1=qsin:c2=qsin[bg]',
  '[5:a]adelay=' + delay + ':all=1,pan=stereo|c0=c0|c1=c0,volume=6dB[fx]',
  '[bg][fx]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.86:level=false:latency=true[mix]',
].join(';')
execFileSync(
  'ffmpeg',
  [
    '-v',
    'error',
    '-y',
    '-f',
    'concat',
    '-safe',
    '1',
    '-i',
    out('playlist.txt'),
    ...tracks,
    '-f',
    'f32le',
    '-ac',
    '1',
    '-ar',
    '48000',
    '-i',
    out('fx.pcm'),
    '-filter_complex',
    filters,
    '-map',
    '0:v:0',
    '-map',
    '[mix]',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-ar',
    '48000',
    '-b:a',
    '224k',
    '-t',
    '84',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=空中圣阁 · 议会纪事｜实机预览',
    '-metadata',
    'comment=实机录制与人物演出逐帧采集。配乐《云海之上》《黄金议案》《逆风刻度》。',
    out('playback.mp4'),
  ],
  { windowsHide: true, stdio: 'inherit' }
)
const probe = JSON.parse(
  execFileSync('ffprobe', ['-v', 'error', '-of', 'json', '-show_streams', out('playback.mp4')], {
    encoding: 'utf8',
    windowsHide: true,
  })
).streams
const video = probe.find((s) => s.codec_type === 'video')
assert.deepEqual(
  [video.width, video.height, video.nb_frames, video.r_frame_rate],
  [1600, 900, '2520', '30/1']
)
for (const stream of probe) assert(Math.abs(Number(stream.duration) - 84) < 0.01)
console.log('PASS 1600×900 30 帧 84 秒 ' + video.nb_frames + ' 帧')
