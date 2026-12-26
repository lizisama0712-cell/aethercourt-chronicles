"""雾港服饰、发色、眼色与剪影参数。"""
from dataclasses import dataclass

GOLD = "e7ac52"
LIT = "ffe8a1"
DARK = "8e4a32"
SKIN = "ffdfcd"
CHEEK = "f6a296"
ROSE = "e58783"
DUSK = "ad6060"
INK = "322035"


@dataclass
class Design:
    name: str
    hair: str
    shadow: str
    tip: str
    gleam: str
    eye: str
    pupil: str
    light: str
    cloth: str
    low: str
    dark: str
    jewel: str
    metal: str
    slope: float
    scale: float
    hem: float


CAST = [
    Design("灰数", "d7d5ed", "746392", "bfb4de", "fff9fe",
           "f3a72b", "723243", "fff393", "fff6e5", "b4acd4",
           "30264f", "4ad6cc", GOLD, .0078, .98, .335),
    Design("灯墟", "f89b65", "ac4460", "f16755", "ffe5ac",
           "35cda7", "145069", "ddffaf", "fff9ed", "a3c4cc",
           "253454", "3dd4b1", "d9a262", -.0007, 1.03, .185),
    Design("狂燧", "ffdf92", "ba576b", "ff4e8d", "fffbc3",
           "ee3465", "6c1a54", "ffca91", "34324f", "14122d",
           "191529", "ff337a", "b6c3da", .0097, .99, .663),
    Design("极墨", "4c4caf", "232156", "a576ee", "adc5ff",
           "f6ab37", "693356", "fff397", "354582", "21254a",
           "191331", "6ceef6", "efba68", .0043, .98, .569),
    Design("蔚湛思", "204895", "122654", "339bec", "6dddff",
           "258cf4", "252569", "95f8ff", "2764b9", "183671",
           "12224a", "65ebff", "f1c573", -.0021, 1.065, .504),
    Design("余千询", "cd9fea", "6a4e9a", "9263cb", "fff2f9",
           "b277e3", "4e2258", "ffcec3", "67418c", "302452",
           "351f58", "ff857b", "eeb34f", .0055, .96, .349),
    Design("智乐美", "30314a", "161326", "45476e", "727394",
           "40c8ad", "223f42", "e0ffa3", "fff4e4", "a6afc7",
           "1f243c", "58e6c2", "e9b965", .0057, .97, .526),
    Design("宛暗慧", "275760", "15293c", "309ca5", "71bcc7",
           "66dfd8", "215773", "e7ffd2", "1b3b50", "111b35",
           "101a31", "52efd9", "e4bc77", .0008, .97, .252),
]
