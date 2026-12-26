"""骨架和十段无根位移的循环动作。关节方向取解剖轴，绕局部静止姿态插值。"""
from math import acos, atan2, cos, degrees, hypot, pi, radians, sin

import bpy
from mathutils import Quaternion

from geometry import TAU, V, bpoint, clamp, interpolate, smooth, weights

FPS = 24
CLIPS = {
    "idle": 96, "walk": 24, "run": 16, "speak": 56, "agree": 34,
    "object": 40, "doubt": 48, "skill": 56, "victory": 52, "defeat": 60,
}


def side(s):
    return ".L" if s > 0 else ".R"


def lens(index):
    s = 1 if index % 2 else -1
    return V((s * (.364 if index < 2 else .495), -.215, 1.493 if index < 2 else 1.154))


def hold(i, s):
    return s > 0 or i in (5,)


def arm(i, s):
    shoulder = V((.172 * s, .000, 1.226))
    elbow = V((.237 * s, .011, .992))
    if hold(i, s):
        # 持物手的前臂在静止时已经上屈。
        elbow = V((.246 * s, .018, 1.004))
        wrist = V((.309 * s, .211, .963))
        if i in (4, 6):
            wrist = V((.233 * s, .229, .963))
        if i == 7:
            wrist = V((.275 * s, .216, .955))
        if i == 5 and s < 0:
            wrist = V((.258 * s, .204, .93))
        palm = wrist + V((.012 * s, .046, .002))
        grip = wrist + V((.016 * s, .063, .022))
    else:
        wrist = V((.283 * s, .100, .801))
        palm = wrist + V((.014 * s, .017, -.045))
        grip = wrist + V((.016 * s, .022, -.070))
    return shoulder, elbow, wrist, palm, grip


def leg(s):
    return (V((.085 * s, .0, .852)), V((.088 * s, .020, .460)),
            V((.099 * s, -.010, .118)), V((.113 * s, .141, .039)))


def torso_weight(z):
    if z <= 1.03:
        return weights("pelvis", "spine", smooth((z - .895) / .14))
    if z < 1.27:
        return weights("spine", "chest", smooth((z - 1.038) / .132))
    return weights("chest", "neck", smooth((z - 1.28) / .056))


def bones(i):
    table = {
        "pelvis": ((0, 0, .840), (0, 0, .964), None),
        "spine": ((0, 0, .964), (0, 0, 1.096), "pelvis"),
        "chest": ((0, 0, 1.096), (0, 0, 1.282), "spine"),
        "neck": ((0, 0, 1.282), (0, 0, 1.345), "chest"),
        "head": ((0, 0, 1.345), (0, 0, 1.670), "neck"),
        "mane": ((0, -.145, 1.488), (0, -.215, 1.06), "head"),
        "train": ((0, -.035, .936), (0, -.076, .370), "pelvis"),
    }
    for s in (-1, 1):
        k = side(s)
        shoulder, elbow, wrist, palm, grip = arm(i, s)
        hip, knee, ankle, toe = leg(s)
        table.update({
            "arm" + k: (shoulder, elbow, "chest"),
            "elbow" + k: (elbow, wrist, "arm" + k),
            "hand" + k: (wrist, palm, "elbow" + k),
            "thigh" + k: (hip, knee, "pelvis"),
            "shin" + k: (knee, ankle, "thigh" + k),
            "foot" + k: (ankle, toe, "shin" + k),
            "hair" + k: ((s * .155, -.024, 1.505), (s * .20, -.113, 1.227), "head"),
            "tail" + k: ((s * .20, -.113, 1.227), (s * .248, -.165, .779), "hair" + k),
            "flap" + k: ((s * .095, .054, .936), (s * .138, .123, .434), "pelvis"),
        })
        if hold(i, s):
            table["prop" + k] = (grip, grip + V((0, 0, .131)), "hand" + k)
        if i == 1 and s < 0:
            pivot = wrist + V((-.039, .025, .016))
            table["hook.R"] = (pivot, pivot + V((0, 0, -.14)), "elbow.R")
        if i == 2 and s > 0:
            anchor = grip + V((-.020, 0, -.096))
            table["wire"] = (anchor, anchor + V((.136, 0, -.38)), "prop.L")
    if i == 3:
        for j in range(4):
            center = lens(j)
            table["lens" + str(j)] = (center, center + V((0, 0, .096)), "chest")
    if i == 4:
        table["whale"] = ((0, -.13, .92), (-.09, -.328, .53), "pelvis")
        table["fin"] = ((-.09, -.328, .53), (-.30, -.50, .38), "whale")
    if i == 5:
        pivot = arm(i, 1)[-1] + V((.009, 0, .046))
        for j in range(11):
            table["fan" + str(j)] = (pivot, pivot + V((0, 0, .10)), "prop.L")
    if i == 6:
        feed = arm(i, 1)[-1] + V((0, -.035, .124))
        table["paper"] = (feed, feed + V((0, 0, .100)), "prop.L")
    if i == 7:
        origin = arm(i, 1)[-1] + V((.127, .028, -.021))
        table["trail"] = (origin, origin + V((0, 0, -.290)), "prop.L")
        table["curl"] = (origin + V((0, 0, -.290)), origin + V((0, 0, -.580)), "trail")
    return table


