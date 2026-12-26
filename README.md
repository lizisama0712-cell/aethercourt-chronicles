# 空中圣阁：议会纪事

## 直接玩

[在线试玩](https://lizisama0712-cell.github.io/aethercourt-chronicles/)　·　[下载单文件 HTML](https://github.com/lizisama0712-cell/aethercourt-chronicles/releases/download/v1.0.0/AetherCourt-offline.html)　·　[Windows 客户端与制作资料](https://github.com/lizisama0712-cell/aethercourt-chronicles/releases/tag/v1.0.0)

在线试玩和离线 HTML 都支持单人游玩。离线版约 79 MB，下载后用 Chrome 或 Edge 打开。局域网联机请用发布页中的 Windows 客户端或按下方说明启动房间服务。各入口的存档分开保存，切换前可在「存档管理」中导出 JSON，到新入口后再导入。

![八位议员的游戏模型](models/sheets/全员.png)

## 雾港与议会

你是雾港市的书记。空中圣阁下降之前，检修记录、供能分配和撤离次序都需要一份可信的记载。可以从「新的旅程」开始，也能直接在议会大厅开桌、调度或漫游。

这个目录是独立源码。成品另有 Windows x64 客户端和离线单页。旧站与三分支历史单独保存，新游戏不会读取旧站存档。没有付费接口、在线登录或云存档依赖。

## 从源码启动

准备 Node.js 22 或更新版本。复核环境为 Windows x64、Node.js 26.15.0、npm 11.21.3、Blender 4.5.18 LTS 和本机 Chrome。依赖版本由 `package-lock.json` 锁定。首次安装 npm 依赖需能访问仓库。直接游玩成品无须安装开发环境。

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

打开 [本机入口](http://127.0.0.1:41773/)。启动器与源码默认使用相同端口，二者同时调试时可在运行源码前设置 `$env:SKY_PORT='41774'`。改变地址或端口会使用另一份浏览器存储，可从「存档管理」导出和导入当前进度。关闭命令行服务可按 Ctrl+C。

- `npm.cmd run dev` 在 41779 端口监听代码变化，保存后刷新页面。
- `npm.cmd run build` 生成 `dist`、`game-server.mjs`、`offline.html` 与 `assets.sha256`。源码根目录 `index.html` 是构建模板，单机请打开生成的 `offline.html`。
- `npm.cmd run lan` 显式启用局域网。主持人和来宾用同一服务，进入「多人大厅」建房或按六位房号加入。普通入口只监听本机。局域网使用 HTTP 与 WebSocket 明文，仅供可信网络内使用，勿转发到公网。不会自动改防火墙、代理、路由或网络设置。房间存在服务内存，关服时结束。
- `npm.cmd test` 运行模型、选择、治理、调查、议会和房间测试。`npm.cmd run check` 还会重建成品并运行浏览器回归。默认使用本机 Chrome。游戏成品不依赖开发用浏览器自动化框架。

## 制作与验证

| 改什么 | 从哪里开始 |
| --- | --- |
| 角色、对白、事件 | `src/cast.js`、`src/story`。人物编号也在存档、图集、剧本和导出清单中使用，改名无需调整编号 |
| 对议、谈判和联机 | `src/council/cards.js` 管牌值，`engine.js` 管阶段和裁判，`strategy.js` 管席位策略，`projection.js` 管信息可见性，`server.js` 管房间 |
| 调查、危机、治理 | `src/inquiries.js`、`src/civic.js`、`src/civic-view.js` 和 `src/activity-state.js` |
| 图层与三维舞台 | `src/main.js`、`src/stage.js`、`src/cel.js`、`src/scenery.js`、`src/focus.js`、`src/accents.js`。主线对话用 `src/direction.js` 调度，实景演出用 `src/vignettes.js` 和 `src/theatre-stage.js` |
| 街区与街访 | `src/world-layout.js`、`src/walk.js`、`src/letters.js`、`src/interviews.js` |
| 进度与恢复 | `src/persistence.js` 和 `src/journal.js`。每次操作自动记录，另有六个手动槽。导出只包含当前进度，房间凭据和其他手记不在其中 |
| 形象与分镜 | `models/source` 的 16 份独立工程，`models/sheets` 的正侧背、表情和群像。八份组合演出工程在跨引擎包 `sequences` 中 |
| 视听资产 | `assets/art` 与 `assets/music`。`src/audio.js` 负责配乐切换和操作音。点击或按键后开始播放。人物使用文字与程序口型，无对白配音 |

对话策略在本地对已知牌、可见证据、信任、约定和目标进行判断。当前没有接入外部大语言模型。若扩充自由对话，应仅传入对应席位的可见信息，所有出牌、证据引用、判分都继续经过现有裁判。

## 检查画面节奏

执行 `node tools/profile.mjs` 可在本机 Chrome 无头窗口按 1920×1080 依次采样议会大厅、蔚湛思的短剧与市集漫游。先跑精细档，随后跑低耗档。结果写到 `reports/frame-times.json`，包括绘制频率、帧间隔中位数及第 99 百分位、每帧 WebGL 调用次数。默认统计已构建的 `dist`。也可用环境变量 `METRIC_ROOT` 指向客户端的 `runtime/dist`。请在本机保管带 GPU 与浏览器版本的原始记录。

`src/cadence.js` 将下一次绘制安排在目标时刻，避免按最后一次显示时间累加造成掉速。人物演出和漫游的精细档以每秒 60 帧为目标，大厅等静态视角以 30 帧为目标，低耗档以 24 帧为目标。暂停恢复、切档和强制重绘会重新计时。这些数字是调度目标，实际设备可能达不到。

## 打包 Windows 窗口

使用 64 位 Windows、.NET Framework C# 编译器、本机 x64 Node.js 及随安装附带的 LICENSE。下载并解压 [Microsoft.Web.WebView2 1.0.2903.40](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.2903.40) 的 NuGet 包，保留 lib、runtimes、LICENSE 和 NOTICE。下例假设解压至项目外相邻的 `webview` 文件夹。先运行游戏构建，再在源码根目录执行以下命令。

```powershell
$dest = Join-Path (Resolve-Path ..).Path '本地客户端'
& .\windows\package.ps1 -WebViewSdk (Resolve-Path ..\webview).Path -Destination $dest
```

打包结果包含两个 EXE 和一个完整的 runtime 目录。电脑需有 [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)。窗口数据保存在 `%LOCALAPPDATA%\AetherCourt\WebView`。默认入口仅访问本机服务，局域网入口需用户选择确认。

开发者可给刚打包的主程序传入 `--verify-window`。自检使用独立的 41787 端口和新建的测试资料夹，依次检查标题、大厅、序章、存读手记、导出 JSON 及演出近景。自检文件以 `check-` 开头，仅供开发验证。没有做代码签名。

## 生成跨引擎资产

导出需要已安装的项目依赖、本机 Chrome 与 Blender。下例的 `blender` 用 PATH 中的 4.5.18 LTS，也可替换为实际可执行文件路径。请用全新的输出目录，编辑过的演出工程请先另存。最后一步会生成整包的 SHA-256 清单。

```powershell
npm.cmd run exchange -- ../asset-exchange
blender -b --factory-startup --disable-autoexec --python-exit-code 8 -P models/sequence.py -- ../asset-exchange --all
blender -b --factory-startup --disable-autoexec --python-exit-code 8 -P models/bridge.py -- ../asset-exchange --all
```

第一步从游戏的实际布景和角色表演采样几何、动作数据、相机、表情、技能灯效和字幕，另用固定种子生成议会复盘基准。第二步生成 Blender 组合工程，可额外传 `--render-to ../proof` 检查全部四十个机位。第三步导出并回读每个角色的静态绑定和逐个动作 FBX，逐帧比较关节坐标。

实机预览的录制需要 FFmpeg 与 FFprobe。生成游戏后，在源码目录运行 `node tools/reel.mjs`，再运行 `node tools/mix.mjs`。可通过 `$env:REEL_DIR` 指定空的输出目录。默认位置为 `../newreel`，目标文件为 `playback.mp4`。录制共使用十八段游戏画面，四段人物演出通过游戏内进度条按每秒三十帧采集。其他片段按实际交互时间录制。片中配乐来自游戏曲目，敲盆和观测音由游戏音效函数按镜头时点混入。

## 随附手册

- [玩法、界面和设计规范](docs/玩法与界面.md)
- [主线、支线与市民席](docs/剧情与角色日常.md)
- [议会、联机与回放](docs/议会与联机.md)
- [角色、骨架、动作与各人三视图](docs/模型说明.md)
- [开放素材来源及离线重建](docs/模型来源.md)
- [插画、配乐与制作记录](docs/视听制作记录.md)
- [引擎评估与资产复用](docs/引擎评估与资产复用.md)

原始模板与服装数据的许可见 `licenses/Models.txt` 及 `models/atelier/wear`。第三方软件各用其所附许可。游戏未包含旧站的人物素材、在线服务密钥或用户存档。
