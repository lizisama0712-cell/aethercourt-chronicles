# 衣装版型与离线重建

这份目录保留了本作直接使用的五件 MakeHuman Community 服饰网格、原始数值数据、授权原文及重建程序。五件作品的原作者均为 **MargaretToigo**。下表的资产包链接可核对各件的作者与 CC0 标注。

| 本地 OBJ（同名输入为 NPZ） | 作者发布记录 | 游戏内使用 |
| --- | --- | --- |
| [toigo_long_full_skirt](toigo_long_full_skirt.obj) | [skirts01，编号 1727](https://static.makehumancommunity.org/assets/assetpacks/skirts01.html) | 灰数、灯墟、余千询、宛暗慧的长裙 |
| [toigo_skirt_with_lace_ruffle](toigo_skirt_with_lace_ruffle.obj) | [skirts01，编号 1731](https://static.makehumancommunity.org/assets/assetpacks/skirts01.html) | 极墨、蔚湛思、智乐美的短裙 |
| [toigo_ankle_boots_female](toigo_ankle_boots_female.obj) | [shoes01，编号 1738](https://static.makehumancommunity.org/assets/assetpacks/shoes01.html) | 灰数、狂燧、极墨、余千询、宛暗慧的靴楦 |
| [toigo_mj_cloth_shoes](toigo_mj_cloth_shoes.obj) | [shoes01，编号 1700](https://static.makehumancommunity.org/assets/assetpacks/shoes01.html) | 灯墟、蔚湛思、智乐美的搭扣鞋 |
| [toigo_lace_frill_socks](toigo_lace_frill_socks.obj) | [underwear04，编号 1078](https://static.makehumancommunity.org/assets/assetpacks/underwear04.html) | 灯墟、蔚湛思、智乐美的花边袜 |

## 来源与许可

数据取自 [Heaven3D 的 MakeHuman 数值资产目录](https://github.com/lolgg313/Heaven3D/tree/14bc4c5084beaecfbfef8efc1218c875c00028a1/packages/mh_characters/assets)，锁定提交 `14bc4c5084beaecfbfef8efc1218c875c00028a1`。该项目的[资产许可说明](https://github.com/lolgg313/Heaven3D/blob/14bc4c5084beaecfbfef8efc1218c875c00028a1/packages/mh_characters/ASSETS_LICENSE.md)将服饰、基准人体与形态数据列为 CC0 1.0。原说明副本见 [ASSETS_LICENSE.md](ASSETS_LICENSE.md)，[CC0 法律文本](CC0-1.0.txt)取自 [Creative Commons](https://creativecommons.org/publicdomain/zero/1.0/legalcode.txt)。

[sources.json](sources.json) 逐项列出了原始地址、精确的 GitHub 文件链接、来源包、作者、角色编号、顶点及三角形数量、校验值。这里的 CC0 标注适用于列出的外部资产。本目录无需下载或执行 Heaven3D 引擎代码。

## 制作流程

1. `inputs/` 中五份服饰 NPZ 保持原样。`reference.npz` 提取了 MakeHuman 基准顶点、人体索引和两组体形差分，用来确定原始服饰参考形状。这里没有导出参考人体网格。
2. [rebuild_wear.py](rebuild_wear.py) 用三角形重心插值与局部量尺补偿恢复每件服饰的空间位置。输出 OBJ 保留原有三角拓扑和 UV，单位为米，正 Y 向上，正 Z 朝前。
3. [cloth_pattern.py](../../scripts/cloth_pattern.py) 与 [cloth_limbs.py](../../scripts/cloth_limbs.py) 读取上述 OBJ，合并同位置接缝，按照角色调整腰围、裙长、前后落差、褶深、鞋头和袜口，加入顶点色并重新分配动画骨权。
4. [garment.py](../../scripts/garment.py) 分别调用圣堂法衣、舞台服、海洋围裙和东方交领等裁片脚本。上衣、外袍、袖片、罩裙、金属绣边、配饰、蔚湛思的双骨鲸尾及宛暗慧的兜帽均在本作脚本内单独建模。

## 重建与验证

在本目录运行以下命令。建议 Python 3.11 或更新版本，安装 NumPy 后无需联网。第一条命令仅校验，第二条把重建结果另存到指定目录。

```powershell
python rebuild_wear.py
python rebuild_wear.py --out .\my-obj
```

若已有上述提交的本地仓库，可从原始数值数据重新生成精简输入。请把 `D:\Heaven3D` 替换成该仓库的位置。

```powershell
python rebuild_wear.py --assets D:\Heaven3D\packages\mh_characters\assets --inputs .\my-inputs --out .\my-obj
```

脚本核对原始 NPZ 的 SHA-256，并将 OBJ 换行统一为 LF 后再校验内容。正常构建游戏和人物时直接读取目录中的五件 OBJ，无需提前执行这些命令。