def armature(i, citizen_id=None):
    data = bpy.data.armatures.new("Skeleton")
    rig = bpy.data.objects.new("CourtRig", data)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    joints = bones(i)
    if citizen_id == 6:
        # 黑伞八根伞骨共用顶端转轴。每块伞面在相邻两根伞骨间分配权重。
        hub = arm(0, 1)[-1] + V((0, 0, .745))
        for j in range(8):
            joints["rib" + str(j)] = (hub, hub + V((0, 0, -.22)), "prop.L")
    for name, (start, end, parent) in joints.items():
        if citizen_id is not None and name.startswith(("mane", "hair", "tail", "train")):
            continue
        b = data.edit_bones.new(name)
        b.head = bpoint(start)
        b.tail = bpoint(end)
        if parent:
            b.parent = data.edit_bones[parent]
    bpy.ops.object.mode_set(mode="OBJECT")
    data.display_type = "OCTAHEDRAL"
    rig.show_in_front = False
    rig.select_set(False)
    return rig


def gait(stride, sprint, t, s):
    """给定脚踝的支撑段与腾空段轨迹，用两段式逆运动学解髋膝夹角。"""
    if not stride:
        return 0., 0., 0., 0.
    q = (t - .25 + (.5 if s < 0 else 0)) % 1.
    if sprint:
        curve = ((0., .280, .0, 0.), (.075, .139, .0, 0.),
                 (.15, -.006, .0, 0.), (.225, -.150, .0, 0.),
                 (.30, -.294, .004, -1.), (.407, -.425, .215, -39.),
                 (.59, -.353, .375, -46.), (.73, -.026, .309, -20.),
                 (.82, .232, .233, -6.), (.906, .390, .172, 8.),
                 (.954, .350, .089, 6.), (1., .280, .0, 0.))
        height = interpolate(((0., -.071), (.119, -.095), (.23, -.075),
                              (.295, -.066), (.39, .006), (.424, .014), (.50, -.071)), q % .5)[0]
    else:
        curve = ((0., .243, .0, 0.), (.125, .116, .0, 0.), (.25, -.010, .0, 0.),
                 (.375, -.136, .0, 0.), (.50, -.263, .0, 0.), (.615, -.258, .084, -17.),
                 (.745, -.095, .120, -19.), (.874, .149, .067, 2.),
                 (.956, .246, .023, 3.), (1., .243, .0, 0.))
        height = -.012 - .040 * cos(TAU * q)**2
    y, lift, toe = interpolate(curve, q)
    lift = max(0., lift)
    dz = .734 + height - lift
    d = hypot(y, dz)
    a, b = hypot(.392, .020), hypot(.342, .030)

    def arg(v):
        return acos(clamp(v, -1., 1.))
    h = atan2(y, dz) + arg((a * a + d * d - b * b) / (2 * a * d))
    k = arg((a * a + b * b - d * d) / (2 * a * b)) - pi
    upper = degrees(h - atan2(.020, .392))
    lower = degrees(k + atan2(.020, .392) + atan2(.030, .342))
    return upper, lower, -upper - lower + toe, height


def pose(i, clip, t):
    """角度正向为前倾、向右、绕竖轴左转。"""
    a = t * TAU
    wave, breath = sin(a), cos(a)
    pulse = sin(a * .5)**2
    beat = sin(a * 2) * pulse
    stride = clip in ("walk", "run")
    sprint = clip == "run"
    # 各角色待机性格由头部角度、呼吸和手势幅度区分。
    trait = (1, -1.8, 3.2, -3.0, 2.6, -2.2, 0, .7)[i]
    body = .58 * breath
    turn = .7 * wave
    nod = 1.1 * breath + .66 * wave
    tilt = trait - .9 * wave
    look = 1.7 * wave - trait
    twist = .0
    reach = .0
    spread = .0
    curl = .0
    roll = .0
    item = .0
    point = .0
    fingers = .0
    height = .0
    offset = .0
    if stride:
        body = (9 if sprint else 3.0) + 1.6 * cos(2 * a)
        turn = (10 if sprint else 6) * wave
        nod = -body * .67 + .85 * sin(a * 2)
        look = -.66 * turn
        tilt = .66 * wave
        twist = -turn * .35
        offset = (.008 if sprint else .014) * cos(a)
    elif clip == "idle":
        # 冠杖保持垂直，歌手合拍，译员看纸，记录者微微翻卷。
        point += (0, 2.1, 9.2, 4.7, 1.7, 3.3, 2.9, 4.6)[i] * pulse
        nod += (0, 2.5, 2.8, 1.2, 1.3, 1.4, 5.9, 3.8)[i] * pulse
        look += (0, 3.1, -3.5, 5.8, -2.5, 3.5, 7.8, 6.5)[i] * pulse
        if i == 2:
            tilt += 2.2 * beat
            curl = 5 * pulse
            spread = 4 * pulse
        elif i == 5:
            item = 7 * beat
            reach = 1.3 * pulse
        elif i == 7:
            item = 2.8 * beat
    elif clip == "speak":
        nod += (4 * beat + 1.8 * sin(3 * a) * pulse)
        look += -8 * wave * pulse
        tilt += -4 * pulse
        turn += -3 * pulse
        reach, spread, curl = 12 * pulse, 11 * pulse + 5 * beat, 31 * pulse + 5 * beat
        fingers = 12 * pulse
    elif clip == "agree":
        nod += pulse * (11 + 4 * cos(a * 2))
        body += 3.4 * pulse
        look -= trait * pulse
        spread, curl = 4 * pulse, 15 * pulse
    elif clip == "object":
        nod -= 4 * pulse
        tilt -= trait * pulse
        look += 17 * beat
        turn -= 9 * pulse
        reach, spread, curl = 39 * pulse, 18 * pulse + 10 * beat, 33 * pulse
        fingers = 26 * pulse
        point = 5 * pulse
    elif clip == "doubt":
        nod += 6 * pulse
        look += 12 * pulse
        tilt += 12 * pulse
        turn += 4 * pulse
        reach, spread, curl = 13 * pulse, -6 * pulse, 37 * pulse
        twist += 2 * pulse
    elif clip == "skill":
        power = sin(pi * t)**3 * (1 - .45 * sin(a))
        body += -4 * beat
        nod += -6 * power
        turn += -14 * wave * pulse
        look -= turn * .65
        tilt += -3 * pulse
        reach, spread, curl = 17 * power, 25 * power, 29 * power
        point = (22 if i == 0 else 31) * power
        item = 20 * beat
    elif clip == "victory":
        nod -= 10 * pulse + 3 * beat
        body -= 4 * pulse
        tilt += 5 * pulse
        turn += 6 * wave
        reach, spread, curl = 23 * pulse, 102 * pulse, 22 * pulse
        point = 18 * pulse
        height = .045 * max(0, sin(a * 1.5))**2 * pulse
    elif clip == "defeat":
        body += 10 * pulse
        nod += 15 * pulse
        tilt += -6 * pulse
        look += 7 * pulse
        turn += -4 * pulse
        curl = -7 * pulse
        point = -3 * pulse
        item = -5 * pulse
    angles = {
        "pelvis": (0, .53 * wave, twist),
        "spine": (body * .48, .56 * wave, turn * .47),
        "chest": (body * .52, -.63 * wave, turn * .53),
        "neck": (.27 * nod, tilt * .28, .3 * look),
        "head": (.73 * nod, tilt * .72, .70 * look),
        "mane": (.79 * nod + .51 * body - 1.9 * (wave + .25 * breath) - (12 if sprint else 2),
                 .76 * tilt + 1.9 * breath, -.69 * look),
        "train": (-26 - 6 * sin(a * 2) if sprint else -8 if stride else -2.5 + 1.2 * wave,
                  -.76 * wave, -twist * .7),
    }
    legs = {s: gait(stride, sprint, t, s) for s in (-1, 1)}
    for s in (-1, 1):
        k = side(s)
        if stride:
            hip, knee, ankle, height = legs[s]
        else:
            hip = knee = ankle = 0.0
        angles["thigh" + k] = (hip, -.40 * wave, 0)
        angles["shin" + k] = (knee, 0, 0)
        angles["foot" + k] = (ankle, 0, 0)
        angles["flap" + k] = (max(0, hip * .57) + max(0, legs[-s][0] * .23) + (4 if sprint else 1.1) + .72 * wave,
                              s * (.80 + .57 * breath), -twist * .36)
        angles["hair" + k] = (nod * .72 + body * .38 - (6 if sprint else 1) + 1.4 * wave,
                              .71 * tilt + 1.3 * breath + s * .65, -look * .64)
        angles["tail" + k] = (nod * .21 + body * .41 + 2.7 * breath,
                              .23 * tilt + 2.9 * wave, -look * .23)
        if hold(i, s):
            lift = point if s == 1 else reach * .40
            swing = -s * wave * (6 if sprint else 5) if stride else .95 * breath
            arm_lift = lift * .53 + swing + body * .52
            lower = lift * .47 - swing * .42 + .53 * wave
            spread_angle = s * (lift * .48 + 1.7 + .8 * wave + (22 if stride and i == 0 else 0))
            angles["arm" + k] = (arm_lift, spread_angle, 0)
            angles["elbow" + k] = (lower, 0, 0)
            angles["hand" + k] = ((-lift + body * .48 - swing * .58) * .62, -.6 * spread_angle, 0)
            # 道具补偿前臂仰角，防止计费杖穿地，饭盆保持水平。
            angles["prop" + k] = ((-lift + body * .48 - swing * .58) * .38 + item * .3,
                                  -.4 * spread_angle + (0 if i == 4 else item),
                                  item if i != 4 else 0)
        else:
            fwd = reach - body * .33 + (.9 * breath if not stride else -s * wave * (37 if sprint else 24))
            side_angle = s * (spread + 2.8 + 1.6 * wave)
            elbow = curl + (34 if sprint else 7 if stride else 1.7 * breath)
            angles["arm" + k] = (fwd, side_angle, roll)
            angles["elbow" + k] = (elbow, 0, fingers * .7)
            angles["hand" + k] = (-fingers * .75, fingers * .4, -fingers)
            if i == 1:
                angles["hook.R"] = (3 * breath, -12 + 4 * wave, 0)
    if i == 2:
        angles["wire"] = (7 + 4 * breath, 7 + 6 * wave + item * .5, 8 * wave + item * 1.33)
    if i == 3:
        for j in range(4):
            sign = 1 if j % 2 else -1
            sway = 5 * sin(a + j * pi * .5)
            skill = pulse if clip == "skill" else 0
            angles["lens" + str(j)] = (
                body + 4 * breath + 9 * skill,
                sign * (sway + 21 * skill),
                -turn * .78 + sign * (3 * wave + 24 * skill)
            )
    if i == 4:
        splash = pulse if clip in ("skill", "victory") else 0
        angles["whale"] = (-4 - 5 * breath - (14 if stride else 0), 4 * wave, 6 * wave + 7 * splash)
        angles["fin"] = (7 * wave - 12 * splash, 6 * breath + 7 * splash, 10 * breath)
    if i == 5:
        open_angle = (.33 if clip == "doubt" else .07 if clip in ("walk", "run") else .02) * pulse
        if clip == "skill":
            open_angle = .89 * smooth(t / .22) * smooth((.55 - t) / .33)
        if clip == "defeat":
            open_angle = .77 * pulse
        for j in range(11):
            angles["fan" + str(j)] = (0, (j - 5) * 10.8 * open_angle, 0)
    if i == 6:
        angles["paper"] = (3 * wave + item * .19, 0, 0)
    if i == 7:
        angles["trail"] = (6 * wave + 2, 1.7 + 2.3 * breath, 4.4 * wave)
        angles["curl"] = (6 * breath, 2.5 * wave, 3.7 * breath)
    return angles, (offset, 0, height)


def tap_pose(frame):
    """右手以肩肘两段逆运动学敲击盆沿。第 20、35 帧为触盆点。"""
    gain = smooth(frame / 15) * smooth((56 - frame) / 15)
    tap = max(smooth(1 - abs(frame - center) / 6) for center in (20, 35))
    a, b, c, d, _ = arm(4, -1)
    # 盆外径 0.32 米，前指贴近左侧盆沿。两次击打之间回退约 8 厘米。
    # 模板中指腹比旧手套更圆，击打时补偿 7 毫米的横向和 4 毫米的高度。
    finger = V((.077 - .080 * (1 - tap), .289 - .025 * (1 - tap), 1.070 + .050 * (1 - tap)))
    aim = V((.895, .429, .14 - .30 * tap)).normalized()
    wrist = finger - aim * .113
    line = wrist - a
    distance = line.length
    f = line.normalized()
    u, v = (b - a).length, (c - b).length
    along = (u * u + distance * distance - v * v) / (2 * distance)
    pole = V((-.85, .32, -.82))
    axis = (pole - f * pole.dot(f)).normalized()
    joint = a + f * along + axis * max(0, u * u - along * along)**.5
    upper = bpoint(b - a).rotation_difference(bpoint(joint - a))
    lower = bpoint(c - b).rotation_difference(bpoint(wrist - joint))
    hand = bpoint(d - c).rotation_difference(bpoint(aim))
    return gain, {"arm.R": upper, "elbow.R": upper.inverted() @ lower,
                  "hand.R": lower.inverted() @ hand, "arm.L": Quaternion(),
                  "elbow.L": Quaternion(), "hand.L": Quaternion(), "prop.L": Quaternion()}


def animate(rig, i, citizen_id=None):
    bpy.context.scene.render.fps = FPS
    animation = rig.animation_data_create()
    bases = {bone.name: bone.matrix_local.to_quaternion() for bone in rig.data.bones}
    for clip, count in CLIPS.items():
        action = bpy.data.actions.new(clip)
        action.use_fake_user = True
        animation.action = action
        step = 1 if clip in ("walk", "run") or (clip == "skill" and i == 4) else 2
        frames = range(0, count + 1, step)
        previous = {}
        for frame in frames:
            angles, translation = pose(i, clip, frame / count)
            if citizen_id is not None:
                from choir import gesture
                gesture(citizen_id, clip, frame / count, angles)
                if citizen_id == 6:
                    for j in range(8):
                        angles["rib" + str(j)] = (0, 0, 0)
            world = {}
            gain, target = tap_pose(frame) if i == 4 and clip == "skill" else (0, {})
            for name, (bend, side_angle, turn) in angles.items():
                if name not in bases:
                    continue
                b = rig.pose.bones[name]
                rotation = (Quaternion((0, 0, 1), radians(turn))
                            @ Quaternion((0, 1, 0), radians(-side_angle))
                            @ Quaternion((1, 0, 0), radians(-bend)))
                if name in {"spine", "chest", "neck", "head"}:
                    rotation = (Quaternion((0, 0, 1), radians(turn))
                                @ Quaternion((0, 1, 0), radians(side_angle))
                                @ Quaternion((1, 0, 0), radians(bend)))
                parent = world.get(b.parent.name, Quaternion()) if b.parent else Quaternion()
                if citizen_id == 6:
                    t = frame / count
                    if name == "prop.L":
                        tilt = 1.25 * sin(TAU * t)
                        if clip == "skill":
                            # 开合时先往外让伞，完全撑起后回到帽檐上方。
                            centered = smooth((t - .395) / .067) * smooth((.605 - t) / .067)
                            tilt = 19 * sin(pi * t)**2 - 23 * centered
                        rotation = parent.inverted() @ Quaternion((0, 1, 0), radians(tilt))
                    if name.startswith("rib") and clip == "skill":
                        u = int(name[-1]) * TAU / 8
                        opening = smooth((t - .275) / .16) * smooth((.725 - t) / .16)
                        rotation = Quaternion((-cos(u), -sin(u), 0), radians(65 * opening))
                if name in ("hook.R", "wire"):
                    rotation = parent.inverted() @ rotation
                # 握柄的旋转主要由手腕带动，保留少量器物相对运动。
                if citizen_id is None and i not in (1, 4, 6):
                    if name.startswith("hand.") and ("prop" + name[-2:]) in angles:
                        dx, dy, dz = angles["prop" + name[-2:]]
                        item = (Quaternion((0, 0, 1), radians(dz))
                                @ Quaternion((0, 1, 0), radians(-dy))
                                @ Quaternion((1, 0, 0), radians(-dx)))
                        rotation = rotation @ Quaternion().slerp(item, .932)
                    elif name.startswith("prop."):
                        rotation = Quaternion().slerp(rotation, .068)
                # 托举手和器物共用保持水平的姿态，避免手指穿过盆底与打印机。
                if i in (4, 6) and name == "hand.L":
                    angle = radians(.66 * sin(TAU * frame / count))
                    rotation = parent.inverted() @ Quaternion((0, 1, 0), angle)
                elif i in (4, 6) and name == "prop.L":
                    rotation = Quaternion()
                if name in target:
                    rotation = rotation.slerp(target[name], gain)
                world[name] = parent @ rotation
                q = bases[name].inverted() @ rotation @ bases[name]
                if name in previous and q.dot(previous[name]) < 0:
                    q.negate()
                previous[name] = q
                b.rotation_mode = "QUATERNION"
                b.rotation_quaternion = q
                b.keyframe_insert("rotation_quaternion", frame=frame, group=name)
                if name == "pelvis":
                    b.location = bases[name].inverted() @ bpoint(translation)
                    b.keyframe_insert("location", frame=frame, group=name)
                if name == "paper":
                    t = frame / count
                    rise = smooth(t / .22) * smooth((.80 - t) / .51)
                    b.scale = (1, 1 - .80 * rise if clip == "skill" else 1, 1)
                    b.keyframe_insert("scale", frame=frame, group=name)
        animation.action = None
    for b in rig.pose.bones:
        b.rotation_quaternion.identity()
        b.location = (0, 0, 0)
    animation.action = bpy.data.actions["idle"]
    bpy.context.scene.frame_start = 0
    bpy.context.scene.frame_end = CLIPS["idle"]
    bpy.context.scene.frame_set(0)
