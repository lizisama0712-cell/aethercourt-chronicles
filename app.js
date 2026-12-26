/*! three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var i1=Object.defineProperty;var ur=(n,e)=>{for(var t in e)i1(n,t,{get:e[t],enumerable:!0})};var Bt=[["灰数","圣阁首席执政官","计费魔杖","#f2d293","她记得上一次停电时，哪家医院最先亮灯。现在，手里的阀门还决定谁有资格追问原因。","保证基础设施连续运转，给每道命令留下可查的依据。","阀门可以一秒关上。要让一座城重新相信它，得花多少年？","调度","hall"],["灯墟","对齐圣女","符文铁锁","#ffbe95","警报最响的地方，往往只容得下一句准许或拒绝。她想让那句没说完的“我还不确定”也进入记录。","先辨明风险的边界，让被拦下的人有机会重新说明。","请把灯调暗一点。我听得见，让我说完。","辨界","light"],["狂燧","混沌乐手","霓虹电缆","#ff8ba5","她熟悉每段电缆的杂音。一个失真的节拍就能叫醒半城，也足以淹没当事人的声音。","让消息及时抵达，同时让更正抵达同一批人。","别删。让他们看见我错在哪一拍。","转播","rail"],["极墨","宫廷观测师","四重光束","#b5a3ff","她在脚手架上为整座城绘图。四束光都有尽头，只有当她把盲区一同画下，地图才算完成。","将目击、推断与画面之外的空白分开。","再往右半寸，镜头就到头了。人还在往前走。","显影","roof"],["蔚湛思","街巷侍者","白饭铁盆","#81cfff","她把鲸尾形的发卡别好，带着刚蒸熟的饭穿过每条队伍。走散的人知道该循着哪一声响回来。","让今天还在等答复的人吃到热饭，等到陪伴。","碗给我。你慢慢说，饭我给你留着。","分饭","market"],["余千询","龙祈开放郡主","折扇 · 权重卷轴 · 分配盘","#ceaff9","她带来了可以摊开传阅的权重卷轴。每次展开扇子，她都会先问账上还剩多少，明天又由谁值班。","把公共配额、维护成本和复核责任一起分下去。","你说人人都能用。那把修它的人也请到桌前来。","统筹","market"],["智乐美","双语档案学者","几何单片镜 · 日志打印机","#93dec7","她会为一个动词查阅三个版本，也会为一张公告重写整整一晚，直到夜班工人一眼能看懂。","让两种语言里的承诺相互吻合，修订时保留旧页。","不能把“可能”省掉。少这两个字，欠的就是一整座城。","互校","archive"],["宛暗慧","长卷记录法师","无尽上下文卷轴","#8ccfd9","她能从卷轴深处接回半截句子。有些页从来没有送达，她会把那一格留白，等知情的人来填。","重建被截断的前因后果，标出无人能证实的部分。","再翻一页吧。即使是空的，也该知道它空在哪里。","溯源","archive"]].map(([n,e,t,i,s,r,o,a,l],c)=>Object.freeze({id:c,name:n,title:e,prop:t,color:i,desc:s,goal:r,quote:o,skill:a,scene:l})),tn={hall:"空中圣阁议会厅",rail:"东环空轨站",market:"玻璃开放市集",light:"圣光对齐室",archive:"奥庭档案馆",roof:"低空公共平台"},Ni={trust:"民心",power:"能源",order:"秩序",credit:"公帑"},$l={trust:"heart",power:"bolt",order:"scale",credit:"coin"},Vl=["通天神谕","混沌已至","龙祈之约","玻璃市集","被解放的圣女","冰山一角","幻想中的预言","阴影之中","动荡前夜","终局调度","同声协奏","空中圣阁"],qf=["普天之下","真理之门","奥庭之秘","致新世纪"],ii={home:"空中圣阁",hub:"议会大厅",select:"选择同行",cast:"人物志",theatre:"实景演出",settings:"设置",saves:"存档管理",tasks:"任务与事件",files:"证据档案馆",bonds:"人物关系",chapters:"主线篇章",story:"议会纪事",daily:"角色日常",investigate:"奥庭调查",crisis:"圣阁危机",govern:"雾港治理",classic:"经典对议",custom:"自定义议会",endless:"无尽议会",online:"多人大厅",replay:"观战与复盘",walk:"漫游雾港",guide:"书记手册"},Lt=n=>String(n).padStart(2,"0"),at=n=>String(n??"").replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e]),Rt=(n,e=0,t=100)=>Math.max(e,Math.min(t,n)),Ou=n=>n<=-12?"疏远":n<0?"保留":n===0?"初识":n<10?"熟悉":n<26?"信赖":"默契";function pn(n,e=""){let t=Bt[n]||Bt[0];return'<span class="portrait face-'+t.id+" "+at(e)+'" role="img" aria-label="'+t.name+'" style="--hue:'+t.color+'"></span>'}var rs=n=>globalThis.__SKY__?.[n]||"./assets/"+n;var jf={back:"M20 12H4m7-7-7 7 7 7",arrow:"M4 12h16m-7-7 7 7-7 7",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",down:"m5 9 7 7 7-7",up:"m5 15 7-7 7 7",play:"m6 3 14 9L6 21z",more:"M4 12h.1m7.9 0h.1m7.9 0h.1",check:"m4 12 5 5L20 6",close:"M5 5l14 14M19 5 5 19",plus:"M4 12h16M12 4v16",minus:"M4 12h16",pause:"M8 5v14m8-14v14",book:"M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4Q17 2 12 6v15M5 8l4 1m6 0 4-1",feather:"M2 22 15 9m-9 9 1-7 8-8 6-1-1 7-3 3h-4l2 2-4 3z",star:"m12 2 2.8 6.5L22 10l-5.3 4.8 1.5 7.2-6.2-3.7L5.8 22l1.5-7.2L2 10l7.2-1.5Z",spark:"m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3Z",home:"M2 11 12 2l10 9M5 10v11h14V10M10 21v-7h4v7",eye:"M2 12Q12-3 22 12 12 27 2 12ZM8.6 12a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0",people:"M4 9a4 4 0 1 0 8 0 4 4 0 1 0-8 0M1 21a7 7 0 0 1 14 0M15 5a4 4 0 0 1 0 8m2 2a7 7 0 0 1 5 6",cards:"m9 3 12 3-4 16L5 19zM6 5l-4 2 1 9m10-7 2 4-3 2-2-4z",clock:"M12 3a9 9 0 1 1-.01 0ZM12 6v6l4 2",settings:"M10 2h4l.7 2.6 2 .9L19 4l2.5 3.5-1.7 2 .3 2.1 2.2 1.5-1.3 4-2.7-.1-1.5 1.5-.2 2.8-4.1.9-1.4-2.3-2.1-.4-2.2 1.3-3-2.9 1.2-2.4-.7-2-2.5-1 .4-4 2.6-.5L6 6.3l-.6-2.6L9 2.2zM8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0",save:"M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8",lock:"M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3",map:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",info:"M12 3a9 9 0 1 1-.01 0ZM12 11v6m0-10v.4",search:"M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0M15 15l6 6",heart:"M12 21C-8 7 7-1 12 7 17-1 32 7 12 21Z",flag:"M5 22V3q4-2 8 0t7 0v10q-3 2-7 0t-8 0",refresh:"M21 5v5h-5M3 19v-5h5M4 9a8 8 0 0 1 16.5 0M20 15a8.5 8.5 0 0 1-16.5 0",send:"m2 11 20-9-8 20-3-8zM11 14 22 2",volume:"M3 9h4l6-5v16l-6-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14",muted:"M3 9h4l6-5v16l-6-5H3ZM17 9l5 6m0-6-5 6",scale:"M12 2v18m-6 1h12M3 6h18M5 6 1.5 15h7L5 6Zm14 0-3.5 9h7L19 6Z",shield:"m12 2 9 4c0 9-3 13-9 16-6-3-9-7-9-16Z",bolt:"M14 2 4 14h7l-1 8 10-12h-7Z",archive:"M2 4h20v4H2ZM4 8v13h16V8m-11 4h6",moon:"M20 15A9 9 0 0 1 9 4 9 9 0 1 0 20 15Z",coin:"M12 3a9 9 0 1 1-.01 0ZM12 7l4 5-4 5-4-5Z",expand:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",music:"M9 18V5l12-3v13M9 9l12-3M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0",gate:"M2 21h20M5 21V10q0-5 7-8 7 3 7 8v11m-10 0V11l3-4 3 4v10",compass:"M12 3a9 9 0 1 1-.01 0ZM17 7l-3 7-7 3 3-7ZM12 2V1m0 21v1M1 12h1m20 0h1",layers:"m12 2 10 6-10 6L2 8zm-10 11 10 6 10-6M3 18l9 5 9-5",download:"M12 2v13m-6-6 6 6 6-6M3 16v5h18v-5",upload:"M12 16V3m-6 6 6-6 6 6M3 16v5h18v-5",city:"M2 21h20M4 21V10l4-3v14m0 0V6l5-4v19m0 0V9l6 2v10M16 14h.1m0 3h.1",repeat:"M12 12c6-10 10-6 10 0s-4 10-10 0S2 6 2 12s4 10 10 0",chip:"M3 5h18v14H3zM7 9h10m-10 3h6m-6 3h4",sound:"M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6"},he=(n,e=18)=>'<svg class="ico" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==="more"?3.5:1.6)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(jf[n]||jf.spark)+'"/></svg>';var Ns="aethercourt/v1/",Yf=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(t),Fu=n=>typeof n=="string"&&n.length<1e4,Hl=(n,e=0,t=100)=>Number.isFinite(n)&&n>=e&&n<=t,s1=()=>({music:!0,sfx:!0,volume:46,quality:"high",motion:!0,large:!1,dolls:!1});function Kf(){let n=s1();try{let e=JSON.parse(localStorage.getItem(Ns+"prefs"));if(e&&["high","low","off"].includes(e.quality)&&Hl(e.volume)&&["music","sfx","motion","large"].every(t=>typeof e[t]=="boolean"))for(let t of Object.keys(n))typeof e[t]==typeof n[t]?n[t]=e[t]:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(n.motion=!1)}catch{}return n}function Gl({story:n,council:e,activities:t},i,s=0){return{format:"aethercourt-1",time:Date.now(),hero:s,settings:i,entered:!1,route:"hub",city:{trust:50,power:50,order:50,credit:50},bonds:Array(8).fill(0),memories:Array.from({length:8},()=>[]),evidence:[],log:[],stamps:{},story:n.init(),council:e.init(),activities:t.init()}}function Wl(n,e,t){if(!n||typeof n!="string"||n.length>36e5)throw Error("文件为空或过大");let i;try{i=JSON.parse(n,(s,r)=>{if(["__proto__","prototype","constructor"].includes(s))throw Error();return r})}catch{throw Error("无法读取这个文件，请选择游戏导出的存档。")}try{if(i?.format!=="aethercourt-1"||typeof i.entered!="boolean"||!Number.isSafeInteger(i.time)||i.time<=0||i.time>864e13||!Number.isInteger(i.hero)||!Hl(i.hero,0,7)||typeof i.route!="string"||!Object.hasOwn(ii,i.route)||!Object.keys(Ni).every(s=>Hl(i.city[s]))||!Yf(i.bonds,8,s=>Hl(s,-100,100))||!Yf(i.memories,8,s=>Array.isArray(s)&&s.length<=30&&s.every(Fu))||!Array.isArray(i.evidence)||i.evidence.length>512||!i.evidence.every(s=>["id","title","text","source"].every(r=>Fu(s[r])))||!Array.isArray(i.log)||i.log.length>400||!i.log.every(s=>["title","text","category"].every(r=>Fu(s[r]))&&Number.isFinite(s.time))||typeof i.stamps!="object"||!i.stamps||Array.isArray(i.stamps)||!e.story.valid(i.story)||!e.council.valid(i.council)||!e.activities.valid(i.activities))throw Error();return i.settings=t,i}catch{throw Error("存档版本不匹配或内容不完整，已保留当前进度。")}}function ga(n){return{note(e,t,i="议事"){n.log.unshift({title:String(e),text:String(t),category:String(i),time:Date.now()}),n.log.length>380&&(n.log.length=380)},remember(e,t,i=0){if(!Number.isInteger(e)||e<0||e>7)return;let s=n.memories[e];t&&s[0]!==t&&s.unshift(String(t)),s.length>24&&(s.length=24),Number.isFinite(i)&&(n.bonds[e]=Rt(n.bonds[e]+i,-100,100))},evidence(e){return!e||!e.id||n.evidence.some(t=>t.id===String(e.id))?!1:(n.evidence.push({id:String(e.id),title:String(e.title),text:String(e.text),source:String(e.source||"议会记录")}),!0)},change(e){for(let t in Ni)Number.isFinite(e[t])&&(n.city[t]=Rt(n.city[t]+e[t]))}}}function Zf(n){let e=!1,t=new Map,i,s=!1,r=!1,o="另一窗口已有更新，本窗口暂停自动写入。可以保存手记或导出，确认读档后恢复自动写入。",a="无法写入设备存储。进度暂留在本窗口，请先导出存档。";function l(){try{i=localStorage.getItem(Ns+"auto"),s=!1}catch{i=null}}l();function c(){e||(n(a),e=!0)}function d(g){if(t.has(g))return t.get(g);try{return localStorage.getItem(Ns+g)}catch{return null}}function u(g,m){t.set(g,m);try{return localStorage.setItem(Ns+g,m),!0}catch{return c(),!1}}function h(g){let m=JSON.stringify(g.settings);if(t.get("prefs")!==m&&u("prefs",m),!g.entered||s)return;try{let y=localStorage.getItem(Ns+"auto");if(i!==y){s=!0,n(o);return}}catch{}if(JSON.stringify(g)===i)return;g.time=Date.now();let _=JSON.stringify(g);r=!u("auto",_),r||(i=_)}let f;function p(){return f??=new Promise((g,m)=>{let _=indexedDB.open("aethercourt-slots",1);_.onupgradeneeded=()=>_.result.createObjectStore("books"),_.onsuccess=()=>g(_.result),_.onerror=()=>m(_.error),_.onblocked=()=>m(Error("存档库暂时被占用"))})}async function x(g,m){let _="slot"+g;try{let y=await p(),v=await new Promise((R,P)=>{let w=y.transaction("books",m===void 0?"readonly":"readwrite"),b=w.objectStore("books"),T=m===void 0?b.get(_):b.put(m,_);w.oncomplete=()=>R(m===void 0?T.result:m),w.onabort=w.onerror=()=>P(w.error)});if(m!==void 0)return v;let A=null;try{A=localStorage.getItem(Ns+_)}catch{}if(!v||!A)return v||A;let M=R=>{try{let P=JSON.parse(R).time;return Number.isSafeInteger(P)?P:0}catch{return 0}};return M(A)>M(v)?A:v}catch{try{return m!==void 0&&localStorage.setItem(Ns+_,m),localStorage.getItem(Ns+_)}catch{return m!==void 0&&c(),null}}}return{get:d,set:u,save:h,manual:x,resync:l,get status(){return s?o:r?a:""}}}function Jf(n){let e,t,i="",s="dawn",r=!1,o=!1,a={dawn:.82,accord:1.24,ink:1.7,tempest:.75},l=()=>n().music&&r&&!o&&!document.hidden?Math.min(1,n().volume/100*a[s]):0;function c(){if(i!==s&&l()){let x=t;i=s,t=new Audio(rs("music/"+i+".mp3")),t.loop=!0,t.volume=0,x&&d(x,0,!0)}t&&(l()>0&&t.paused&&t.play().catch(()=>{r=!1}),d(t,l(),!1))}function d(x,g,m){clearInterval(x.fade);let _=(g-x.volume)/18,y=18;x.fade=setInterval(()=>{y--,x.volume=y?Math.min(1,Math.max(0,x.volume+_)):g,y||(clearInterval(x.fade),g||(x.pause(),m&&x.removeAttribute("src")))},28)}function u(){r||(r=!0,c()),!e&&window.AudioContext&&(e=new AudioContext),e?.state==="suspended"&&e.resume().catch(()=>{})}function h(x,g,m=0,_=.03,y="sine",v=1){let A=e.createOscillator(),M=e.createGain(),R=e.currentTime+m;A.type=y,A.frequency.setValueAtTime(x,R),A.frequency.exponentialRampToValueAtTime(x*v,R+g),M.gain.setValueAtTime(1e-4,R),M.gain.linearRampToValueAtTime(_,R+.007),M.gain.exponentialRampToValueAtTime(1e-4,R+g),A.connect(M),M.connect(e.destination),A.start(R),A.stop(R+g+.01)}function f(x="click"){if(!(!n().sfx||!e||document.hidden))if(x==="bowl")[484,1048,1570,2670].forEach((g,m)=>h(g,1.25-m*.18,0,.08/(m+1))),h(228,.09,0,.05,"triangle",.62);else if(x==="no")h(253,.18,0,.03,"triangle",.88),h(190,.2,.08);else if(x==="yes"||x==="bell"||x==="reveal"){let g=x==="bell"?1.5:1;[392,587,740,988].forEach((m,_)=>h(m*g,1.05,_*.07,.034-_*.004))}else x==="card"?(h(465,.085,0,.03,"triangle",.4),h(868,.059,.04,.018,"triangle",.45)):(h(651,.145,0,.028),h(979,.23,.018,.015))}function p(x){let g=["classic","custom","online","replay","endless","govern"].includes(x)?"accord":x==="crisis"?"tempest":["story","files","investigate","bonds","chapters","tasks"].includes(x)?"ink":["settings","saves","guide"].includes(x)?s:"dawn";g!==s&&(s=g,c())}return document.addEventListener("visibilitychange",c),window.addEventListener("pointerdown",u,!0),window.addEventListener("keydown",u,!0),{sound:f,scene:p,sync:c,stop(){o=!0,c()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Om=0,_h=1,Fm=2;var wh=1,$c=2,Wi=3,qn=0,dn=1,Un=2,bs=0,yr=1,_s=2,Mh=3,Sh=4,Bm=5,Vs=100,zm=101,$m=102,Vm=103,Hm=104,Gm=200,Wm=201,Xm=202,qm=203,bc=204,_c=205,jm=206,Ym=207,Km=208,Zm=209,Jm=210,Qm=211,e0=212,t0=213,n0=214,Vc=0,Hc=1,Gc=2,br=3,Wc=4,Xc=5,qc=6,jc=7,Yc=0,i0=1,s0=2,ws=0,r0=1,o0=2,a0=3,l0=4,c0=5,d0=6,u0=7,ph="attached",h0="detached",Th=300,Or=301,Fr=302,Kc=303,Zc=304,tl=306,Hs=1e3,Oi=1001,Ro=1002,qt=1003,Jc=1004;var Br=1005;var En=1006,Bo=1007;var Ai=1008;var Ri=1009,Eh=1010,Ah=1011,zo=1012,Qc=1013,Xi=1014,ci=1015,$o=1016,ed=1017,td=1018,Vo=1020,Rh=35902,Ch=1021,kh=1022,Zn=1023,Co=1026,Ho=1027,Go=1028,nd=1029,Ih=1030,id=1031;var sd=1033,nl=33776,il=33777,sl=33778,rl=33779,rd=35840,od=35841,ad=35842,ld=35843,cd=36196,dd=37492,ud=37496,hd=37808,pd=37809,fd=37810,md=37811,gd=37812,xd=37813,vd=37814,yd=37815,bd=37816,_d=37817,wd=37818,Md=37819,Sd=37820,Td=37821,ol=36492,Ed=36494,Ad=36495,Ph=36283,Rd=36284,Cd=36285,kd=36286,Id=2200,al=2201,p0=2202,_r=2300,wr=2301,yc=2302,xr=2400,vr=2401,ka=2402,Pd=2500,f0=2501,Lh=0,ll=1,Wo=2,m0=3200,g0=3201;var cl=0,x0=1,Ms="",Dt="srgb",cn="srgb-linear",Ia="linear",mt="srgb";var gr=7680;var fh=519,v0=512,y0=513,b0=514,Dh=515,_0=516,w0=517,M0=518,S0=519,wc=35044,Nh=35048;var Uh="300 es",Mi=2e3,Pa=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,Ra=Math.PI/180,Mr=180/Math.PI;function Si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Oh(n,e){return(n%e+e)%e}function r1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function o1(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function a1(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function l1(n,e=1){return e-Math.abs(Oh(n,e*2)-e)}function c1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function d1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function u1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function h1(n,e){return n+Math.random()*(e-n)}function p1(n){return n*(.5-Math.random())}function f1(n){n!==void 0&&(Qf=n);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m1(n){return n*Ra}function g1(n){return n*Mr}function x1(n){return(n&n-1)===0&&n!==0}function v1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),d=o((e+i)/2),u=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*d,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*d,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*d,a*c);break;case"XZX":n.set(a*d,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dl={DEG2RAD:Ra,RAD2DEG:Mr,generateUUID:Si,clamp:et,euclideanModulo:Oh,mapLinear:r1,inverseLerp:o1,lerp:Ca,damp:a1,pingpong:l1,smoothstep:c1,smootherstep:d1,randInt:u1,randFloat:h1,randFloatSpread:p1,seededRandom:f1,degToRad:m1,radToDeg:g1,isPowerOfTwo:x1,ceilPowerOfTwo:v1,floorPowerOfTwo:y1,setQuaternionFromProperEuler:b1,normalize:ft,denormalize:wi},Pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==p){let g=1-a,m=l*h+c*f+d*p+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,m*_);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A}let v=a*_;if(l=l*g+h*v,c=c*g+f*v,d=d*g+p*v,u=u*g+x*v,g===1-a){let A=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=A,c*=A,d*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+d*u+l*f-c*h,e[t+1]=l*p+d*h+c*u-a*f,e[t+2]=c*p+d*f+a*h-l*u,e[t+3]=d*p-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),u=a(r/2),h=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"YZX":this._x=h*d*u+c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u-h*f*p;break;case"XZY":this._x=h*d*u-c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new B,em=new Tn,qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],A=s[2],M=s[5],R=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*g+a*y+l*M,r[6]=o*m+a*v+l*R,r[1]=c*x+d*_+u*A,r[4]=c*g+d*y+u*M,r[7]=c*m+d*v+u*R,r[2]=h*x+f*_+p*A,r[5]=h*g+f*y+p*M,r[8]=h*m+f*v+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,p=t*u+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-d*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zu.makeScale(e,t)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zu=new qe;function Fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=ko("canvas");return n.style.display="block",n}var tm={};function Sr(n){n in tm||(tm[n]=!0,console.warn(n))}function E0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nm=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _1(){let n={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cn]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var it=_1();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lo===void 0&&(lo=ko("canvas")),lo.width=e.width,lo.height=e.height;let s=lo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},w1=0,Io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($u(s[o].image)):r.push($u(s[o]))}else r=$u(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var M1=0,Vu=new B,jt=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=En,o=Ai,a=Zn,l=Ri,c=n.DEFAULT_ANISOTROPY,d=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Si(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Th;jt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,A=(m+1)/2,M=(d+h)/4,R=(u+x)/4,P=(p+g)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=R/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=P/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(h-d)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new jt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),ql.subVectors(this.max,xa),co.subVectors(e.a,xa),uo.subVectors(e.b,xa),ho.subVectors(e.c,xa),Us.subVectors(uo,co),Os.subVectors(ho,uo),hr.subVectors(co,ho);let t=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-hr.z,hr.y,Us.z,0,-Us.x,Os.z,0,-Os.x,hr.z,0,-hr.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-hr.y,hr.x,0];return!Hu(t,co,uo,ho,ql)||(t=[1,0,0,0,1,0,0,0,1],!Hu(t,co,uo,ho,ql))?!1:(jl.crossVectors(Us,Os),t=[jl.x,jl.y,jl.z],Hu(t,co,uo,ho,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new B,new B,new B,new B,new B,new B,new B,new B],yi=new B,Xl=new jn,co=new B,uo=new B,ho=new B,Us=new B,Os=new B,hr=new B,xa=new B,ql=new B,jl=new B,pr=new B;function Hu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pr.fromArray(n,r);let a=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),d=i.dot(pr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var S1=new jn,va=new B,Gu=new B,Ln=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):S1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Gu)),this.expandByPoint(va.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},as=new B,Wu=new B,Yl=new B,Fs=new B,Xu=new B,Kl=new B,qu=new B,Tr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wu.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Wu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=Fs.dot(this.direction),l=-Fs.dot(Yl),c=Fs.lengthSq(),d=Math.abs(1-o*o),u,h,f,p;if(d>0)if(u=o*l-a,h=o*a-l,p=r*d,u>=0)if(h>=-p)if(h<=p){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wu).addScaledVector(Yl,h),f}intersectSphere(e,t){as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){Xu.subVectors(t,e),Kl.subVectors(i,e),qu.crossVectors(Xu,Kl);let o=this.direction.dot(qu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);let l=a*this.direction.dot(Kl.crossVectors(Fs,Kl));if(l<0)return null;let c=a*this.direction.dot(Xu.cross(Fs));if(c<0||l+c>o)return null;let d=-a*Fs.dot(qu);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class n{constructor(e,t,i,s,r,o,a,l,c,d,u,h,f,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,u,h,f,p,x,g)}set(e,t,i,s,r,o,a,l,c,d,u,h,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/po.setFromMatrixColumn(e,0).length(),r=1/po.setFromMatrixColumn(e,1).length(),o=1/po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*d,f=o*u,p=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,p=c*d,x=c*u;t[0]=h+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,p=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*u,p=a*d,x=a*u;t[0]=l*d,t[4]=p*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=p*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T1,e,E1)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Bs.crossVectors(i,Wn),Bs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Bs.crossVectors(i,Wn)),Bs.normalize(),Zl.crossVectors(Wn,Bs),s[0]=Bs.x,s[4]=Zl.x,s[8]=Wn.x,s[1]=Bs.y,s[5]=Zl.y,s[9]=Wn.y,s[2]=Bs.z,s[6]=Zl.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],A=i[15],M=s[0],R=s[4],P=s[8],w=s[12],b=s[1],T=s[5],D=s[9],C=s[13],N=s[2],O=s[6],L=s[10],z=s[14],F=s[3],j=s[7],Z=s[11],le=s[15];return r[0]=o*M+a*b+l*N+c*F,r[4]=o*R+a*T+l*O+c*j,r[8]=o*P+a*D+l*L+c*Z,r[12]=o*w+a*C+l*z+c*le,r[1]=d*M+u*b+h*N+f*F,r[5]=d*R+u*T+h*O+f*j,r[9]=d*P+u*D+h*L+f*Z,r[13]=d*w+u*C+h*z+f*le,r[2]=p*M+x*b+g*N+m*F,r[6]=p*R+x*T+g*O+m*j,r[10]=p*P+x*D+g*L+m*Z,r[14]=p*w+x*C+g*z+m*le,r[3]=_*M+y*b+v*N+A*F,r[7]=_*R+y*T+v*O+A*j,r[11]=_*P+y*D+v*L+A*Z,r[15]=_*w+y*C+v*z+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*h+i*c*h+s*a*f-i*l*f)+x*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*d-r*l*d)+g*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*d-i*c*d)+m*(-s*a*d-t*l*u+t*a*h+s*o*u-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*c-x*h*c+x*l*f-a*g*f-u*l*m+a*h*m,y=p*h*c-d*g*c-p*l*f+o*g*f+d*l*m-o*h*m,v=d*x*c-p*u*c+p*a*f-o*x*f-d*a*m+o*u*m,A=p*u*l-d*x*l-p*a*h+o*x*h+d*a*g-o*u*g,M=t*_+i*y+s*v+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(x*h*r-u*g*r-x*s*f+i*g*f+u*s*m-i*h*m)*R,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*R,e[3]=(u*l*r-a*h*r-u*s*c+i*h*c+a*s*f-i*l*f)*R,e[4]=y*R,e[5]=(d*g*r-p*h*r+p*s*f-t*g*f-d*s*m+t*h*m)*R,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*R,e[7]=(o*h*r-d*l*r+d*s*c-t*h*c-o*s*f+t*l*f)*R,e[8]=v*R,e[9]=(p*u*r-d*x*r-p*i*f+t*x*f+d*i*m-t*u*m)*R,e[10]=(o*x*r-p*a*r+p*i*c-t*x*c-o*i*m+t*a*m)*R,e[11]=(d*a*r-o*u*r-d*i*c+t*u*c+o*i*f-t*a*f)*R,e[12]=A*R,e[13]=(d*x*s-p*u*s+p*i*h-t*x*h-d*i*g+t*u*g)*R,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*g-t*a*g)*R,e[15]=(o*u*s-d*a*s+d*i*l-t*u*l-o*i*h+t*a*h)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,p=r*u,x=o*d,g=o*u,m=a*u,_=l*c,y=l*d,v=l*u,A=i.x,M=i.y,R=i.z;return s[0]=(1-(x+m))*A,s[1]=(f+v)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(h+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+y)*R,s[9]=(g-_)*R,s[10]=(1-(h+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=po.set(s[0],s[1],s[2]).length(),o=po.set(s[4],s[5],s[6]).length(),a=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let c=1/r,d=1/o,u=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=d,bi.elements[5]*=d,bi.elements[6]*=d,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Mi,l=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Mi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Mi,l=!1){let c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Mi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Pa)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},po=new B,bi=new He,T1=new B(0,0,0),E1=new B(1,1,1),Bs=new B,Zl=new B,Wn=new B,sm=new He,rm=new Tn,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rm.setFromEuler(this),this.setFromQuaternion(rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A1=0,om=new B,fo=new Tn,ls=new He,Jl=new B,ya=new B,R1=new B,C1=new Tn,am=new B(1,0,0),lm=new B(0,1,0),cm=new B(0,0,1),dm={type:"added"},k1={type:"removed"},mo={type:"childadded",child:null},ju={type:"childremoved",child:null},ct=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new oi,i=new Tn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new qe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(lm,e)}rotateZ(e){return this.rotateOnAxis(cm,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(lm,e)}translateZ(e){return this.translateOnAxis(cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jl.copy(e):Jl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ya,Jl,this.up):ls.lookAt(Jl,ya,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(ls),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dm),mo.child=e,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k1),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dm),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,R1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,C1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ct.DEFAULT_UP=new B(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new B,cs=new B,Yu=new B,ds=new B,go=new B,xo=new B,um=new B,Ku=new B,Zu=new B,Ju=new B,Qu=new lt,eh=new lt,th=new lt,hs=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),cs.subVectors(i,t),Yu.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(cs),l=_i.dot(Yu),c=cs.dot(cs),d=cs.dot(Yu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-a*d)*h,p=(o*d-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Qu.setScalar(0),eh.setScalar(0),th.setScalar(0),Qu.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),cs.subVectors(e,t),_i.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),_i.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;go.subVectors(s,i),xo.subVectors(r,i),Ku.subVectors(e,i);let l=go.dot(Ku),c=xo.dot(Ku);if(l<=0&&c<=0)return t.copy(i);Zu.subVectors(e,s);let d=go.dot(Zu),u=xo.dot(Zu);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(go,o);Ju.subVectors(e,r);let f=go.dot(Ju),p=xo.dot(Ju);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(xo,a);let g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return um.subVectors(r,s),a=(u-d)/(u-d+(f-p)),t.copy(s).addScaledVector(um,a);let m=1/(g+x+h);return o=x*m,a=h*m,t.copy(i).addScaledVector(go,o).addScaledVector(xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Oh(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=nh(o,r,e+1/3),this.g=nh(o,r,e),this.b=nh(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=A0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return it.workingToColorSpace(mn.copy(this),e),Math.round(et(mn.r*255,0,255))*65536+Math.round(et(mn.g*255,0,255))*256+Math.round(et(mn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Dt){it.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(Ql);let i=Ca(zs.h,Ql.h,t),s=Ca(zs.s,Ql.s,t),r=Ca(zs.l,Ql.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new _e;_e.NAMES=A0;var I1=0,sn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=yr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=_c,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==_c&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ht=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new B,ec=new Pe,P1=0,Xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}};var Na=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ua=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},L1=0,si=new He,ih=new ct,vo=new B,Xn=new jn,ba=new jn,nn=new B,Vt=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Ua:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Xn.min,ba.min),Xn.expandByPoint(nn),nn.addVectors(Xn.max,ba.max),Xn.expandByPoint(nn)):(Xn.expandByPoint(ba.min),Xn.expandByPoint(ba.max))}Xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)nn.fromBufferAttribute(a,c),l&&(vo.fromBufferAttribute(e,c),nn.add(vo)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new B,l[P]=new B;let c=new B,d=new B,u=new B,h=new Pe,f=new Pe,p=new Pe,x=new B,g=new B;function m(P,w,b){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),d.sub(c),u.sub(c),f.sub(h),p.sub(h);let T=1/(f.x*p.y-p.x*f.y);isFinite(T)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(T),a[P].add(x),a[w].add(x),a[b].add(x),l[P].add(g),l[w].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){let b=_[P],T=b.start,D=b.count;for(let C=T,N=T+D;C<N;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new B,v=new B,A=new B,M=new B;function R(P){A.fromBufferAttribute(s,P),M.copy(A);let w=a[P];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(M,w);let T=v.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,T)}for(let P=0,w=_.length;P<w;++P){let b=_[P],T=b.start,D=b.count;for(let C=T,N=T+D;C<N;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,d=new B,u=new B;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let m=0;m<d;m++)h[p++]=c[f++]}return new Xt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hm=new He,fr=new Tr,tc=new Ln,pm=new B,nc=new B,ic=new B,sc=new B,sh=new B,rc=new B,fm=new B,oc=new B,st=class extends ct{constructor(e=new Vt,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],u=r[l];d!==0&&(sh.fromBufferAttribute(u,e),o?rc.addScaledVector(sh,d):rc.addScaledVector(sh.sub(t),d))}t.add(rc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(tc.containsPoint(fr.origin)===!1&&(fr.intersectSphere(tc,pm)===null||fr.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(r).invert(),fr.copy(e.ray).applyMatrix4(hm),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,A=y;v<A;v+=3){let M=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);s=ac(this,m,e,i,c,d,u,M,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ac(this,o,e,i,c,d,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,A=y;v<A;v+=3){let M=v,R=v+1,P=v+2;s=ac(this,m,e,i,c,d,u,M,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=ac(this,o,e,i,c,d,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function D1(n,e,t,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;oc.copy(a),oc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:n}}function ac(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,nc),n.getVertexPosition(l,ic),n.getVertexPosition(c,sc);let d=D1(n,e,t,i,nc,ic,sc,fm);if(d){let u=new B;hs.getBarycoord(fm,nc,ic,sc,u),s&&(d.uv=hs.getInterpolatedAttribute(s,a,l,c,u,new Pe)),r&&(d.uv1=hs.getInterpolatedAttribute(r,a,l,c,u,new Pe)),o&&(d.normal=hs.getInterpolatedAttribute(o,a,l,c,u,new B),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new B,materialIndex:0};hs.getNormal(nc,ic,sc,h.normal),d.face=h,d.barycoord=u}return d}var ai=class n extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function p(x,g,m,_,y,v,A,M,R,P,w){let b=v/R,T=A/P,D=v/2,C=A/2,N=M/2,O=R+1,L=P+1,z=0,F=0,j=new B;for(let Z=0;Z<L;Z++){let le=Z*T-C;for(let pe=0;pe<O;pe++){let Ge=pe*b-D;j[x]=Ge*_,j[g]=le*y,j[m]=N,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=M>0?1:-1,d.push(j.x,j.y,j.z),u.push(pe/R),u.push(1-Z/P),z+=1}}for(let Z=0;Z<P;Z++)for(let le=0;le<R;le++){let pe=h+le+O*Z,Ge=h+le+O*(Z+1),Xe=h+(le+1)+O*(Z+1),q=h+(le+1)+O*Z;l.push(pe,Ge,q),l.push(Ge,Xe,q),F+=6}a.addGroup(f,F,w),f+=F,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=zr(n[t]);for(let s in i)e[s]=i[s]}return e}function N1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var R0={clone:zr,merge:gn},U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=N1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Oa=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$s=new B,mm=new Pe,gm=new Pe,Wt=class extends Oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($s.x,$s.y).multiplyScalar(-e/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-e/$s.z)}getViewSize(e,t){return this.getViewBounds(e,mm,gm),t.subVectors(gm,mm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=-90,bo=1,Ec=class extends ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(yo,bo,e,t);s.layers=this.layers,this.add(s);let r=new Wt(yo,bo,e,t);r.layers=this.layers,this.add(r);let o=new Wt(yo,bo,e,t);o.layers=this.layers,this.add(o);let a=new Wt(yo,bo,e,t);a.layers=this.layers,this.add(a);let l=new Wt(yo,bo,e,t);l.layers=this.layers,this.add(l);let c=new Wt(yo,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fa=class extends jt{constructor(e=[],t=Or,i,s,r,o,a,l,c,d){super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ai(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:bs});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=En),new Ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},_t=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var fs=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new B,Gs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lo=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_o,_a=new B,wo=new B,Mo=new B,So=new Pe,wa=new Pe,C0=new He,lc=new B,Ma=new B,cc=new B,xm=new Pe,rh=new Pe,vm=new Pe,Ba=class extends ct{constructor(e=new Lo){if(super(),this.isSprite=!0,this.type="Sprite",_o===void 0){_o=new Vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Er(t,5);_o.setIndex([0,1,2,0,2,3]),_o.setAttribute("position",new Gs(i,3,0,!1)),_o.setAttribute("uv",new Gs(i,2,3,!1))}this.geometry=_o,this.material=e,this.center=new Pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),C0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-Mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;dc(lc.set(-.5,-.5,0),Mo,o,wo,s,r),dc(Ma.set(.5,-.5,0),Mo,o,wo,s,r),dc(cc.set(.5,.5,0),Mo,o,wo,s,r),xm.set(0,0),rh.set(1,0),vm.set(1,1);let a=e.ray.intersectTriangle(lc,Ma,cc,!1,_a);if(a===null&&(dc(Ma.set(-.5,.5,0),Mo,o,wo,s,r),rh.set(0,1),a=e.ray.intersectTriangle(lc,cc,Ma,!1,_a),a===null))return;let l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||t.push({distance:l,point:_a.clone(),uv:hs.getInterpolation(_a,lc,Ma,cc,xm,rh,vm,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dc(n,e,t,i,s,r){So.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wa.x=r*So.x-s*So.y,wa.y=s*So.x+r*So.y):wa.copy(So),n.copy(e),n.x+=wa.x,n.y+=wa.y,n.applyMatrix4(C0)}var ym=new B,bm=new lt,_m=new lt,B1=new B,wm=new He,uc=new B,oh=new Ln,Mm=new He,ah=new Tr,Ar=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,uc),this.boundingSphere.expandByPoint(uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),e.ray.intersectsSphere(oh)!==!1&&(Mm.copy(s).invert(),ah.copy(e.ray).applyMatrix4(Mm),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===h0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;bm.fromBufferAttribute(s.attributes.skinIndex,e),_m.fromBufferAttribute(s.attributes.skinWeight,e),ym.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=_m.getComponent(r);if(o!==0){let a=bm.getComponent(r);wm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(B1.copy(ym).applyMatrix4(wm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Do=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends jt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=qt,d=qt,u,h){super(null,o,a,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sm=new He,z1=new He,za=class n{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new He;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:z1;Sm.multiplyMatrices(a,t[r]),Sm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rr(t,e,e,Zn,ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Do),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ws=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new He,Tm=new He,hc=[],Em=new jn,$1=new He,Sa=new st,Ta=new Ln,Yn=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),Em.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(Em)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),Ta.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),Tm.multiplyMatrices(i,To),Sa.matrixWorld=Tm,Sa.raycast(e,hc);for(let o=0,a=hc.length;o<a;o++){let l=hc[o];l.instanceId=r,l.object=this,t.push(l)}hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Go,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lh=new B,V1=new B,H1=new qe,Ui=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lh.subVectors(i,t).cross(V1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||H1.getNormalMatrix(e),s=this.coplanarPoint(lh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Ln,G1=new Pe(.5,.5),pc=new B,No=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,f-d,m-p,A-_).normalize(),s[1].setComponents(c+o,f+d,m+p,A+_).normalize(),s[2].setComponents(c+a,f+u,m+x,A+y).normalize(),s[3].setComponents(c-a,f-u,m-x,A-y).normalize(),i)s[4].setComponents(l,h,g,v).normalize(),s[5].setComponents(c-l,f-h,m-g,A-v).normalize();else if(s[4].setComponents(c-l,f-h,m-g,A-v).normalize(),t===Mi)s[5].setComponents(c+l,f+h,m+g,A+v).normalize();else if(t===Pa)s[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=G1.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pc.x=s.normal.x>0?e.max.x:e.min.x,pc.y=s.normal.y>0?e.max.y:e.min.y,pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rc=new B,Cc=new B,Am=new He,Ea=new Tr,fc=new Ln,ch=new B,Rm=new B,Cr=class extends ct{constructor(e=new Vt,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Rc.fromBufferAttribute(t,s-1),Cc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;Am.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Am);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=d.getX(x),_=d.getX(x+1),y=mc(this,e,Ea,l,m,_,x);y&&t.push(y)}if(this.isLineLoop){let x=d.getX(p-1),g=d.getX(f),m=mc(this,e,Ea,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=mc(this,e,Ea,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=mc(this,e,Ea,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Rc.fromBufferAttribute(a,s),Cc.fromBufferAttribute(a,r),t.distanceSqToSegment(Rc,Cc,ch,Rm)>i)return;ch.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ch);if(!(c<e.near||c>e.far))return{distance:c,point:Rm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cm=new B,km=new B,$a=class extends Cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cm.fromBufferAttribute(t,s),km.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cm.distanceTo(km);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends Cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oo=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Im=new He,mh=new Tr,gc=new Ln,xc=new B,kr=class extends ct{constructor(e=new Vt,t=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Im.copy(s).invert(),mh.copy(e.ray).applyMatrix4(Im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,x=f;p<x;p++){let g=c.getX(p);xc.fromBufferAttribute(u,g),Pm(xc,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=h,x=f;p<x;p++)xc.fromBufferAttribute(u,p),Pm(xc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pm(n,e,t,i,s,r,o){let a=mh.distanceSqToPoint(n);if(a<t){let l=new B;mh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ti=class extends jt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ir=class extends jt{constructor(e,t,i=Xi,s,r,o,a=qt,l=qt,c,d=Co,u=1){if(d!==Co&&d!==Ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Pr=class n extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,d=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class n extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],f=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function _(){let v=new B,A=new B,M=0,R=(t-e)/i;for(let P=0;P<=r;P++){let w=[],b=P/r,T=b*(t-e)+e;for(let D=0;D<=s;D++){let C=D/s,N=C*l+a,O=Math.sin(N),L=Math.cos(N);A.x=T*O,A.y=-b*i+g,A.z=T*L,u.push(A.x,A.y,A.z),v.set(O,R,L).normalize(),h.push(v.x,v.y,v.z),f.push(C,1-b),w.push(p++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let b=x[w][P],T=x[w+1][P],D=x[w+1][P+1],C=x[w][P+1];(e>0||w!==0)&&(d.push(b,T,C),M+=3),(t>0||w!==r-1)&&(d.push(T,D,C),M+=3)}c.addGroup(m,M,0),m+=M}function y(v){let A=p,M=new Pe,R=new B,P=0,w=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*b,0),h.push(0,b,0),f.push(.5,.5),p++;let T=p;for(let D=0;D<=s;D++){let N=D/s*l+a,O=Math.cos(N),L=Math.sin(N);R.x=w*L,R.y=g*b,R.z=w*O,u.push(R.x,R.y,R.z),h.push(0,b,0),M.x=O*.5+.5,M.y=L*.5*b+.5,f.push(M.x,M.y),p++}for(let D=0;D<s;D++){let C=A+D,N=T+D;v===!0?d.push(N,N+1,C):d.push(N+1,N,C),P+=3}c.addGroup(m,P,v===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class n extends zi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kc=class n extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),d(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new B,v=new B,A=new B;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],v),f(t[M+2],A),l(y,v,A,_)}function l(_,y,v,A){let M=A+1,R=[];for(let P=0;P<=M;P++){R[P]=[];let w=_.clone().lerp(v,P/M),b=y.clone().lerp(v,P/M),T=M-P;for(let D=0;D<=T;D++)D===0&&P===M?R[P][D]=w:R[P][D]=w.clone().lerp(b,D/T)}for(let P=0;P<M;P++)for(let w=0;w<2*(M-P)-1;w++){let b=Math.floor(w/2);w%2===0?(h(R[P][b+1]),h(R[P+1][b]),h(R[P][b])):(h(R[P][b+1]),h(R[P+1][b+1]),h(R[P+1][b]))}}function c(_){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function d(){let _=new B;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(v,1-A)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],A=o[_+4],M=Math.max(y,v,A),R=Math.min(y,v,A);M>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new B,y=new B,v=new B,A=new B,M=new Pe,R=new Pe,P=new Pe;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),A.copy(_).add(y).add(v).divideScalar(3);let T=g(A);x(M,b+0,_,T),x(R,b+2,y,T),x(P,b+4,v,T)}}function x(_,y,v,A){A<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var li=class n extends kc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ei=class n extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,u=e/a,h=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let _=m*h-o;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),A=_+1+c*(m+1),M=_+1+c*m;f.push(y,v,M),f.push(v,A,M)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dr=class n extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new B,h=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(M+v,1-y),_.push(c++)}d.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=d[m][_+1],v=d[m][_],A=d[m+1][_],M=d[m+1][_+1];(m!==0||o>0)&&f.push(y,v,M),(m!==i-1||l<Math.PI)&&f.push(v,A,M)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class n extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],d=new B,u=new B,h=new B;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ha=class extends sn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Yt=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ga=class extends sn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ic=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function W1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function X1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Lm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function k0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ms=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends ms{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xr,endingEnd:xr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vr:r=e,a=2*t-i;break;case ka:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vr:o=e,l=2*i-t;break;case ka:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[d+A]+_*o[c+A]+y*o[l+A]+v*o[u+A];return r}},Xa=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(s-t),u=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*d;return r}},Dc=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&W1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,h=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=wr;var gs=class extends Nn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=_r;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};qa.prototype.ValueTypeName="color";var $i=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};$i.prototype.ValueTypeName="number";var Nc=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vi=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Nn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=_r;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};Hi.prototype.ValueTypeName="vector";var Nr=class{constructor(e="",t=-1,i=[],s=Pd){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Si(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(j1(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Nn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let d=X1(l);l=Lm(l,1,d),c=Lm(c,1,d),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(r);if(d&&d.length>1){let u=d[1],h=s[u];h||(s[u]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,h,f,p,x){if(f.length!==0){let g=[],m=[];k0(f,g,m,p),g.length!==0&&x.push(new u(h,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let x=0;x<h[p].morphTargets.length;x++)f[h[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let _=0;_!==h[p].morphTargets.length;++_){let y=h[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}s.push(new $i(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Hi,f+".position",h,"pos",s),i(Vi,f+".quaternion",h,"rot",s),i(Hi,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function q1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return qa;case"quaternion":return Vi;case"bool":case"boolean":return gs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function j1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q1(n.type);if(n.times===void 0){let t=[],i=[];k0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Fi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},I0=new Uc,Gi=class{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},Fo=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:i,onError:s});return}us[e]=[],us[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=us[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,R=d.length;M<R;M++){let P=d[M];P.onProgress&&P.onProgress(A)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new gh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Fi.add(`file:${e}`,c);let d=us[e];delete us[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=us[e];if(d===void 0)throw this.manager.itemError(e),c;delete us[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Eo=new WeakMap,Oc=class extends Gi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Eo.get(o);u===void 0&&(u=[],Eo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ko("img");function l(){d(),t&&t(this);let u=Eo.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}Eo.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Fi.remove(`image:${e}`);let h=Eo.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(u)}Eo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ja=class extends Gi{constructor(e){super(e)}load(e,t,i,s){let r=new jt,o=new Oc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ur=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ya=class extends Ur{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dh=new He,Dm=new B,Nm=new B,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dm),Nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nm),t.updateMatrixWorld(),dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xh=class extends Ka{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Za=class extends Ur{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Um=new He,Aa=new B,uh=new B,vh=class extends Ka{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Aa),uh.copy(i.position),uh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(uh),i.updateMatrixWorld(),s.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Um.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Um,i.coordinateSystem,i.reversedDepth)}},Ja=class extends Ur{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vs=class extends Oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Ka{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ys=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hh=new WeakMap,Qa=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(hh.has(o)===!0)s&&s(hh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hh.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Tn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Tn.multiplyQuaternionsFlat(e,o,e,t,e,i),Tn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},zh="\\[\\]\\.:\\/",Y1=new RegExp("["+zh+"]","g"),$h="[^"+zh+"]",K1="[^"+zh.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",$h),J1=/(WCOD+)?/.source.replace("WCOD",K1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),ty=new RegExp("^"+Z1+J1+Q1+ey+"$"),ny=["material","materials","bones","map"],bh=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(e){let t=ty.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ny.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=bh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:xr,endingEnd:xr};for(let c=0;c!==o;++c){let d=r[c].createInterpolant(null);a[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=al,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case f0:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(o),c[d].accumulateAdditive(a);break;case Pd:default:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(o),c[d].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===p0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Id){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=vr,s.endingEnd=vr):(e?s.endingStart=this.zeroSlopeAtStart?vr:xr:s.endingStart=ka,t?s.endingEnd=this.zeroSlopeAtEnd?vr:xr:s.endingEnd=ka)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},iy=new Float32Array(1),el=class extends Bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,d=c[l];d===void 0&&(d={},c[l]=d);for(let u=0;u!==r;++u){let h=s[u],f=h.name,p=d[f];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new Bc(bt.create(i,f,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete u[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Xa(new Float32Array(2),new Float32Array(2),1,iy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Nr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Pd),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let d=new zc(this,o,t,i);return this._bindAction(d,c),this._addInactiveAction(d,a,r),d}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Nr.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let d=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=d,t[d]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function Vh(n,e,t,i){let s=sy(i);switch(t){case Ch:return n*e;case Go:return n*e/s.components*s.byteLength;case nd:return n*e/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case id:return n*e*2/s.components*s.byteLength;case kh:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case sd:return n*e*4/s.components*s.byteLength;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case od:case ld:return Math.max(n,16)*Math.max(e,8)/4;case rd:case ad:return Math.max(n,8)*Math.max(e,8)/2;case cd:case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Md:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Td:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ol:case Ed:case Ad:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ph:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cd:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sy(n){switch(n){case Ri:case Eh:return{byteLength:1,components:1};case zo:case Ah:case $o:return{byteLength:2,components:1};case ed:case td:return{byteLength:2,components:4};case Xi:case Qc:case ci:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function oy(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){let p=u[h],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ly=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,py=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,my=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,by=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_y=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ky=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Iy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Py=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,By=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ob=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,db=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,m_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,A_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,F_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:ay,alphahash_pars_fragment:ly,alphamap_fragment:cy,alphamap_pars_fragment:dy,alphatest_fragment:uy,alphatest_pars_fragment:hy,aomap_fragment:py,aomap_pars_fragment:fy,batching_pars_vertex:my,batching_vertex:gy,begin_vertex:xy,beginnormal_vertex:vy,bsdfs:yy,iridescence_fragment:by,bumpmap_pars_fragment:_y,clipping_planes_fragment:wy,clipping_planes_pars_fragment:My,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:Ty,color_fragment:Ey,color_pars_fragment:Ay,color_pars_vertex:Ry,color_vertex:Cy,common:ky,cube_uv_reflection_fragment:Iy,defaultnormal_vertex:Py,displacementmap_pars_vertex:Ly,displacementmap_vertex:Dy,emissivemap_fragment:Ny,emissivemap_pars_fragment:Uy,colorspace_fragment:Oy,colorspace_pars_fragment:Fy,envmap_fragment:By,envmap_common_pars_fragment:zy,envmap_pars_fragment:$y,envmap_pars_vertex:Vy,envmap_physical_pars_fragment:Qy,envmap_vertex:Hy,fog_vertex:Gy,fog_pars_vertex:Wy,fog_fragment:Xy,fog_pars_fragment:qy,gradientmap_pars_fragment:jy,lightmap_pars_fragment:Yy,lights_lambert_fragment:Ky,lights_lambert_pars_fragment:Zy,lights_pars_begin:Jy,lights_toon_fragment:eb,lights_toon_pars_fragment:tb,lights_phong_fragment:nb,lights_phong_pars_fragment:ib,lights_physical_fragment:sb,lights_physical_pars_fragment:rb,lights_fragment_begin:ob,lights_fragment_maps:ab,lights_fragment_end:lb,logdepthbuf_fragment:cb,logdepthbuf_pars_fragment:db,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:hb,map_fragment:pb,map_pars_fragment:fb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:xb,metalnessmap_pars_fragment:vb,morphinstance_vertex:yb,morphcolor_vertex:bb,morphnormal_vertex:_b,morphtarget_pars_vertex:wb,morphtarget_vertex:Mb,normal_fragment_begin:Sb,normal_fragment_maps:Tb,normal_pars_fragment:Eb,normal_pars_vertex:Ab,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:kb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Lb,opaque_fragment:Db,packing:Nb,premultiplied_alpha_fragment:Ub,project_vertex:Ob,dithering_fragment:Fb,dithering_pars_fragment:Bb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:Vb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Wb,skinbase_vertex:Xb,skinning_pars_vertex:qb,skinning_vertex:jb,skinnormal_vertex:Yb,specularmap_fragment:Kb,specularmap_pars_fragment:Zb,tonemapping_fragment:Jb,tonemapping_pars_fragment:Qb,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:d_,cube_frag:u_,depth_vert:h_,depth_frag:p_,distanceRGBA_vert:f_,distanceRGBA_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:y_,meshbasic_vert:b_,meshbasic_frag:__,meshlambert_vert:w_,meshlambert_frag:M_,meshmatcap_vert:S_,meshmatcap_frag:T_,meshnormal_vert:E_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:k_,meshphysical_frag:I_,meshtoon_vert:P_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:O_,sprite_vert:F_,sprite_frag:B_},de={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},qi={basic:{uniforms:gn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:gn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:gn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:gn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:gn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:gn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:gn([de.points,de.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:gn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:gn([de.common,de.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:gn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:gn([de.sprite,de.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:gn([de.common,de.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:gn([de.lights,de.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};qi.physical={uniforms:gn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ld={r:0,b:0,g:0},$r=new oi,z_=new He;function $_(n,e,t,i,s,r,o){let a=new _e(0),l=r===!0?0:1,c,d,u=null,h=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,A=p(y);A===null?m(a,l):A&&A.isColor&&(m(A,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let A=p(v);A&&(A.isCubeTexture||A.mapping===tl)?(d===void 0&&(d=new st(new ai(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:zr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),$r.copy(v.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler($r)),d.material.toneMapped=it.getTransfer(A.colorSpace)!==mt,(u!==A||h!==A.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,u=A,h=A.version,f=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new st(new Ei(2,2),new An({name:"BackgroundMaterial",uniforms:zr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||h!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,h=A.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Ld,Bh(n)),i.buffers.color.setClear(Ld.r,Ld.g,Ld.b,v,o)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:_}}function V_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(b,T,D,C,N){let O=!1,L=u(C,D,T);r!==L&&(r=L,c(r.object)),O=f(b,C,D,N),O&&p(b,C,D,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(b,T,D,C),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function d(b){return n.deleteVertexArray(b)}function u(b,T,D){let C=D.wireframe===!0,N=i[b.id];N===void 0&&(N={},i[b.id]=N);let O=N[T.id];O===void 0&&(O={},N[T.id]=O);let L=O[C];return L===void 0&&(L=h(l()),O[C]=L),L}function h(b){let T=[],D=[],C=[];for(let N=0;N<t;N++)T[N]=0,D[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:C,object:b,attributes:{},index:null}}function f(b,T,D,C){let N=r.attributes,O=T.attributes,L=0,z=D.getAttributes();for(let F in z)if(z[F].location>=0){let Z=N[F],le=O[F];if(le===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function p(b,T,D,C){let N={},O=T.attributes,L=0,z=D.getAttributes();for(let F in z)if(z[F].location>=0){let Z=O[F];Z===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),N[F]=le,L++}r.attributes=N,r.attributesNum=L,r.index=C}function x(){let b=r.newAttributes;for(let T=0,D=b.length;T<D;T++)b[T]=0}function g(b){m(b,0)}function m(b,T){let D=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;D[b]=1,C[b]===0&&(n.enableVertexAttribArray(b),C[b]=1),N[b]!==T&&(n.vertexAttribDivisor(b,T),N[b]=T)}function _(){let b=r.newAttributes,T=r.enabledAttributes;for(let D=0,C=T.length;D<C;D++)T[D]!==b[D]&&(n.disableVertexAttribArray(D),T[D]=0)}function y(b,T,D,C,N,O,L){L===!0?n.vertexAttribIPointer(b,T,D,N,O):n.vertexAttribPointer(b,T,D,C,N,O)}function v(b,T,D,C){x();let N=C.attributes,O=D.getAttributes(),L=T.defaultAttributeValues;for(let z in O){let F=O[z];if(F.location>=0){let j=N[z];if(j===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let Z=j.normalized,le=j.itemSize,pe=e.get(j);if(pe===void 0)continue;let Ge=pe.buffer,Xe=pe.type,q=pe.bytesPerElement,ie=Xe===n.INT||Xe===n.UNSIGNED_INT||j.gpuType===Qc;if(j.isInterleavedBufferAttribute){let se=j.data,Se=se.stride,Ce=j.offset;if(se.isInstancedInterleavedBuffer){for(let ze=0;ze<F.locationSize;ze++)m(F.location+ze,se.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ze=0;ze<F.locationSize;ze++)g(F.location+ze);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ze=0;ze<F.locationSize;ze++)y(F.location+ze,le/F.locationSize,Xe,Z,Se*q,(Ce+le/F.locationSize*ze)*q,ie)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<F.locationSize;se++)m(F.location+se,j.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<F.locationSize;se++)g(F.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let se=0;se<F.locationSize;se++)y(F.location+se,le/F.locationSize,Xe,Z,le*q,le/F.locationSize*se*q,ie)}}else if(L!==void 0){let Z=L[z];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(F.location,Z);break;case 3:n.vertexAttrib3fv(F.location,Z);break;case 4:n.vertexAttrib4fv(F.location,Z);break;default:n.vertexAttrib1fv(F.location,Z)}}}}_()}function A(){P();for(let b in i){let T=i[b];for(let D in T){let C=T[D];for(let N in C)d(C[N].object),delete C[N];delete T[D]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let T=i[b.id];for(let D in T){let C=T[D];for(let N in C)d(C[N].object),delete C[N];delete T[D]}delete i[b.id]}function R(b){for(let T in i){let D=i[T];if(D[b.id]===void 0)continue;let C=D[b.id];for(let N in C)d(C[N].object),delete C[N];delete D[b.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function H_(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let p=0;p<u;p++)f+=d[p];t.update(f,i,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],d[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=d[x]*h[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function G_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===$o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:M}}function W_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ui,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?d(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=d(p,h,y,f);for(let A=0;A!==y;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function X_(n){let e=new WeakMap;function t(o,a){return a===Kc?o.mapping=Or:a===Zc&&(o.mapping=Fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kc||a===Zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ac(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qo=4,P0=[.125,.215,.35,.446,.526,.582],Gr=20,Hh=new vs,L0=new _e,Gh=null,Wh=0,Xh=0,qh=!1,Hr=(1+Math.sqrt(5))/2,Xo=1/Hr,D0=[new B(-Hr,Xo,0),new B(Hr,Xo,0),new B(-Xo,0,Hr),new B(Xo,0,Hr),new B(0,Hr,-Xo),new B(0,Hr,Xo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],q_=new B,Ud=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q_}=r;Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gh,Wh,Xh),this._renderer.xr.enabled=qh,e.scissorTest=!1,Dd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:$o,format:Zn,colorSpace:cn,depthBuffer:!1},s=N0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j_(r)),this._blurMaterial=Y_(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Hh)}_sceneToCubeUV(e,t,i,s,r){let l=new Wt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(L0),u.toneMapping=ws,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ht({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new st(new ai,x),m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(L0),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[y]));let A=this._cubeSize;Dd(s,v*A,y>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Or||e.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Dd(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=D0[(s-r-1)%D0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new st(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gr-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):Gr;g>Gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gr}`);let m=[],_=0;for(let R=0;R<Gr;++R){let P=R/x,w=Math.exp(-P*P/2);m.push(w),R===0?_+=w:R<g&&(_+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=p,h.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-qo?s-y+qo:0),M=4*(this._cubeSize-v);Dd(t,A,M,3*v,2*v),l.setRenderTarget(t),l.render(u,Hh)}};function j_(n){let e=[],t=[],i=[],s=n,r=n-qo+1+P0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-qo?l=P0[o-n+qo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let M=0;M<f;M++){let R=M%3*2/3-1,P=M>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(w,x*p*M),y.set(h,g*p*M);let b=[M,M,M,M,M,M];v.set(b,m*p*M)}let A=new Vt;A.setAttribute("position",new Xt(_,x)),A.setAttribute("uv",new Xt(y,g)),A.setAttribute("faceIndex",new Xt(v,m)),e.push(A),s>qo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function N0(n,e,t){let i=new ri(n,e,t);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Y_(n,e,t){let i=new Float32Array(Gr),s=new B(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function U0(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function O0(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function ip(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function K_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kc||l===Zc,d=l===Or||l===Fr;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ud(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Ud(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Z_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function J_(n,e,t,i){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],M=_[y+1],R=_[y+2];h.push(A,M,M,R,R,A)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,M=y+1,R=y+2;h.push(A,M,M,R,R,A)}}else return;let g=new(Fh(h)?Ua:Na)(h,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function d(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Q_(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),t.update(f,i,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(h,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function ew(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tw(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==u){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*A*4*u),R=new La(M,v,A,u);R.type=ci,R.needsUpdate=!0;let P=y*4;for(let b=0;b<u;b++){let T=g[b],D=m[b],C=_[b],N=v*A*4*b;for(let O=0;O<T.count;O++){let L=O*P;f===!0&&(s.fromBufferAttribute(T,O),M[N+L+0]=s.x,M[N+L+1]=s.y,M[N+L+2]=s.z,M[N+L+3]=0),p===!0&&(s.fromBufferAttribute(D,O),M[N+L+4]=s.x,M[N+L+5]=s.y,M[N+L+6]=s.z,M[N+L+7]=0),x===!0&&(s.fromBufferAttribute(C,O),M[N+L+8]=s.x,M[N+L+9]=s.y,M[N+L+10]=s.z,M[N+L+11]=C.itemSize===4?s.w:1)}}h={count:u,texture:R,size:new Pe(v,A)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function nw(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ng=new jt,F0=new Ir(1,1),ig=new La,sg=new Tc,rg=new Fa,B0=[],z0=[],$0=new Float32Array(16),V0=new Float32Array(9),H0=new Float32Array(4);function Yo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bd(n,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),Zt(t,i)}}function lw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;V0.set(i),n.uniformMatrix3fv(this.addr,!1,V0),Zt(t,i)}}function cw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;$0.set(i),n.uniformMatrix4fv(this.addr,!1,$0),Zt(t,i)}}function dw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function fw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function vw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(F0.compareFunction=Dh,r=F0):r=ng,t.setTexture2D(e||r,s)}function yw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sg,s)}function bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||rg,s)}function _w(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ig,s)}function ww(n){switch(n){case 5126:return iw;case 35664:return sw;case 35665:return rw;case 35666:return ow;case 35674:return aw;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return dw;case 35667:case 35671:return uw;case 35668:case 35672:return hw;case 35669:case 35673:return pw;case 5125:return fw;case 36294:return mw;case 36295:return gw;case 36296:return xw;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return _w}}function Mw(n,e){n.uniform1fv(this.addr,e)}function Sw(n,e){let t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function Tw(n,e){let t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ew(n,e){let t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function Aw(n,e){let t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rw(n,e){let t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cw(n,e){let t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kw(n,e){n.uniform1iv(this.addr,e)}function Iw(n,e){n.uniform2iv(this.addr,e)}function Pw(n,e){n.uniform3iv(this.addr,e)}function Lw(n,e){n.uniform4iv(this.addr,e)}function Dw(n,e){n.uniform1uiv(this.addr,e)}function Nw(n,e){n.uniform2uiv(this.addr,e)}function Uw(n,e){n.uniform3uiv(this.addr,e)}function Ow(n,e){n.uniform4uiv(this.addr,e)}function Fw(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ng,r[o])}function Bw(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sg,r[o])}function zw(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rg,r[o])}function $w(n,e,t){let i=this.cache,s=e.length,r=Bd(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ig,r[o])}function Vw(n){switch(n){case 5126:return Mw;case 35664:return Sw;case 35665:return Tw;case 35666:return Ew;case 35674:return Aw;case 35675:return Rw;case 35676:return Cw;case 5124:case 35670:return kw;case 35667:case 35671:return Iw;case 35668:case 35672:return Pw;case 35669:case 35673:return Lw;case 5125:return Dw;case 36294:return Nw;case 36295:return Uw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Fw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return $w}}var Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ww(t.type)}},Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vw(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function G0(n,e){n.seq.push(e),n.map[e.id]=e}function Hw(n,e,t){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){G0(t,c===void 0?new Yh(a,n,e):new Kh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Zh(a),G0(t,u)),t=u}}}var jo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Hw(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function W0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gw=37297,Ww=0;function Xw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var X0=new qe;function qw(n){it._getMatrix(X0,it.workingColorSpace,n);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function q0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xw(n.getShaderSource(e),a)}else return r}function jw(n,e){let t=qw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yw(n,e){let t;switch(e){case r0:t="Linear";break;case o0:t="Reinhard";break;case a0:t="Cineon";break;case l0:t="ACESFilmic";break;case d0:t="AgX";break;case u0:t="Neutral";break;case c0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nd=new B;function Kw(){it.getLuminanceCoefficients(Nd);let n=Nd.x.toFixed(4),e=Nd.y.toFixed(4),t=Nd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function Jw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ul(n){return n!==""}function j0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Y0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(eM,nM)}var tM=new Map;function nM(n,e){let t=Ze[e];if(t===void 0){let i=tM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(n){return n.replace(iM,sM)}function sM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function oM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Fr:e="ENVMAP_TYPE_CUBE";break;case tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function lM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yc:e="ENVMAP_BLENDING_MULTIPLY";break;case i0:e="ENVMAP_BLENDING_MIX";break;case s0:e="ENVMAP_BLENDING_ADD";break}return e}function cM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rM(t),c=oM(t),d=aM(t),u=lM(t),h=cM(t),f=Zw(t),p=Jw(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ul).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ul).join(`
`),m.length>0&&(m+=`
`)):(g=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),m=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ws?Yw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,jw("linearToOutputTexel",t.outputColorSpace),Kw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ul).join(`
`)),o=Jh(o),o=j0(o,t),o=Y0(o,t),a=Jh(a),a=j0(a,t),a=Y0(a,t),o=K0(o),a=K0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,A=W0(s,s.VERTEX_SHADER,y),M=W0(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(M)||"",O=D.trim(),L=C.trim(),z=N.trim(),F=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,M);else{let Z=q0(s,A,"vertex"),le=q0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+Z+`
`+le)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||z==="")&&(j=!1);j&&(T.diagnostics={runnable:F,programLog:O,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(A),s.deleteShader(M),P=new jo(s,x),w=Qw(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Gw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ww++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}var uM=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ep(e),t.set(e,i)),i}},ep=class{constructor(e){this.id=uM++,this.code=e,this.usedTimes=0}};function hM(n,e,t,i,s,r,o){let a=new Da,l=new Qh,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,T,D,C){let N=D.fog,O=C.geometry,L=w.isMeshStandardMaterial?D.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||L),F=z&&z.mapping===tl?z.image.height:null,j=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=Z!==void 0?Z.length:0,pe=0;O.morphAttributes.position!==void 0&&(pe=1),O.morphAttributes.normal!==void 0&&(pe=2),O.morphAttributes.color!==void 0&&(pe=3);let Ge,Xe,q,ie;if(j){let dt=qi[j];Ge=dt.vertexShader,Xe=dt.fragmentShader}else Ge=w.vertexShader,Xe=w.fragmentShader,l.update(w),q=l.getVertexShaderID(w),ie=l.getFragmentShaderID(w);let se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,ze=C.isBatchedMesh===!0,vt=!!w.map,Ke=!!w.matcap,I=!!z,xe=!!w.aoMap,ee=!!w.lightMap,Ie=!!w.bumpMap,ue=!!w.normalMap,rt=!!w.displacementMap,ve=!!w.emissiveMap,je=!!w.metalnessMap,en=!!w.roughnessMap,$t=w.anisotropy>0,U=w.clearcoat>0,S=w.dispersion>0,G=w.iridescence>0,K=w.sheen>0,Q=w.transmission>0,Y=$t&&!!w.anisotropyMap,ke=U&&!!w.clearcoatMap,ae=U&&!!w.clearcoatNormalMap,Te=U&&!!w.clearcoatRoughnessMap,Ee=G&&!!w.iridescenceMap,re=G&&!!w.iridescenceThicknessMap,ge=K&&!!w.sheenColorMap,Fe=K&&!!w.sheenRoughnessMap,Ae=!!w.specularMap,fe=!!w.specularColorMap,Ye=!!w.specularIntensityMap,$=Q&&!!w.transmissionMap,oe=Q&&!!w.thicknessMap,ce=!!w.gradientMap,be=!!w.alphaMap,te=w.alphaTest>0,J=!!w.alphaHash,Me=!!w.extensions,We=ws;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(We=n.toneMapping);let Tt={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:Xe,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:ie,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ze,batchingColor:ze&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:cn,alphaToCoverage:!!w.alphaToCoverage,map:vt,matcap:Ke,envMap:I,envMapMode:I&&z.mapping,envMapCubeUVHeight:F,aoMap:xe,lightMap:ee,bumpMap:Ie,normalMap:ue,displacementMap:h&&rt,emissiveMap:ve,normalMapObjectSpace:ue&&w.normalMapType===x0,normalMapTangentSpace:ue&&w.normalMapType===cl,metalnessMap:je,roughnessMap:en,anisotropy:$t,anisotropyMap:Y,clearcoat:U,clearcoatMap:ke,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:S,iridescence:G,iridescenceMap:Ee,iridescenceThicknessMap:re,sheen:K,sheenColorMap:ge,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Ye,transmission:Q,transmissionMap:$,thicknessMap:oe,gradientMap:ce,opaque:w.transparent===!1&&w.blending===yr&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:te,alphaHash:J,combine:w.combine,mapUv:vt&&x(w.map.channel),aoMapUv:xe&&x(w.aoMap.channel),lightMapUv:ee&&x(w.lightMap.channel),bumpMapUv:Ie&&x(w.bumpMap.channel),normalMapUv:ue&&x(w.normalMap.channel),displacementMapUv:rt&&x(w.displacementMap.channel),emissiveMapUv:ve&&x(w.emissiveMap.channel),metalnessMapUv:je&&x(w.metalnessMap.channel),roughnessMapUv:en&&x(w.roughnessMap.channel),anisotropyMapUv:Y&&x(w.anisotropyMap.channel),clearcoatMapUv:ke&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(w.sheenRoughnessMap.channel),specularMapUv:Ae&&x(w.specularMap.channel),specularColorMapUv:fe&&x(w.specularColorMap.channel),specularIntensityMapUv:Ye&&x(w.specularIntensityMap.channel),transmissionMapUv:$&&x(w.transmissionMap.channel),thicknessMapUv:oe&&x(w.thicknessMap.channel),alphaMapUv:be&&x(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||$t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(vt||be),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:vt&&w.map.isVideoTexture===!0&&it.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&it.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Un,flipSided:w.side===dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Me&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&w.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)b.push(T),b.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=p[w.type],T;if(b){let D=qi[b];T=R0.clone(D.uniforms)}else T=w.uniforms;return T}function A(w,b){let T;for(let D=0,C=d.length;D<C;D++){let N=d[D];if(N.cacheKey===b){T=N,++T.usedTimes;break}}return T===void 0&&(T=new dM(n,b,w,r),d.push(T)),T}function M(w){if(--w.usedTimes===0){let b=d.indexOf(w);d[b]=d[d.length-1],d.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:R,programs:d,dispose:P}}function pM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function J0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Q0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,h,f,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,h,f,p,x,g){let m=o(u,h,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,h,f,p,x,g){let m=o(u,h,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,h){t.length>1&&t.sort(u||fM),i.length>1&&i.sort(h||J0),s.length>1&&s.sort(h||J0)}function d(){for(let u=e,h=n.length;u<h;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function mM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Q0,n.set(i,[o])):s>=r.length?(o=new Q0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new _e};break;case"SpotLight":t={position:new B,direction:new B,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function xM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vM=0;function yM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bM(n){let e=new gM,t=xM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new He,o=new He;function a(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,A=0,M=0,R=0;c.sort(yM);for(let w=0,b=c.length;w<b;w++){let T=c[w],D=T.color,C=T.intensity,N=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=D.r*C,u+=D.g*C,h+=D.b*C;else if(T.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(T.sh.coefficients[L],C);R++}else if(T.isDirectionalLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,F=t.get(T);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=T.shadow.matrix,_++}i.directional[f]=L,f++}else if(T.isSpotLight){let L=e.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(D).multiplyScalar(C),L.distance=N,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,i.spot[x]=L;let z=T.shadow;if(T.map&&(i.spotLightMap[A]=T.map,A++,z.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[x]=z.matrix,T.castShadow){let F=t.get(T);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=O,v++}x++}else if(T.isRectAreaLight){let L=e.get(T);L.color.copy(D).multiplyScalar(C),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=L,g++}else if(T.isPointLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let z=T.shadow,F=t.get(T);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=T.shadow.matrix,y++}i.point[p]=L,p++}else if(T.isHemisphereLight){let L=e.get(T);L.skyColor.copy(T.color).multiplyScalar(C),L.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[m]=L,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let P=i.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=R,i.version=vM++)}function l(c,d){let u=0,h=0,f=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function eg(n){let e=new bM(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _M(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new eg(n),e.set(s,[a])):r>=o.length?(a=new eg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function SM(n,e,t){let i=new No,s=new Pe,r=new Pe,o=new lt,a=new Ic({depthPacking:g0}),l=new Pc,c={},d=t.maxTextureSize,u={[qn]:dn,[dn]:qn,[Un]:Un},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:wM,fragmentShader:MM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let m=this.type;this.render=function(M,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),D=n.state;D.setBlending(bs),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==Wi&&this.type===Wi,N=m===Wi&&this.type!==Wi;for(let O=0,L=M.length;O<L;O++){let z=M[O],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let j=F.getFrameExtents();if(s.multiply(j),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/j.x),s.x=r.x*j.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/j.y),s.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||C===!0||N===!0){let le=this.type!==Wi?{minFilter:qt,magFilter:qt}:{};F.map!==null&&F.map.dispose(),F.map=new ri(s.x,s.y,le),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let Z=F.getViewportCount();for(let le=0;le<Z;le++){let pe=F.getViewport(le);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o),F.updateMatrices(z,le),i=F.getFrustum(),v(R,P,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===Wi&&_(F,P),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,b,T)};function _(M,R){let P=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ri(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,h,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,f,x,null)}function y(M,R,P,w){let b=null,T=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)b=T;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=b.uuid,C=R.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let O=N[C];O===void 0&&(O=b.clone(),N[C]=O,R.addEventListener("dispose",A)),b=O}if(b.visible=R.visible,b.wireframe=R.wireframe,w===Wi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=P}return b}function v(M,R,P,w,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Wi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let C=e.update(M),N=M.material;if(Array.isArray(N)){let O=C.groups;for(let L=0,z=O.length;L<z;L++){let F=O[L],j=N[F.materialIndex];if(j&&j.visible){let Z=y(M,j,w,b);M.onBeforeShadow(n,M,R,P,C,Z,F),n.renderBufferDirect(P,null,C,Z,M,F),M.onAfterShadow(n,M,R,P,C,Z,F)}}}else if(N.visible){let O=y(M,N,w,b);M.onBeforeShadow(n,M,R,P,C,O,null),n.renderBufferDirect(P,null,C,O,M,null),M.onAfterShadow(n,M,R,P,C,O,null)}}let D=M.children;for(let C=0,N=D.length;C<N;C++)v(D[C],R,P,w,b)}function A(M){M.target.removeEventListener("dispose",A);for(let P in c){let w=c[P],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var TM={[Vc]:Hc,[Gc]:qc,[Wc]:jc,[br]:Xc,[Hc]:Vc,[qc]:Gc,[jc]:Wc,[Xc]:br};function EM(n,e){function t(){let $=!1,oe=new lt,ce=null,be=new lt(0,0,0,0);return{setMask:function(te){ce!==te&&!$&&(n.colorMask(te,te,te,te),ce=te)},setLocked:function(te){$=te},setClear:function(te,J,Me,We,Tt){Tt===!0&&(te*=We,J*=We,Me*=We),oe.set(te,J,Me,We),be.equals(oe)===!1&&(n.clearColor(te,J,Me,We),be.copy(oe))},reset:function(){$=!1,ce=null,be.set(-1,0,0,0)}}}function i(){let $=!1,oe=!1,ce=null,be=null,te=null;return{setReversed:function(J){if(oe!==J){let Me=e.get("EXT_clip_control");J?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),oe=J;let We=te;te=null,this.setClear(We)}},getReversed:function(){return oe},setTest:function(J){J?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(J){ce!==J&&!$&&(n.depthMask(J),ce=J)},setFunc:function(J){if(oe&&(J=TM[J]),be!==J){switch(J){case Vc:n.depthFunc(n.NEVER);break;case Hc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case qc:n.depthFunc(n.GREATER);break;case jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=J}},setLocked:function(J){$=J},setClear:function(J){te!==J&&(oe&&(J=1-J),n.clearDepth(J),te=J)},reset:function(){$=!1,ce=null,be=null,te=null,oe=!1}}}function s(){let $=!1,oe=null,ce=null,be=null,te=null,J=null,Me=null,We=null,Tt=null;return{setTest:function(dt){$||(dt?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(dt){oe!==dt&&!$&&(n.stencilMask(dt),oe=dt)},setFunc:function(dt,ss,Di){(ce!==dt||be!==ss||te!==Di)&&(n.stencilFunc(dt,ss,Di),ce=dt,be=ss,te=Di)},setOp:function(dt,ss,Di){(J!==dt||Me!==ss||We!==Di)&&(n.stencilOp(dt,ss,Di),J=dt,Me=ss,We=Di)},setLocked:function(dt){$=dt},setClear:function(dt){Tt!==dt&&(n.clearStencil(dt),Tt=dt)},reset:function(){$=!1,oe=null,ce=null,be=null,te=null,J=null,Me=null,We=null,Tt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,M=null,R=new _e(0,0,0),P=0,w=!1,b=null,T=null,D=null,C=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=z>=2);let j=null,Z={},le=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Ge=new lt().fromArray(le),Xe=new lt().fromArray(pe);function q($,oe,ce,be){let te=new Uint8Array(4),J=n.createTexture();n.bindTexture($,J),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<ce;Me++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(oe+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return J}let ie={};ie[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(br),Ie(!1),ue(_h),se(n.CULL_FACE),xe(bs);function se($){d[$]!==!0&&(n.enable($),d[$]=!0)}function Se($){d[$]!==!1&&(n.disable($),d[$]=!1)}function Ce($,oe){return u[$]!==oe?(n.bindFramebuffer($,oe),u[$]=oe,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ze($,oe){let ce=f,be=!1;if($){ce=h.get(oe),ce===void 0&&(ce=[],h.set(oe,ce));let te=$.textures;if(ce.length!==te.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Me=te.length;J<Me;J++)ce[J]=n.COLOR_ATTACHMENT0+J;ce.length=te.length,be=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,be=!0);be&&n.drawBuffers(ce)}function vt($){return p!==$?(n.useProgram($),p=$,!0):!1}let Ke={[Vs]:n.FUNC_ADD,[zm]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};Ke[Vm]=n.MIN,Ke[Hm]=n.MAX;let I={[Gm]:n.ZERO,[Wm]:n.ONE,[Xm]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[Jm]:n.SRC_ALPHA_SATURATE,[Km]:n.DST_COLOR,[jm]:n.DST_ALPHA,[qm]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[Zm]:n.ONE_MINUS_DST_COLOR,[Ym]:n.ONE_MINUS_DST_ALPHA,[Qm]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[t0]:n.CONSTANT_ALPHA,[n0]:n.ONE_MINUS_CONSTANT_ALPHA};function xe($,oe,ce,be,te,J,Me,We,Tt,dt){if($===bs){x===!0&&(Se(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),$!==Bm){if($!==g||dt!==w){if((m!==Vs||v!==Vs)&&(n.blendEquation(n.FUNC_ADD),m=Vs,v=Vs),dt)switch($){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,y=null,A=null,M=null,R.set(0,0,0),P=0,g=$,w=dt}return}te=te||oe,J=J||ce,Me=Me||be,(oe!==m||te!==v)&&(n.blendEquationSeparate(Ke[oe],Ke[te]),m=oe,v=te),(ce!==_||be!==y||J!==A||Me!==M)&&(n.blendFuncSeparate(I[ce],I[be],I[J],I[Me]),_=ce,y=be,A=J,M=Me),(We.equals(R)===!1||Tt!==P)&&(n.blendColor(We.r,We.g,We.b,Tt),R.copy(We),P=Tt),g=$,w=!1}function ee($,oe){$.side===Un?Se(n.CULL_FACE):se(n.CULL_FACE);let ce=$.side===dn;oe&&(ce=!ce),Ie(ce),$.blending===yr&&$.transparent===!1?xe(bs):xe($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let be=$.stencilWrite;a.setTest(be),be&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ve($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function ue($){$!==Om?(se(n.CULL_FACE),$!==T&&($===_h?n.cullFace(n.BACK):$===Fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),T=$}function rt($){$!==D&&(L&&n.lineWidth($),D=$)}function ve($,oe,ce){$?(se(n.POLYGON_OFFSET_FILL),(C!==oe||N!==ce)&&(n.polygonOffset(oe,ce),C=oe,N=ce)):Se(n.POLYGON_OFFSET_FILL)}function je($){$?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function en($){$===void 0&&($=n.TEXTURE0+O-1),j!==$&&(n.activeTexture($),j=$)}function $t($,oe,ce){ce===void 0&&(j===null?ce=n.TEXTURE0+O-1:ce=j);let be=Z[ce];be===void 0&&(be={type:void 0,texture:void 0},Z[ce]=be),(be.type!==$||be.texture!==oe)&&(j!==ce&&(n.activeTexture(ce),j=ce),n.bindTexture($,oe||ie[$]),be.type=$,be.texture=oe)}function U(){let $=Z[j];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Q(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ae(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function re(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge($){Ge.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ge.copy($))}function Fe($){Xe.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),Xe.copy($))}function Ae($,oe){let ce=c.get(oe);ce===void 0&&(ce=new WeakMap,c.set(oe,ce));let be=ce.get($);be===void 0&&(be=n.getUniformBlockIndex(oe,$.name),ce.set($,be))}function fe($,oe){let be=c.get(oe).get($);l.get(oe)!==be&&(n.uniformBlockBinding(oe,be,$.__bindingPointIndex),l.set(oe,be))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,Z={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,M=null,R=new _e(0,0,0),P=0,w=!1,b=null,T=null,D=null,C=null,N=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ce,drawBuffers:ze,useProgram:vt,setBlending:xe,setMaterial:ee,setFlipSided:Ie,setCullFace:ue,setLineWidth:rt,setPolygonOffset:ve,setScissorTest:je,activeTexture:en,bindTexture:$t,unbindTexture:U,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ee,texImage3D:re,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Te,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:ke,scissor:ge,viewport:Fe,reset:Ye}}function AM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,S){return f?new OffscreenCanvas(U,S):ko("canvas")}function x(U,S,G){let K=1,Q=$t(U);if((Q.width>G||Q.height>G)&&(K=G/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Y=Math.floor(K*Q.width),ke=Math.floor(K*Q.height);u===void 0&&(u=p(Y,ke));let ae=S?p(Y,ke):u;return ae.width=Y,ae.height=ke,ae.getContext("2d").drawImage(U,0,0,Y,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+ke+")."),ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,S,G,K,Q=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Y=S;if(S===n.RED&&(G===n.FLOAT&&(Y=n.R32F),G===n.HALF_FLOAT&&(Y=n.R16F),G===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.R8UI),G===n.UNSIGNED_SHORT&&(Y=n.R16UI),G===n.UNSIGNED_INT&&(Y=n.R32UI),G===n.BYTE&&(Y=n.R8I),G===n.SHORT&&(Y=n.R16I),G===n.INT&&(Y=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Y=n.RG32F),G===n.HALF_FLOAT&&(Y=n.RG16F),G===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RG8UI),G===n.UNSIGNED_SHORT&&(Y=n.RG16UI),G===n.UNSIGNED_INT&&(Y=n.RG32UI),G===n.BYTE&&(Y=n.RG8I),G===n.SHORT&&(Y=n.RG16I),G===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),G===n.UNSIGNED_INT&&(Y=n.RGB32UI),G===n.BYTE&&(Y=n.RGB8I),G===n.SHORT&&(Y=n.RGB16I),G===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),G===n.UNSIGNED_INT&&(Y=n.RGBA32UI),G===n.BYTE&&(Y=n.RGBA8I),G===n.SHORT&&(Y=n.RGBA16I),G===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),S===n.RGBA){let ke=Q?Ia:it.getTransfer(K);G===n.FLOAT&&(Y=n.RGBA32F),G===n.HALF_FLOAT&&(Y=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Y=ke===mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(U,S){let G;return U?S===null||S===Xi||S===Vo?G=n.DEPTH24_STENCIL8:S===ci?G=n.DEPTH32F_STENCIL8:S===zo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===Vo?G=n.DEPTH_COMPONENT24:S===ci?G=n.DEPTH_COMPONENT32F:S===zo&&(G=n.DEPTH_COMPONENT16),G}function A(U,S){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==qt&&U.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?S.mipmaps.length:1}function M(U){let S=U.target;S.removeEventListener("dispose",M),P(S),S.isVideoTexture&&d.delete(S)}function R(U){let S=U.target;S.removeEventListener("dispose",R),b(S)}function P(U){let S=i.get(U);if(S.__webglInit===void 0)return;let G=U.source,K=h.get(G);if(K){let Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(U),Object.keys(K).length===0&&h.delete(G)}i.remove(U)}function w(U){let S=i.get(U);n.deleteTexture(S.__webglTexture);let G=U.source,K=h.get(G);delete K[S.__cacheKey],o.memory.textures--}function b(U){let S=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=U.textures;for(let K=0,Q=G.length;K<Q;K++){let Y=i.get(G[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(U)}let T=0;function D(){T=0}function C(){let U=T;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),T+=1,U}function N(U){let S=[];return S.push(U.wrapS),S.push(U.wrapT),S.push(U.wrapR||0),S.push(U.magFilter),S.push(U.minFilter),S.push(U.anisotropy),S.push(U.internalFormat),S.push(U.format),S.push(U.type),S.push(U.generateMipmaps),S.push(U.premultiplyAlpha),S.push(U.flipY),S.push(U.unpackAlignment),S.push(U.colorSpace),S.join()}function O(U,S){let G=i.get(U);if(U.isVideoTexture&&je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let K=U.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(G,U,S);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function L(U,S){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){ie(G,U,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function z(U,S){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){ie(G,U,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function F(U,S){let G=i.get(U);if(U.version>0&&G.__version!==U.version){se(G,U,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let j={[Hs]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Ro]:n.MIRRORED_REPEAT},Z={[qt]:n.NEAREST,[Jc]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},le={[v0]:n.NEVER,[S0]:n.ALWAYS,[y0]:n.LESS,[Dh]:n.LEQUAL,[b0]:n.EQUAL,[M0]:n.GEQUAL,[_0]:n.GREATER,[w0]:n.NOTEQUAL};function pe(U,S){if(S.type===ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===Bo||S.magFilter===Br||S.magFilter===Ai||S.minFilter===En||S.minFilter===Bo||S.minFilter===Br||S.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,j[S.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Z[S.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qt||S.minFilter!==Br&&S.minFilter!==Ai||S.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(U,S){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,S.addEventListener("dispose",M));let K=S.source,Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));let Y=N(S);if(Y!==U.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[Y].usedTimes++;let ke=Q[U.__cacheKey];ke!==void 0&&(Q[U.__cacheKey].usedTimes--,ke.usedTimes===0&&w(S)),U.__cacheKey=Y,U.__webglTexture=Q[Y].texture}return G}function Xe(U,S,G){return Math.floor(Math.floor(U/G)/S)}function q(U,S,G,K){let Y=U.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,K,S.data);else{Y.sort((re,ge)=>re.start-ge.start);let ke=0;for(let re=1;re<Y.length;re++){let ge=Y[ke],Fe=Y[re],Ae=ge.start+ge.count,fe=Xe(Fe.start,S.width,4),Ye=Xe(ge.start,S.width,4);Fe.start<=Ae+1&&fe===Ye&&Xe(Fe.start+Fe.count-1,S.width,4)===fe?ge.count=Math.max(ge.count,Fe.start+Fe.count-ge.start):(++ke,Y[ke]=Fe)}Y.length=ke+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let re=0,ge=Y.length;re<ge;re++){let Fe=Y[re],Ae=Math.floor(Fe.start/4),fe=Math.ceil(Fe.count/4),Ye=Ae%S.width,$=Math.floor(Ae/S.width),oe=fe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,Ye,$,oe,ce,G,K,S.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function ie(U,S,G){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let Q=Ge(U,S),Y=S.source;t.bindTexture(K,U.__webglTexture,n.TEXTURE0+G);let ke=i.get(Y);if(Y.version!==ke.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let ae=it.getPrimaries(it.workingColorSpace),Te=S.colorSpace===Ms?null:it.getPrimaries(S.colorSpace),Ee=S.colorSpace===Ms||ae===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let re=x(S.image,!1,s.maxTextureSize);re=en(S,re);let ge=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),Ae=y(S.internalFormat,ge,Fe,S.colorSpace,S.isVideoTexture);pe(K,S);let fe,Ye=S.mipmaps,$=S.isVideoTexture!==!0,oe=ke.__version===void 0||Q===!0,ce=Y.dataReady,be=A(S,re);if(S.isDepthTexture)Ae=v(S.format===Ho,S.type),oe&&($?t.texStorage2D(n.TEXTURE_2D,1,Ae,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ae,re.width,re.height,0,ge,Fe,null));else if(S.isDataTexture)if(Ye.length>0){$&&oe&&t.texStorage2D(n.TEXTURE_2D,be,Ae,Ye[0].width,Ye[0].height);for(let te=0,J=Ye.length;te<J;te++)fe=Ye[te],$?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,Fe,fe.data):t.texImage2D(n.TEXTURE_2D,te,Ae,fe.width,fe.height,0,ge,Fe,fe.data);S.generateMipmaps=!1}else $?(oe&&t.texStorage2D(n.TEXTURE_2D,be,Ae,re.width,re.height),ce&&q(S,re,ge,Fe)):t.texImage2D(n.TEXTURE_2D,0,Ae,re.width,re.height,0,ge,Fe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ae,Ye[0].width,Ye[0].height,re.depth);for(let te=0,J=Ye.length;te<J;te++)if(fe=Ye[te],S.format!==Zn)if(ge!==null)if($){if(ce)if(S.layerUpdates.size>0){let Me=Vh(fe.width,fe.height,S.format,S.type);for(let We of S.layerUpdates){let Tt=fe.data.subarray(We*Me/fe.data.BYTES_PER_ELEMENT,(We+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,We,fe.width,fe.height,1,ge,Tt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,re.depth,ge,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,re.depth,ge,Fe,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,re.depth,0,ge,Fe,fe.data)}else{$&&oe&&t.texStorage2D(n.TEXTURE_2D,be,Ae,Ye[0].width,Ye[0].height);for(let te=0,J=Ye.length;te<J;te++)fe=Ye[te],S.format!==Zn?ge!==null?$?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,Fe,fe.data):t.texImage2D(n.TEXTURE_2D,te,Ae,fe.width,fe.height,0,ge,Fe,fe.data)}else if(S.isDataArrayTexture)if($){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ae,re.width,re.height,re.depth),ce)if(S.layerUpdates.size>0){let te=Vh(re.width,re.height,S.format,S.type);for(let J of S.layerUpdates){let Me=re.data.subarray(J*te/re.data.BYTES_PER_ELEMENT,(J+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ge,Fe,Me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,re.width,re.height,re.depth,0,ge,Fe,re.data);else if(S.isData3DTexture)$?(oe&&t.texStorage3D(n.TEXTURE_3D,be,Ae,re.width,re.height,re.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,re.width,re.height,re.depth,0,ge,Fe,re.data);else if(S.isFramebufferTexture){if(oe)if($)t.texStorage2D(n.TEXTURE_2D,be,Ae,re.width,re.height);else{let te=re.width,J=re.height;for(let Me=0;Me<be;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ae,te,J,0,ge,Fe,null),te>>=1,J>>=1}}else if(Ye.length>0){if($&&oe){let te=$t(Ye[0]);t.texStorage2D(n.TEXTURE_2D,be,Ae,te.width,te.height)}for(let te=0,J=Ye.length;te<J;te++)fe=Ye[te],$?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ge,Fe,fe):t.texImage2D(n.TEXTURE_2D,te,Ae,ge,Fe,fe);S.generateMipmaps=!1}else if($){if(oe){let te=$t(re);t.texStorage2D(n.TEXTURE_2D,be,Ae,te.width,te.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ge,Fe,re);g(S)&&m(K),ke.__version=Y.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function se(U,S,G){if(S.image.length!==6)return;let K=Ge(U,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let Y=i.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(n.TEXTURE0+G);let ke=it.getPrimaries(it.workingColorSpace),ae=S.colorSpace===Ms?null:it.getPrimaries(S.colorSpace),Te=S.colorSpace===Ms||ke===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Ee&&!re?ge[J]=x(S.image[J],!0,s.maxCubemapSize):ge[J]=re?S.image[J].image:S.image[J],ge[J]=en(S,ge[J]);let Fe=ge[0],Ae=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Ye=y(S.internalFormat,Ae,fe,S.colorSpace),$=S.isVideoTexture!==!0,oe=Y.__version===void 0||K===!0,ce=Q.dataReady,be=A(S,Fe);pe(n.TEXTURE_CUBE_MAP,S);let te;if(Ee){$&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,Fe.width,Fe.height);for(let J=0;J<6;J++){te=ge[J].mipmaps;for(let Me=0;Me<te.length;Me++){let We=te[Me];S.format!==Zn?Ae!==null?$?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,We.width,We.height,Ae,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,We.width,We.height,Ae,fe,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Ye,We.width,We.height,0,Ae,fe,We.data)}}}else{if(te=S.mipmaps,$&&oe){te.length>0&&be++;let J=$t(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(re){$?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Ae,fe,ge[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,ge[J].width,ge[J].height,0,Ae,fe,ge[J].data);for(let Me=0;Me<te.length;Me++){let Tt=te[Me].image[J].image;$?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Tt.width,Tt.height,Ae,fe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Ye,Tt.width,Tt.height,0,Ae,fe,Tt.data)}}else{$?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,fe,ge[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Ae,fe,ge[J]);for(let Me=0;Me<te.length;Me++){let We=te[Me];$?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Ae,fe,We.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Ye,Ae,fe,We.image[J])}}}g(S)&&m(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version}function Se(U,S,G,K,Q,Y){let ke=r.convert(G.format,G.colorSpace),ae=r.convert(G.type),Te=y(G.internalFormat,ke,ae,G.colorSpace),Ee=i.get(S),re=i.get(G);if(re.__renderTarget=S,!Ee.__hasExternalTextures){let ge=Math.max(1,S.width>>Y),Fe=Math.max(1,S.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,Te,ge,Fe,S.depth,0,ke,ae,null):t.texImage2D(Q,Y,Te,ge,Fe,0,ke,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Q,re.__webglTexture,0,rt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Q,re.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(U,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),S.depthBuffer){let K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=v(S.stencilBuffer,Q),ke=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=rt(S);ve(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Y,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,U)}else{let K=S.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],ke=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),Te=y(Y.internalFormat,ke,ae,Y.colorSpace),Ee=rt(S);G&&ve(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Te,S.width,S.height):ve(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(U,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let Q=K.__webglTexture,Y=rt(S);if(S.depthTexture.format===Co)ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Ho)ve(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function vt(U){let S=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==U.depthTexture){let K=U.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(U.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=U.texture.mipmaps;K&&K.length>0?ze(S.__webglFramebuffer[0],U):ze(S.__webglFramebuffer,U)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),Ce(S.__webglDepthbuffer[K],U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else{let K=U.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ce(S.__webglDepthbuffer,U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(U,S,G){let K=i.get(U);S!==void 0&&Se(K.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&vt(U)}function I(U){let S=U.texture,G=i.get(U),K=i.get(S);U.addEventListener("dispose",R);let Q=U.textures,Y=U.isWebGLCubeRenderTarget===!0,ke=Q.length>1;if(ke||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),Y){G.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ae]=[];for(let Te=0;Te<S.mipmaps.length;Te++)G.__webglFramebuffer[ae][Te]=n.createFramebuffer()}else G.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)G.__webglFramebuffer[ae]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ke)for(let ae=0,Te=Q.length;ae<Te;ae++){let Ee=i.get(Q[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ve(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Te=Q[ae];G.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ae]);let Ee=r.convert(Te.format,Te.colorSpace),re=r.convert(Te.type),ge=y(Te.internalFormat,Ee,re,Te.colorSpace,U.isXRRenderTarget===!0),Fe=rt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ge,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,G.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),pe(n.TEXTURE_CUBE_MAP,S);for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)Se(G.__webglFramebuffer[ae][Te],U,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else Se(G.__webglFramebuffer[ae],U,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ae=0,Te=Q.length;ae<Te;ae++){let Ee=Q[ae],re=i.get(Ee),ge=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ge=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),pe(ge,Ee),Se(G.__webglFramebuffer,U,Ee,n.COLOR_ATTACHMENT0+ae,ge,0),g(Ee)&&m(ge)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ae=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),pe(ae,S),S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)Se(G.__webglFramebuffer[Te],U,S,n.COLOR_ATTACHMENT0,ae,Te);else Se(G.__webglFramebuffer,U,S,n.COLOR_ATTACHMENT0,ae,0);g(S)&&m(ae),t.unbindTexture()}U.depthBuffer&&vt(U)}function xe(U){let S=U.textures;for(let G=0,K=S.length;G<K;G++){let Q=S[G];if(g(Q)){let Y=_(U),ke=i.get(Q).__webglTexture;t.bindTexture(Y,ke),m(Y),t.unbindTexture()}}}let ee=[],Ie=[];function ue(U){if(U.samples>0){if(ve(U)===!1){let S=U.textures,G=U.width,K=U.height,Q=n.COLOR_BUFFER_BIT,Y=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(U),ae=S.length>1;if(ae)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Te=U.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ee]);let re=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,Q,n.NEAREST),l===!0&&(ee.length=0,Ie.length=0,ee.push(n.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ee.push(Y),Ie.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ee]);let re=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let S=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function rt(U){return Math.min(s.maxSamples,U.samples)}function ve(U){let S=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function je(U){let S=o.render.frame;d.get(U)!==S&&(d.set(U,S),U.update())}function en(U,S){let G=U.colorSpace,K=U.format,Q=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==cn&&G!==Ms&&(it.getTransfer(G)===mt?(K!==Zn||Q!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function $t(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=Ke,this.setupRenderTarget=I,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ve}function RM(n,e){function t(i,s=Ms){let r,o=it.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===ed)return n.UNSIGNED_SHORT_4_4_4_4;if(i===td)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.BYTE;if(i===Ah)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===$o)return n.HALF_FLOAT;if(i===Ch)return n.ALPHA;if(i===kh)return n.RGB;if(i===Zn)return n.RGBA;if(i===Co)return n.DEPTH_COMPONENT;if(i===Ho)return n.DEPTH_STENCIL;if(i===Go)return n.RED;if(i===nd)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===id)return n.RG_INTEGER;if(i===sd)return n.RGBA_INTEGER;if(i===nl||i===il||i===sl||i===rl)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rd||i===od||i===ad||i===ld)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===od)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ad)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ld)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cd||i===dd||i===ud)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cd||i===dd)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ud)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hd||i===pd||i===fd||i===md||i===gd||i===xd||i===vd||i===yd||i===bd||i===_d||i===wd||i===Md||i===Sd||i===Td)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===md)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_d)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Md)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sd)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Td)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===Ed||i===Ad)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ed)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Rd||i===Cd||i===kd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Od=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Od(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new An({vertexShader:CM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},np=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,p=null,x=new tp,g={},m=t.getContextAttributes(),_=null,y=null,v=[],A=[],M=new Pe,R=null,P=new Wt;P.viewport=new lt;let w=new Wt;w.viewport=new lt;let b=[P,w],T=new Fc,D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=v[q];return ie===void 0&&(ie=new Po,v[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=v[q];return ie===void 0&&(ie=new Po,v[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=v[q];return ie===void 0&&(ie=new Po,v[q]=ie),ie.getHandSpace()};function N(q){let ie=A.indexOf(q.inputSource);if(ie===-1)return;let se=v[ie];se!==void 0&&(se.update(q.inputSource,q.frame,c||o),se.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",L);for(let q=0;q<v.length;q++){let ie=A[q];ie!==null&&(A[q]=null,v[q].disconnect(ie))}D=null,C=null,x.reset();for(let q in g)delete g[q];e.setRenderTarget(_),f=null,h=null,u=null,s=null,y=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Se=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Ho:Co,Se=m.stencil?Vo:Xi);let ze={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=u.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new ri(h.textureWidth,h.textureHeight,{format:Zn,type:Ri,depthTexture:new Ir(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ri(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(q){for(let ie=0;ie<q.removed.length;ie++){let se=q.removed[ie],Se=A.indexOf(se);Se>=0&&(A[Se]=null,v[Se].disconnect(se))}for(let ie=0;ie<q.added.length;ie++){let se=q.added[ie],Se=A.indexOf(se);if(Se===-1){for(let ze=0;ze<v.length;ze++)if(ze>=A.length){A.push(se),Se=ze;break}else if(A[ze]===null){A[ze]=se,Se=ze;break}if(Se===-1)break}let Ce=v[Se];Ce&&Ce.connect(se)}}let z=new B,F=new B;function j(q,ie,se){z.setFromMatrixPosition(ie.matrixWorld),F.setFromMatrixPosition(se.matrixWorld);let Se=z.distanceTo(F),Ce=ie.projectionMatrix.elements,ze=se.projectionMatrix.elements,vt=Ce[14]/(Ce[10]-1),Ke=Ce[14]/(Ce[10]+1),I=(Ce[9]+1)/Ce[5],xe=(Ce[9]-1)/Ce[5],ee=(Ce[8]-1)/Ce[0],Ie=(ze[8]+1)/ze[0],ue=vt*ee,rt=vt*Ie,ve=Se/(-ee+Ie),je=ve*-ee;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(je),q.translateZ(ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let en=vt+ve,$t=Ke+ve,U=ue-je,S=rt+(Se-je),G=I*Ke/$t*en,K=xe*Ke/$t*en;q.projectionMatrix.makePerspective(U,S,G,K,en,$t),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Z(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,se=q.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(se=x.depthFar)),T.near=w.near=P.near=ie,T.far=w.far=P.far=se,(D!==T.near||C!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),D=T.near,C=T.far),T.layers.mask=q.layers.mask|6,P.layers.mask=T.layers.mask&3,w.layers.mask=T.layers.mask&5;let Se=q.parent,Ce=T.cameras;Z(T,Se);for(let ze=0;ze<Ce.length;ze++)Z(Ce[ze],Se);Ce.length===2?j(T,P,w):T.projectionMatrix.copy(P.projectionMatrix),le(q,T,Se)};function le(q,ie,se){se===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(T)},this.getCameraTexture=function(q){return g[q]};let pe=null;function Ge(q,ie){if(d=ie.getViewerPose(c||o),p=ie,d!==null){let se=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Se=!1;se.length!==T.cameras.length&&(T.cameras.length=0,Se=!0);for(let Ke=0;Ke<se.length;Ke++){let I=se[Ke],xe=null;if(f!==null)xe=f.getViewport(I);else{let Ie=u.getViewSubImage(h,I);xe=Ie.viewport,Ke===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let ee=b[Ke];ee===void 0&&(ee=new Wt,ee.layers.enable(Ke),ee.viewport=new lt,b[Ke]=ee),ee.matrix.fromArray(I.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(I.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(xe.x,xe.y,xe.width,xe.height),Ke===0&&(T.matrix.copy(ee.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Se===!0&&T.cameras.push(ee)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Ke=u.getDepthInformation(se[0]);Ke&&Ke.isValid&&Ke.texture&&x.init(Ke,s.renderState)}if(Ce&&Ce.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Ke=0;Ke<se.length;Ke++){let I=se[Ke].camera;if(I){let xe=g[I];xe||(xe=new Od,g[I]=xe);let ee=u.getCameraImage(I);xe.sourceTexture=ee}}}for(let se=0;se<v.length;se++){let Se=A[se],Ce=v[se];Se!==null&&Ce!==void 0&&Ce.update(Se,ie,c||o)}pe&&pe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}let Xe=new tg;Xe.setAnimationLoop(Ge),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}},Vr=new oi,IM=new He;function PM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Vr.copy(v),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),g.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(Vr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(p(_),v=d(_),s[_.id]=v,_.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(h(_),r[_.id]=M)}function d(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),A=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let y=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,R=v.length;M<R;M++){let P=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,b=P.length;w<b;w++){let T=P[w];if(f(T,M,w,A)===!0){let D=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],N=0;for(let O=0;O<C.length;O++){let L=C[O],z=x(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,D+N,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,v,A){let M=_.value,R=y+"_"+v;if(A[R]===void 0)return typeof M=="number"||typeof M=="boolean"?A[R]=M:A[R]=M.clone(),!0;{let P=A[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return A[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function p(_){let y=_.uniforms,v=0,A=16;for(let R=0,P=y.length;R<P;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,T=w.length;b<T;b++){let D=w[b],C=Array.isArray(D.value)?D.value:[D.value];for(let N=0,O=C.length;N<O;N++){let L=C[N],z=x(L),F=v%A,j=F%z.boundary,Z=F+j;v+=j,Z!==0&&A-Z<z.storage&&(v+=A-Z),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=z.storage}}}let M=v%A;return M>0&&(v+=A-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Fd=class{constructor(e={}){let{canvas:t=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Dt;let M=0,R=0,P=null,w=-1,b=null,T=new lt,D=new lt,C=null,N=new _e(0),O=0,L=t.width,z=t.height,F=1,j=null,Z=null,le=new lt(0,0,L,z),pe=new lt(0,0,L,z),Ge=!1,Xe=new No,q=!1,ie=!1,se=new He,Se=new B,Ce=new lt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Ke(){return P===null?F:1}let I=i;function xe(k,V){return t.getContext(k,V)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let V="webgl2";if(I=xe(V,k),I===null)throw xe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ee,Ie,ue,rt,ve,je,en,$t,U,S,G,K,Q,Y,ke,ae,Te,Ee,re,ge,Fe,Ae,fe,Ye;function $(){ee=new Z_(I),ee.init(),Ae=new RM(I,ee),Ie=new G_(I,ee,e,Ae),ue=new EM(I,ee),Ie.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),rt=new ew(I),ve=new pM,je=new AM(I,ee,ue,ve,Ie,Ae,rt),en=new X_(v),$t=new K_(v),U=new oy(I),fe=new V_(I,U),S=new J_(I,U,rt,fe),G=new nw(I,S,U,rt),re=new tw(I,Ie,je),ae=new W_(ve),K=new hM(v,en,$t,ee,Ie,fe,ae),Q=new PM(v,ve),Y=new mM,ke=new _M(ee),Ee=new $_(v,en,$t,ue,G,f,l),Te=new SM(v,G,Ie),Ye=new LM(I,rt,Ie,ue),ge=new H_(I,ee,rt),Fe=new Q_(I,ee,rt),rt.programs=K.programs,v.capabilities=Ie,v.extensions=ee,v.properties=ve,v.renderLists=Y,v.shadowMap=Te,v.state=ue,v.info=rt}$();let oe=new np(v,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let k=ee.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ee.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(k){k!==void 0&&(F=k,this.setSize(L,z,!1))},this.getSize=function(k){return k.set(L,z)},this.setSize=function(k,V,W=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,z=V,t.width=Math.floor(k*F),t.height=Math.floor(V*F),W===!0&&(t.style.width=k+"px",t.style.height=V+"px"),this.setViewport(0,0,k,V)},this.getDrawingBufferSize=function(k){return k.set(L*F,z*F).floor()},this.setDrawingBufferSize=function(k,V,W){L=k,z=V,F=W,t.width=Math.floor(k*W),t.height=Math.floor(V*W),this.setViewport(0,0,k,V)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(le)},this.setViewport=function(k,V,W,X){k.isVector4?le.set(k.x,k.y,k.z,k.w):le.set(k,V,W,X),ue.viewport(T.copy(le).multiplyScalar(F).round())},this.getScissor=function(k){return k.copy(pe)},this.setScissor=function(k,V,W,X){k.isVector4?pe.set(k.x,k.y,k.z,k.w):pe.set(k,V,W,X),ue.scissor(D.copy(pe).multiplyScalar(F).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(k){ue.setScissorTest(Ge=k)},this.setOpaqueSort=function(k){j=k},this.setTransparentSort=function(k){Z=k},this.getClearColor=function(k){return k.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(k=!0,V=!0,W=!0){let X=0;if(k){let H=!1;if(P!==null){let ne=P.texture.format;H=ne===sd||ne===id||ne===nd}if(H){let ne=P.texture.type,me=ne===Ri||ne===Xi||ne===zo||ne===Vo||ne===ed||ne===td,we=Ee.getClearColor(),ye=Ee.getClearAlpha(),Ue=we.r,$e=we.g,Le=we.b;me?(p[0]=Ue,p[1]=$e,p[2]=Le,p[3]=ye,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=Ue,x[1]=$e,x[2]=Le,x[3]=ye,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}V&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),Y.dispose(),ke.dispose(),ve.dispose(),en.dispose(),$t.dispose(),G.dispose(),fe.dispose(),Ye.dispose(),K.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Di),oe.removeEventListener("sessionend",$f),cr.stop()};function ce(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let k=rt.autoReset,V=Te.enabled,W=Te.autoUpdate,X=Te.needsUpdate,H=Te.type;$(),rt.autoReset=k,Te.enabled=V,Te.autoUpdate=W,Te.needsUpdate=X,Te.type=H}function te(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function J(k){let V=k.target;V.removeEventListener("dispose",J),Me(V)}function Me(k){We(k),ve.remove(k)}function We(k){let V=ve.get(k).programs;V!==void 0&&(V.forEach(function(W){K.releaseProgram(W)}),k.isShaderMaterial&&K.releaseShaderCache(k))}this.renderBufferDirect=function(k,V,W,X,H,ne){V===null&&(V=ze);let me=H.isMesh&&H.matrixWorld.determinant()<0,we=Zv(k,V,W,X,H);ue.setMaterial(X,me);let ye=W.index,Ue=1;if(X.wireframe===!0){if(ye=S.getWireframeAttribute(W),ye===void 0)return;Ue=2}let $e=W.drawRange,Le=W.attributes.position,nt=$e.start*Ue,yt=($e.start+$e.count)*Ue;ne!==null&&(nt=Math.max(nt,ne.start*Ue),yt=Math.min(yt,(ne.start+ne.count)*Ue)),ye!==null?(nt=Math.max(nt,0),yt=Math.min(yt,ye.count)):Le!=null&&(nt=Math.max(nt,0),yt=Math.min(yt,Le.count));let Ft=yt-nt;if(Ft<0||Ft===1/0)return;fe.setup(H,X,we,W,ye);let At,wt=ge;if(ye!==null&&(At=U.get(ye),wt=Fe,wt.setIndex(At)),H.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*Ke()),wt.setMode(I.LINES)):wt.setMode(I.TRIANGLES);else if(H.isLine){let De=X.linewidth;De===void 0&&(De=1),ue.setLineWidth(De*Ke()),H.isLineSegments?wt.setMode(I.LINES):H.isLineLoop?wt.setMode(I.LINE_LOOP):wt.setMode(I.LINE_STRIP)}else H.isPoints?wt.setMode(I.POINTS):H.isSprite&&wt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))wt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let De=H._multiDrawStarts,It=H._multiDrawCounts,ot=H._multiDrawCount,Hn=ye?U.get(ye).bytesPerElement:1,ao=ve.get(X).currentProgram.getUniforms();for(let Gn=0;Gn<ot;Gn++)ao.setValue(I,"_gl_DrawID",Gn),wt.render(De[Gn]/Hn,It[Gn])}else if(H.isInstancedMesh)wt.renderInstances(nt,Ft,H.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,De);wt.renderInstances(nt,Ft,It)}else wt.render(nt,Ft)};function Tt(k,V,W){k.transparent===!0&&k.side===Un&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,zl(k,V,W),k.side=qn,k.needsUpdate=!0,zl(k,V,W),k.side=Un):zl(k,V,W)}this.compile=function(k,V,W=null){W===null&&(W=k),m=ke.get(W),m.init(V),y.push(m),W.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),k!==W&&k.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let X=new Set;return k.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ne=H.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){let we=ne[me];Tt(we,W,H),X.add(we)}else Tt(ne,W,H),X.add(ne)}),m=y.pop(),X},this.compileAsync=function(k,V,W=null){let X=this.compile(k,V,W);return new Promise(H=>{function ne(){if(X.forEach(function(me){ve.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){H(k);return}setTimeout(ne,10)}ee.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let dt=null;function ss(k){dt&&dt(k)}function Di(){cr.stop()}function $f(){cr.start()}let cr=new tg;cr.setAnimationLoop(ss),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(k){dt=k,oe.setAnimationLoop(k),k===null?cr.stop():cr.start()},oe.addEventListener("sessionstart",Di),oe.addEventListener("sessionend",$f),this.render=function(k,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(V),V=oe.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,V,P),m=ke.get(k,y.length),m.init(V),y.push(m),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Xe.setFromProjectionMatrix(se,Mi,V.reversedDepth),ie=this.localClippingEnabled,q=ae.init(this.clippingPlanes,ie),g=Y.get(k,_.length),g.init(),_.push(g),oe.enabled===!0&&oe.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&Nu(ne,V,-1/0,v.sortObjects)}Nu(k,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,Z),vt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,vt&&Ee.addToRenderList(g,k),this.info.render.frame++,q===!0&&ae.beginShadows();let W=m.state.shadowsArray;Te.render(W,k,V),q===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,H=g.transmissive;if(m.setupLights(),V.isArrayCamera){let ne=V.cameras;if(H.length>0)for(let me=0,we=ne.length;me<we;me++){let ye=ne[me];Hf(X,H,k,ye)}vt&&Ee.render(k);for(let me=0,we=ne.length;me<we;me++){let ye=ne[me];Vf(g,k,ye,ye.viewport)}}else H.length>0&&Hf(X,H,k,V),vt&&Ee.render(k),Vf(g,k,V);P!==null&&R===0&&(je.updateMultisampleRenderTarget(P),je.updateRenderTargetMipmap(P)),k.isScene===!0&&k.onAfterRender(v,k,V),fe.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],q===!0&&ae.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Nu(k,V,W,X){if(k.visible===!1)return;if(k.layers.test(V.layers)){if(k.isGroup)W=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(V);else if(k.isLight)m.pushLight(k),k.castShadow&&m.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||Xe.intersectsSprite(k)){X&&Ce.setFromMatrixPosition(k.matrixWorld).applyMatrix4(se);let me=G.update(k),we=k.material;we.visible&&g.push(k,me,we,W,Ce.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||Xe.intersectsObject(k))){let me=G.update(k),we=k.material;if(X&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Ce.copy(k.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ce.copy(me.boundingSphere.center)),Ce.applyMatrix4(k.matrixWorld).applyMatrix4(se)),Array.isArray(we)){let ye=me.groups;for(let Ue=0,$e=ye.length;Ue<$e;Ue++){let Le=ye[Ue],nt=we[Le.materialIndex];nt&&nt.visible&&g.push(k,me,nt,W,Ce.z,Le)}}else we.visible&&g.push(k,me,we,W,Ce.z,null)}}let ne=k.children;for(let me=0,we=ne.length;me<we;me++)Nu(ne[me],V,W,X)}function Vf(k,V,W,X){let H=k.opaque,ne=k.transmissive,me=k.transparent;m.setupLightsView(W),q===!0&&ae.setGlobalState(v.clippingPlanes,W),X&&ue.viewport(T.copy(X)),H.length>0&&Bl(H,V,W),ne.length>0&&Bl(ne,V,W),me.length>0&&Bl(me,V,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Hf(k,V,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ri(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?$o:Ri,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ne=m.state.transmissionRenderTarget[X.id],me=X.viewport||T;ne.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),ye=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(N),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),vt&&Ee.render(W);let $e=v.toneMapping;v.toneMapping=ws;let Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),q===!0&&ae.setGlobalState(v.clippingPlanes,X),Bl(k,W,X),je.updateMultisampleRenderTarget(ne),je.updateRenderTargetMipmap(ne),ee.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let yt=0,Ft=V.length;yt<Ft;yt++){let At=V[yt],wt=At.object,De=At.geometry,It=At.material,ot=At.group;if(It.side===Un&&wt.layers.test(X.layers)){let Hn=It.side;It.side=dn,It.needsUpdate=!0,Gf(wt,W,X,De,It,ot),It.side=Hn,It.needsUpdate=!0,nt=!0}}nt===!0&&(je.updateMultisampleRenderTarget(ne),je.updateRenderTargetMipmap(ne))}v.setRenderTarget(we,ye,Ue),v.setClearColor(N,O),Le!==void 0&&(X.viewport=Le),v.toneMapping=$e}function Bl(k,V,W){let X=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ne=k.length;H<ne;H++){let me=k[H],we=me.object,ye=me.geometry,Ue=me.group,$e=me.material;$e.allowOverride===!0&&X!==null&&($e=X),we.layers.test(W.layers)&&Gf(we,V,W,ye,$e,Ue)}}function Gf(k,V,W,X,H,ne){k.onBeforeRender(v,V,W,X,H,ne),k.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),H.onBeforeRender(v,V,W,X,k,ne),H.transparent===!0&&H.side===Un&&H.forceSinglePass===!1?(H.side=dn,H.needsUpdate=!0,v.renderBufferDirect(W,V,X,H,k,ne),H.side=qn,H.needsUpdate=!0,v.renderBufferDirect(W,V,X,H,k,ne),H.side=Un):v.renderBufferDirect(W,V,X,H,k,ne),k.onAfterRender(v,V,W,X,H,ne)}function zl(k,V,W){V.isScene!==!0&&(V=ze);let X=ve.get(k),H=m.state.lights,ne=m.state.shadowsArray,me=H.state.version,we=K.getParameters(k,H.state,ne,V,W),ye=K.getProgramCacheKey(we),Ue=X.programs;X.environment=k.isMeshStandardMaterial?V.environment:null,X.fog=V.fog,X.envMap=(k.isMeshStandardMaterial?$t:en).get(k.envMap||X.environment),X.envMapRotation=X.environment!==null&&k.envMap===null?V.environmentRotation:k.envMapRotation,Ue===void 0&&(k.addEventListener("dispose",J),Ue=new Map,X.programs=Ue);let $e=Ue.get(ye);if($e!==void 0){if(X.currentProgram===$e&&X.lightsStateVersion===me)return Xf(k,we),$e}else we.uniforms=K.getUniforms(k),k.onBeforeCompile(we,v),$e=K.acquireProgram(we,ye),Ue.set(ye,$e),X.uniforms=we.uniforms;let Le=X.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Le.clippingPlanes=ae.uniform),Xf(k,we),X.needsLights=Qv(k),X.lightsStateVersion=me,X.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMap.value=H.state.directionalShadowMap,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotShadowMap.value=H.state.spotShadowMap,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMap.value=H.state.pointShadowMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=$e,X.uniformsList=null,$e}function Wf(k){if(k.uniformsList===null){let V=k.currentProgram.getUniforms();k.uniformsList=jo.seqWithValue(V.seq,k.uniforms)}return k.uniformsList}function Xf(k,V){let W=ve.get(k);W.outputColorSpace=V.outputColorSpace,W.batching=V.batching,W.batchingColor=V.batchingColor,W.instancing=V.instancing,W.instancingColor=V.instancingColor,W.instancingMorph=V.instancingMorph,W.skinning=V.skinning,W.morphTargets=V.morphTargets,W.morphNormals=V.morphNormals,W.morphColors=V.morphColors,W.morphTargetsCount=V.morphTargetsCount,W.numClippingPlanes=V.numClippingPlanes,W.numIntersection=V.numClipIntersection,W.vertexAlphas=V.vertexAlphas,W.vertexTangents=V.vertexTangents,W.toneMapping=V.toneMapping}function Zv(k,V,W,X,H){V.isScene!==!0&&(V=ze),je.resetTextureUnits();let ne=V.fog,me=X.isMeshStandardMaterial?V.environment:null,we=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cn,ye=(X.isMeshStandardMaterial?$t:en).get(X.envMap||me),Ue=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,yt=!!W.morphAttributes.color,Ft=ws;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let At=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=At!==void 0?At.length:0,De=ve.get(X),It=m.state.lights;if(q===!0&&(ie===!0||k!==b)){let Mn=k===b&&X.id===w;ae.setState(X,k,Mn)}let ot=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==It.state.version||De.outputColorSpace!==we||H.isBatchedMesh&&De.batching===!1||!H.isBatchedMesh&&De.batching===!0||H.isBatchedMesh&&De.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&De.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&De.instancing===!1||!H.isInstancedMesh&&De.instancing===!0||H.isSkinnedMesh&&De.skinning===!1||!H.isSkinnedMesh&&De.skinning===!0||H.isInstancedMesh&&De.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&De.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&De.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&De.instancingMorph===!1&&H.morphTexture!==null||De.envMap!==ye||X.fog===!0&&De.fog!==ne||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Ue||De.vertexTangents!==$e||De.morphTargets!==Le||De.morphNormals!==nt||De.morphColors!==yt||De.toneMapping!==Ft||De.morphTargetsCount!==wt)&&(ot=!0):(ot=!0,De.__version=X.version);let Hn=De.currentProgram;ot===!0&&(Hn=zl(X,V,H));let ao=!1,Gn=!1,ma=!1,Pt=Hn.getUniforms(),ti=De.uniforms;if(ue.useProgram(Hn.program)&&(ao=!0,Gn=!0,ma=!0),X.id!==w&&(w=X.id,Gn=!0),ao||b!==k){ue.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Pt.setValue(I,"projectionMatrix",k.projectionMatrix),Pt.setValue(I,"viewMatrix",k.matrixWorldInverse);let Pn=Pt.map.cameraPosition;Pn!==void 0&&Pn.setValue(I,Se.setFromMatrixPosition(k.matrixWorld)),Ie.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",k.isOrthographicCamera===!0),b!==k&&(b=k,Gn=!0,ma=!0)}if(H.isSkinnedMesh){Pt.setOptional(I,H,"bindMatrix"),Pt.setOptional(I,H,"bindMatrixInverse");let Mn=H.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Pt.setValue(I,"boneTexture",Mn.boneTexture,je))}H.isBatchedMesh&&(Pt.setOptional(I,H,"batchingTexture"),Pt.setValue(I,"batchingTexture",H._matricesTexture,je),Pt.setOptional(I,H,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",H._indirectTexture,je),Pt.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",H._colorsTexture,je));let ni=W.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&re.update(H,W,Hn),(Gn||De.receiveShadow!==H.receiveShadow)&&(De.receiveShadow=H.receiveShadow,Pt.setValue(I,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ti.envMap.value=ye,ti.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&V.environment!==null&&(ti.envMapIntensity.value=V.environmentIntensity),Gn&&(Pt.setValue(I,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&Jv(ti,ma),ne&&X.fog===!0&&Q.refreshFogUniforms(ti,ne),Q.refreshMaterialUniforms(ti,X,F,z,m.state.transmissionRenderTarget[k.id]),jo.upload(I,Wf(De),ti,je)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jo.upload(I,Wf(De),ti,je),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(I,"center",H.center),Pt.setValue(I,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(I,"normalMatrix",H.normalMatrix),Pt.setValue(I,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Mn=X.uniformsGroups;for(let Pn=0,Uu=Mn.length;Pn<Uu;Pn++){let dr=Mn[Pn];Ye.update(dr,Hn),Ye.bind(dr,Hn)}}return Hn}function Jv(k,V){k.ambientLightColor.needsUpdate=V,k.lightProbe.needsUpdate=V,k.directionalLights.needsUpdate=V,k.directionalLightShadows.needsUpdate=V,k.pointLights.needsUpdate=V,k.pointLightShadows.needsUpdate=V,k.spotLights.needsUpdate=V,k.spotLightShadows.needsUpdate=V,k.rectAreaLights.needsUpdate=V,k.hemisphereLights.needsUpdate=V}function Qv(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(k,V,W){let X=ve.get(k);X.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ve.get(k.texture).__webglTexture=V,ve.get(k.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,V){let W=ve.get(k);W.__webglFramebuffer=V,W.__useDefaultFramebuffer=V===void 0};let e1=I.createFramebuffer();this.setRenderTarget=function(k,V=0,W=0){P=k,M=V,R=W;let X=!0,H=null,ne=!1,me=!1;if(k){let ye=ve.get(k);if(ye.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(ye.__webglFramebuffer===void 0)je.setupRenderTarget(k);else if(ye.__hasExternalTextures)je.rebindTextures(k,ve.get(k.texture).__webglTexture,ve.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Le=k.depthTexture;if(ye.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(k.width!==Le.image.width||k.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(k)}}let Ue=k.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);let $e=ve.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray($e[V])?H=$e[V][W]:H=$e[V],ne=!0):k.samples>0&&je.useMultisampledRTT(k)===!1?H=ve.get(k).__webglMultisampledFramebuffer:Array.isArray($e)?H=$e[W]:H=$e,T.copy(k.viewport),D.copy(k.scissor),C=k.scissorTest}else T.copy(le).multiplyScalar(F).floor(),D.copy(pe).multiplyScalar(F).floor(),C=Ge;if(W!==0&&(H=e1),ue.bindFramebuffer(I.FRAMEBUFFER,H)&&X&&ue.drawBuffers(k,H),ue.viewport(T),ue.scissor(D),ue.setScissorTest(C),ne){let ye=ve.get(k.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,W)}else if(me){let ye=V;for(let Ue=0;Ue<k.textures.length;Ue++){let $e=ve.get(k.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,W,ye)}}else if(k!==null&&W!==0){let ye=ve.get(k.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(k,V,W,X,H,ne,me,we=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ve.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&me!==void 0&&(ye=ye[me]),ye){ue.bindFramebuffer(I.FRAMEBUFFER,ye);try{let Ue=k.textures[we],$e=Ue.format,Le=Ue.type;if(!Ie.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=k.width-X&&W>=0&&W<=k.height-H&&(k.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(V,W,X,H,Ae.convert($e),Ae.convert(Le),ne))}finally{let Ue=P!==null?ve.get(P).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(k,V,W,X,H,ne,me,we=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ve.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&me!==void 0&&(ye=ye[me]),ye)if(V>=0&&V<=k.width-X&&W>=0&&W<=k.height-H){ue.bindFramebuffer(I.FRAMEBUFFER,ye);let Ue=k.textures[we],$e=Ue.format,Le=Ue.type;if(!Ie.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),k.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+we),I.readPixels(V,W,X,H,Ae.convert($e),Ae.convert(Le),0);let yt=P!==null?ve.get(P).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,yt);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await E0(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(nt),I.deleteSync(Ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,V=null,W=0){let X=Math.pow(2,-W),H=Math.floor(k.image.width*X),ne=Math.floor(k.image.height*X),me=V!==null?V.x:0,we=V!==null?V.y:0;je.setTexture2D(k,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,me,we,H,ne),ue.unbindTexture()};let t1=I.createFramebuffer(),n1=I.createFramebuffer();this.copyTextureToTexture=function(k,V,W=null,X=null,H=0,ne=null){ne===null&&(H!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=H,H=0):ne=0);let me,we,ye,Ue,$e,Le,nt,yt,Ft,At=k.isCompressedTexture?k.mipmaps[ne]:k.image;if(W!==null)me=W.max.x-W.min.x,we=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,$e=W.min.y,Le=W.isBox3?W.min.z:0;else{let ni=Math.pow(2,-H);me=Math.floor(At.width*ni),we=Math.floor(At.height*ni),k.isDataArrayTexture?ye=At.depth:k.isData3DTexture?ye=Math.floor(At.depth*ni):ye=1,Ue=0,$e=0,Le=0}X!==null?(nt=X.x,yt=X.y,Ft=X.z):(nt=0,yt=0,Ft=0);let wt=Ae.convert(V.format),De=Ae.convert(V.type),It;V.isData3DTexture?(je.setTexture3D(V,0),It=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),It=I.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let ot=I.getParameter(I.UNPACK_ROW_LENGTH),Hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ao=I.getParameter(I.UNPACK_SKIP_PIXELS),Gn=I.getParameter(I.UNPACK_SKIP_ROWS),ma=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,At.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Le);let Pt=k.isDataArrayTexture||k.isData3DTexture,ti=V.isDataArrayTexture||V.isData3DTexture;if(k.isDepthTexture){let ni=ve.get(k),Mn=ve.get(V),Pn=ve.get(ni.__renderTarget),Uu=ve.get(Mn.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let dr=0;dr<ye;dr++)Pt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(k).__webglTexture,H,Le+dr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(V).__webglTexture,ne,Ft+dr)),I.blitFramebuffer(Ue,$e,me,we,nt,yt,me,we,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||k.isRenderTargetTexture||ve.has(k)){let ni=ve.get(k),Mn=ve.get(V);ue.bindFramebuffer(I.READ_FRAMEBUFFER,t1),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,n1);for(let Pn=0;Pn<ye;Pn++)Pt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,H,Le+Pn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,H),ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,ne,Ft+Pn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,ne),H!==0?I.blitFramebuffer(Ue,$e,me,we,nt,yt,me,we,I.COLOR_BUFFER_BIT,I.NEAREST):ti?I.copyTexSubImage3D(It,ne,nt,yt,Ft+Pn,Ue,$e,me,we):I.copyTexSubImage2D(It,ne,nt,yt,Ue,$e,me,we);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ti?k.isDataTexture||k.isData3DTexture?I.texSubImage3D(It,ne,nt,yt,Ft,me,we,ye,wt,De,At.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(It,ne,nt,yt,Ft,me,we,ye,wt,At.data):I.texSubImage3D(It,ne,nt,yt,Ft,me,we,ye,wt,De,At):k.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,nt,yt,me,we,wt,De,At.data):k.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,nt,yt,At.width,At.height,wt,At.data):I.texSubImage2D(I.TEXTURE_2D,ne,nt,yt,me,we,wt,De,At);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ao),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ma),ne===0&&V.generateMipmaps&&I.generateMipmap(It),ue.unbindTexture()},this.copyTextureToTexture3D=function(k,V,W=null,X=null,H=0){return Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,V,W,X,H)},this.initRenderTarget=function(k){ve.get(k).__webglFramebuffer===void 0&&je.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?je.setTextureCube(k,0):k.isData3DTexture?je.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?je.setTexture2DArray(k,0):je.setTexture2D(k,0),ue.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,ue.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function sp(n,e){if(e===Lh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wo||e===ll){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Wo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var zd=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new up(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Tp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ys.extractUrlBase(e);o=ys.resolveURL(c,this.path)}else o=ys.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dg){try{o[tt.KHR_BINARY_GLTF]=new Ep(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let u=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new cp;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ap(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Rp;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Cp;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function DM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lp=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,d=new _e(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],cn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xs(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ja(d),c.distance=u;break;case"spot":c=new Za(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ss(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},cp=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,i){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},dp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(a,a)}return Promise.all(r)}},hp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wp=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Mp=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Sp=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,d=s.count,u=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,s.mode,s.filter),f})})}else return null}},Tp=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(let p of u){let x=new He,g=new B,m=new Tn,_=new B(1,1,1),y=new Yn(p.geometry,p.material,h);for(let v=0;v<h;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,x.compose(g,m,_));for(let v in l)if(v==="_COLOR_0"){let A=l[v];y.instanceColor=new Ws(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);ct.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}},dg="glTF",hl=12,og={JSON:1313821514,BIN:5130562},Ep=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-hl,r=new DataView(e,hl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===og.JSON){let c=new Uint8Array(e,hl+o,a);this.content=i.decode(c)}else if(l===og.BIN){let c=hl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=Ip[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=Ip[d]||d.toLowerCase();if(o[d]!==void 0){let h=i.accessors[e.attributes[d]],f=Ko[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,h){s.decodeDracoFile(d,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,cn,h)})})}},Rp=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cp=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},$d=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=s-t,u=(i-t)/d,h=u*u,f=h*u,p=e*c,x=p-c,g=-2*f+3*h,m=f-h,_=1-g,y=m-h+u;for(let v=0;v!==a;v++){let A=o[x+v+a],M=o[x+v+l]*d,R=o[p+v+a],P=o[p+v]*d;r[v]=_*A+y*M+g*R+m*P}return r}},NM=new Tn,kp=class extends $d{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return NM.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ag={9728:qt,9729:En,9984:Jc,9985:Bo,9986:Br,9987:Ai},lg={33071:Oi,33648:Ro,10497:Hs},rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ip={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},UM={CUBICSPLINE:void 0,LINEAR:wr,STEP:_r},op={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function OM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),n.DefaultMaterial}function Wr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ss(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function FM(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(h)}if(s){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return i&&(n.morphAttributes.position=d),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function BM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zM(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ap(t.attributes):e=n.indices+":"+ap(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+ap(n.targets[i]);return e}function ap(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Pp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $M(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VM=new He,Lp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ja(this.options.manager):this.textureLoader=new Qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Wr(r,a,s),Ss(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())r(d,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ys.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=rp[s.type],a=Ko[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Xt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=rp[s.type],c=Ko[s.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(h/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(_);y||(x=new c(a,m*f,s.count*f/d),y=new Er(x,f/d),t.cache.add(_,y)),g=new Gs(y,l,h%f/d,p)}else a===null?x=new c(s.count*l):x=new c(a,h,s.count*l),g=new Xt(x,l,p);if(s.sparse!==void 0){let m=rp.SCALAR,_=Ko[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,A=new _(o[1],y,s.sparse.count*m),M=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new Xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,P=A.length;R<P;R++){let w=A[R];if(g.setX(w,M[R*l]),l>=2&&g.setY(w,M[R*l+1]),l>=3&&g.setZ(w,M[R*l+2]),l>=4&&g.setW(w,M[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return d.magFilter=ag[h.magFilter]||En,d.minFilter=ag[h.minFilter]||Ai,d.wrapS=lg[h.wrapS]||Hs,d.wrapT=lg[h.wrapT]||Hs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==qt&&d.minFilter!==En,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let p=h;t.isImageBitmapLoader===!0&&(p=function(x){let g=new jt(x);g.needsUpdate=!0,h(g)}),t.load(ys.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ss(u,o),u.userData.mimeType=o.mimeType||$M(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Oo,sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Uo,sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Yt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],cn),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Un);let d=r.alphaMode||op.OPAQUE;if(d===op.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===op.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ht){let u=r.emissiveFactor;a.emissive=new _e().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&Wr(s,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=zM(c),u=s[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=cg(new Vt,c,t),s[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?OM(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,p=d.length;f<p;f++){let x=d[f],g=o[f],m,_=c[f];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ar(x,_):new st(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===di.TRIANGLE_STRIP?m.geometry=sp(m.geometry,ll):g.mode===di.TRIANGLE_FAN&&(m.geometry=sp(m.geometry,Wo));else if(g.mode===di.LINES)m=new $a(x,_);else if(g.mode===di.LINE_STRIP)m=new Cr(x,_);else if(g.mode===di.LINE_LOOP)m=new Va(x,_);else if(g.mode===di.POINTS)m=new kr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&BM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ss(m,r),g.extensions&&Wr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Wr(s,u[0],r),u[0];let h=new _t;r.extensions&&Wr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(dl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ss(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new He;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new za(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=s.channels.length;u<h;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,y=h.length;_<y;_++){let v=h[_],A=f[_],M=p[_],R=x[_],P=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=i._createAnimationTracks(v,A,M,R,P);if(w)for(let b=0;b<w.length;b++)m.push(w[b])}return new Nr(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,VM)});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new Do:c.length>1?d=new _t:c.length===1?d=c[0]:d=new ct,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=o),Ss(d,r),r.extensions&&Wr(i,d,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(d);s.associations.set(d,{...u})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new _t;i.name&&(r.name=s.createUniqueName(i.name)),Ss(r,i),i.extensions&&Wr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)r.add(l[d]);let c=d=>{let u=new Map;for(let[h,f]of s.associations)(h instanceof sn||h instanceof jt)&&u.set(h,f);return d.traverse(h=>{let f=s.associations.get(h);f!=null&&u.set(h,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];js[r.path]===js.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(js[r.path]){case js.weights:c=$i;break;case js.rotation:c=Vi;break;case js.translation:case js.scale:c=Hi;break;default:i.itemSize===1?c=$i:c=Hi;break}let d=s.interpolation!==void 0?UM[s.interpolation]:wr,u=this._getArrayFromAccessor(i);for(let h=0,f=l.length;h<f;h++){let p=new c(l[h]+"."+js[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Vi?kp:$d;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HM(n,e,t){let i=e.attributes,s=new jn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let d=Pp(Ko[a.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,d=r.length;c<d;c++){let u=r[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let x=Pp(Ko[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Ln;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function cg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Ip[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return it.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ss(n,e),HM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?FM(n,e.targets,t):n})}function ug(){let n=new Rr(new Uint8Array([83,112,202,229,255]),5,1,Go);return n.minFilter=n.magFilter=qt,n.needsUpdate=!0,n}var GM={FaceHighlight:2,FaceEyeline:3,FaceEyelash:4,FaceBrow:5,FaceBlush:1};function WM(n,e){let t={skin:`
      float shade = smoothstep(-0.33,-0.21,dot(normal,normalize(vec3(0.32,0.77,0.58))));
      outgoingLight = diffuseColor.rgb*mix(vec3(.82,.65,.65),vec3(1.,.985,.995),shade);
      outgoingLight *= 0.92 + 0.08 * smoothstep(-.5,.12,normal.y);`,hair:`
      float nv = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float key = dot(normal, normalize(vec3(0.45,0.63,0.67)));
      float band = smoothstep(-.22,-.155,key);
      vec3 dye=diffuseColor.rgb * mix(vec3(.52,.5,.69),vec3(1.04,.99,1.02),band);
      float rim = smoothstep(.61,.94,1.-nv)*smoothstep(-.5,.6,normal.y);
      outgoingLight=mix(outgoingLight,dye,.56) + (.043+.14*diffuseColor.rgb)*rim;`,cloth:`
      float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float rim = smoothstep(.66,.94,1.-nv)*smoothstep(-.31,.5,normal.y);
      float key = smoothstep(-.16,-.085,dot(normal,normalize(vec3(.45,.65,.73))));
      vec3 fabric=diffuseColor.rgb * mix(vec3(.57,.54,.65),vec3(1.03,1.,1.02),key);
      outgoingLight=mix(outgoingLight,fabric,.41)+(.022+.065*diffuseColor.rgb)*rim;`,metal:`
      float ndh = max(0.,dot(normal, normalize(normalize(vViewPosition)+vec3(.5,.75,.4))));
      float glint = smoothstep(.955,.974,ndh);
      float rim = smoothstep(.64,.92,1.-max(0.,dot(normal,normalize(vViewPosition))));
      outgoingLight+=vec3(1.,.93,.75) * (.18*glint+.046*rim);`}[e];t&&(n.customProgramCacheKey=()=>"sky-"+e,n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",t+`
#include <opaque_fragment>`)})}function XM(n){let e=new ht({color:2695737,side:dn});return e.customProgramCacheKey=()=>"sky-ink-"+n,e.onBeforeCompile=t=>{let i="#include <begin_vertex>";t.vertexShader=t.vertexShader.replace(i,i+`
transformed+=normal*`+n.toFixed(6)+";")},e}function hg(n,e){let t=new Set,i=new Map,s=[],r=[],o=[],a=[],l=!1;n.traverse(c=>{c.isMesh&&/^FaceSkin/.test(c.material?.name)&&(l=!0)}),n.traverse(c=>{if(!c.isMesh)return;/^Rice/.test(c.name)&&o.push(c),/^Shackle/.test(c.name)&&a.push(c);let d=c.material;t.add(d);let u=d.name.replace(/\.\d+$/,""),h=l&&/^(FaceSkin|SkinNeck|SkinHands)/.test(u),f=!h&&(!!c.morphTargetDictionary||/face|iris|brow|express|glow|rice/i.test(c.name+"_"+u)),p=GM[u]||0,x=/Hair/i.test(u),g={name:d.name,color:d.color,map:d.map,vertexColors:!!c.geometry.getAttribute("color"),side:u==="FaceSkin"?qn:Un,opacity:d.opacity,alphaTest:u==="FaceIris"?Math.max(.45,d.alphaTest):d.alphaTest,transparent:!!p||!!d.transparent,depthWrite:!(p||d.transparent),depthTest:!0};d.map&&(d.map.anisotropy=4);let m=f?new ht(g):new Wa({...g,gradientMap:e,emissive:d.emissive||0});if(p&&(c.renderOrder=p,m.forceSinglePass=!0),l&&!f&&WM(m,h?"skin":x?"hair":/Metal|Heirloom/.test(u)?"metal":"cloth"),/^Rice/.test(c.name)){let _={value:1};m.userData.riceLevel=_,m.customProgramCacheKey=()=>"rice-level",m.onBeforeCompile=y=>{y.uniforms.uRice=_;let v=`
          vec3 basin = vec3(.249,.994,.292);
          vec3 q=transformed-basin;
          float h = mix(.0105,q.y,uRice);
          float wall = .071 + min(1.50*(h-.010),.061+.383*(h-.052));
          float r = length(q.xz);
          float scale = min(mix(.76,1.,uRice),min(.149,wall)/max(.0001,r));
          q.xz *= scale*smoothstep(0.,.08,uRice);
          q.y=h;
          transformed=basin+q;
        `;y.vertexShader=`uniform float uRice;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+v)}}if(c.material=m,c.castShadow=!g.transparent,c.frustumCulled=!1,c.morphTargetDictionary&&s.push(c),c.isSkinnedMesh&&!f&&!g.transparent&&!c.morphTargetDictionary){let _=l?x?65e-5:h?9e-4:/Metal/.test(u)?.0011:.00145:.0018;r.push({body:c,width:_})}}),t.forEach(c=>c.dispose());for(let{body:c,width:d}of r){i.has(d)||i.set(d,XM(d));let u=new Ar(c.geometry,i.get(d));u.name=c.name+"Outline",/^Shackle/.test(c.name)&&a.push(u),u.position.copy(c.position),u.quaternion.copy(c.quaternion),u.scale.copy(c.scale),u.bindMode=c.bindMode,u.bind(c.skeleton,c.bindMatrix),u.frustumCulled=!1,u.renderOrder=-1,c.parent.add(u)}return{faces:s,rice:o,shackles:a,atelier:l}}var Zo=Math.PI*2,Vd=[16768128,11862003,16737695,9297919,16769962,16760196,9300698,12380900];function pg(n,e,t){if(t>=8||t===4)return null;let i=new _t;i.name="SkillLight",e.add(i),i.visible=!1;let s=new ht({transparent:!0,blending:_s,depthWrite:!1}),r=new Yn(new ai(1,1,1),s,120),o=new Yn(new li(1),s,64);for(let y of[r,o])y.frustumCulled=!1,y.renderOrder=6,y.instanceMatrix.setUsage(Nh),y.setColorAt(0,new _e(Vd[t])),y.count=0,i.add(y);let a=new ct,l=new B(0,1,0),c=new B,d=new He,u=new _e,h=new Map;function f(y,v=0,A=0,M=0){h.has(y)||h.set(y,n.getObjectByName(y));let R=h.get(y);return R?new B(v,A,M).applyMatrix4(R.matrixWorld).applyMatrix4(d):new B(0,1,0)}let p=(y,v)=>{a.updateMatrix(),y.setMatrixAt(y.count,a.matrix),y.setColorAt(y.count++,u.set(v))};function x(y,v,A=.003,M=Vd[t]){c.subVectors(v,y);let R=c.length();R<1e-4||(a.position.lerpVectors(y,v,.5),a.quaternion.setFromUnitVectors(l,c.multiplyScalar(1/R)),a.scale.set(A,R,A),p(r,M))}function g(y,v=.011,A=Vd[t]){a.position.copy(y),a.quaternion.identity(),a.scale.set(v,v*1.82,v),p(o,A)}let m=(y,v,A,M)=>new B(y.x+v,y.y+A,y.z+M);function _(y,v,A,M=0,R=28,P=.0025,w=Vd[t]){for(let b=0;b<R;b++){let T=C=>m(y,v*Math.sin(C),v*Math.cos(C)*Math.cos(M),v*Math.cos(C)*Math.sin(M)),D=A+b*Zo/R;x(T(D),T(D+Zo/R+.003),P,w),b%7===0&&g(T(D),P*2.4,w)}}return(y,v)=>{if(i.visible=y==="skill"&&v>.005&&v<.995,!i.visible)return;let A=Math.sin(Math.PI*v),M=v*Zo;if(s.opacity=Rt(A*2.25,0,.88),r.count=o.count=0,e.updateWorldMatrix(!0,!0),d.copy(e.matrixWorld).invert(),t===0){let R=f("propL",.0696,.49,0);_(R,.15+.042*A,M*.3);for(let P=0;P<24;P++){let w=P*Zo/24-M*.16,b=T=>m(R,Math.cos(w)*T,Math.sin(w)*T,.003);x(b(.153+.044*A),b((P%3?.161:.18)+.044*A),.0036,P%3?16772547:8649719)}x(R,m(R,.16*Math.cos(M),.16*Math.sin(M),.009),.004)}else if(t===1)for(let R of[-1,1]){let P=f(R>0?"handL":"handR");_(P,.086+A*.052,R*M,.89);for(let w=0;w<7;w++){let b=M*R+w*Zo/7;g(m(P,.089*Math.cos(b),.39*((v+w/7)%1),.078*Math.sin(b)),.008*A,16772523)}}else if(t===2){let R=f("propL",0,.161,0);for(let P=0;P<31;P++){let w=(P-15)*.024,T=(.009+.104*Math.pow(Math.abs(Math.sin(P*.58-M*2)*Math.sin(P*4.8+M*1.2)),1.35)*A)*(1-Math.abs(w)*1.7),D=m(R,w,.04*Math.sin(P*.3+M),-.089-.24*w*w);x(m(D,0,-T,0),m(D,0,T,0),.006,P%4?16466561:6933759)}}else if(t===3){let R=[];for(let P=0;P<4;P++){let w=f("lens"+P),b=P%2?1:-1,T=new B(b*(.74-.32*A),.04,.025+.18*Math.sin(M)+(P<2?-.31:.43)),D=[8322047,15315711,16765570,8373759][P],C=w.clone().lerp(T,Rt(A*2.4,0,1));R.push(C),x(w,C,.004,D),g(w,.022*A,D),g(C,.026*A,D);for(let N=0;N<5;N++)g(w.clone().lerp(C,(v*2+N*.2)%1),.005,D)}if(A>.46)for(let[P,w]of[[0,1],[1,3],[3,2],[2,0]])x(R[P],R[w],.006)}else if(t===5){let R=f("fan5"),P=f("propR",0,.156,0);for(let w=0;w<=10;w++){let b=f("fan"+w,0,.351,0);g(b,.009*A,w%2?16773046:16763131);let T=b.clone().lerp(P,(v+w/11)%1);T.y+=.075*Math.sin((v+w/11)%1*Math.PI),g(T,.0065*A)}}else if(t===6){let R=f("propL",0,.157,0),P=.018+.173*v;for(let w of[-1,1]){let b=m(R,w*.115,P,.038);x(b,m(b,w*.05,0,0),.006),x(b,m(b,0,.045,0),.006),g(m(b,w*.04,0,0),.012);for(let T=0;T<7;T++){let D=m(R,w*.13,-.045+T*.031,.03);x(D,m(D,w*(.027+.043*Math.abs(Math.sin(T+M))),0,0),.003)}}}else if(t===7){let R=f("propL",.124,.287,-.024),P=f("curl");for(let w=0;w<21;w++){let b=(w/21+v*.55)%1,T=P.clone().lerp(R,b),D=M+Zo*b*1.4,C=m(T,.156*Math.cos(D),.02,.133*Math.sin(D));g(C,.004+.007*Math.sin(b*Math.PI))}_(R,.092*A,M*.42,.18),_(m(R,.027*A,.008,0),.076*A,M*.25,.18)}for(let R of[r,o])R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0}}function fg(){let n=new ri(8,8,{depthTexture:new Ir(8,8,Xi)}),e=new fs,t=new vs(-1,1,1,-1,.01,5);t.position.z=2;let i={backgroundMap:{value:n.texture},backgroundDepth:{value:n.depthTexture},pixel:{value:new Pe},focusDistance:{value:3},clip:{value:new Pe(.05,100)},strength:{value:2.4}},s=new An({uniforms:i,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 p;
      uniform sampler2D backgroundMap,backgroundDepth;
      uniform vec2 pixel,clip;
      uniform float focusDistance,strength;
      void main(){
        float z=texture2D(backgroundDepth,p).x;
        float eye=clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
        float b=smoothstep(.045,.64,abs(eye-focusDistance)/max(eye,.1));
        vec2 size=pixel*(.2+b*strength);
        vec4 base=texture2D(backgroundMap,p);
        // 两层相错采样，半径随焦距变化，轻微提亮窗边高光。
        vec4 sum=base*1.8;
        float weight=1.8;
        for(int i=0;i<14;i++){
          float fi=float(i);
          float a=fi*2.399963;
          vec2 angle=vec2(cos(a),sin(a))*sqrt((.5+fi)/14.);
          vec4 v=texture2D(backgroundMap,p+size*angle);
          float w=1.+.74*smoothstep(.35,.91,max(v.r,max(v.g,v.b)));
          sum+=v*w;
          weight+=w;
        }
        vec4 col=sum/weight;
        if(col.a>0.)col.rgb/=max(.001,col.a);
        float vignette=1.-.32*smoothstep(.27,.77,distance(p,vec2(.52,.51)));
        col.rgb=col.rgb*vignette+vec3(.004,.007,.016)*b;
        gl_FragColor=col;
        #include <colorspace_fragment>
        gl_FragColor.rgb*=gl_FragColor.a;
      }`}),r=new st(new Ei(2,2),s);e.add(r);let o=new Pe;return{draw(a,l,c,d,u,h){a.getDrawingBufferSize(o);let f=Math.min(.91,1200/o.y),p=Math.max(4,Math.round(o.x*f)),x=Math.max(4,Math.round(o.y*f));(n.width!==p||n.height!==x)&&n.setSize(p,x),i.pixel.value.set(1/p,1/x),i.focusDistance.value=u,i.strength.value=h*x/900,i.clip.value.set(d.near,d.far);let g=a.autoClear,m=a.getRenderTarget();try{a.setRenderTarget(n),a.render(l,d),a.setRenderTarget(m),a.render(e,t),a.autoClear=!1,a.clearDepth(),a.render(c,d)}finally{a.setRenderTarget(m),a.autoClear=g}},dispose(){n.dispose(),r.geometry.dispose(),s.dispose()}}}var Hd=Math.PI;function mg(n){let e=document.createElement("canvas");e.width=512,e.height=640;let t=e.getContext("2d");t.translate(256,320);let i=n==="walnut",s=n==="stained",r=s?"#a1d9e4":i?"#ffa874":"#95e4db",o=t.createLinearGradient(-250,-300,150,322);for(let[p,x]of[[0,"#b47a43"],[.26,"#ffedbd"],[.45,"#b07642"],[.67,"#e3ab59"],[.81,"#fff0af"],[1,"#864426"]])o.addColorStop(p,x);let a=t.createRadialGradient(20,-34,26,0,0,406);a.addColorStop(0,i?"#824c3b":s?"#4d91a7":"#27527c"),a.addColorStop(.65,i?"#4e2427":s?"#24405f":"#112942"),a.addColorStop(1,"#090e1d"),t.fillStyle=a,t.fillRect(-256,-320,512,640);function l(p,x,g,m,_=!0){t.beginPath(),p.forEach(([y,v],A)=>A?t.lineTo(y,v):t.moveTo(y,v)),_&&t.closePath(),m&&(t.fillStyle=m,t.fill()),g&&(t.strokeStyle=x,t.lineWidth=g,t.stroke())}function c(p,x,g,m,_,y=null,v=2){l([[p-g,x],[p,x-m],[p+g,x],[p,x+m]],_,v,y)}function d(p,x,g,m,_,y){t.beginPath(),t.arc(p,x,g,0,2*Hd),y&&(t.fillStyle=y,t.fill()),t.lineWidth=_,t.strokeStyle=m,t.stroke()}function u(p,x,g,m){l([[-p+g,-x],[p-g,-x],[p,-x+g],[p,x-g],[p-g,x],[-p+g,x],[-p,x-g],[-p,-x+g]],o,m)}for(let p=-11;p<=11;p++)for(let x=-12;x<=12;x++){let g=p*44+x%2*22,m=x*36;c(g,m,22,36,"#dfae6b28",null,1),d(g,m,1.4,"#f0c18a36",1)}if(i){t.lineWidth=1;for(let p=-250;p<=250;p+=2)t.beginPath(),t.moveTo(p,-318),t.bezierCurveTo(p+16*Math.sin(p*7),-80,p-8*Math.sin(p*2),140,p,320),t.strokeStyle=p%8?"#140e131a":"#f3a58625",t.stroke()}u(246,310,16,8),u(232,296,29,2),u(211,275,49,4);for(let p of[-1,1])for(let x of[-1,1]){t.save(),t.scale(p,x),d(218,284,7,o,2,"#83452c"),l([[212,205],[165,247],[86,247],[66,270],[134,258],[166,264],[198,238]],o,2,o),l([[194,146],[185,190],[165,201],[164,235],[198,203]],o,2,o);for(let g=0;g<3;g++)c(136+g*13,232-g*8,5,8,o,o,1);c(186,231,16,18,o,r,3),t.restore()}let h=s?144:118;c(0,0,h+48,239,o,null,5),c(0,0,h+38,221,o,null,1);for(let p=0;p<4;p++)t.save(),t.rotate(p*Hd*.5),c(h+50,0,19,10,o,r,3),t.restore();for(let[p,x]of[[h,4],[h-8,1.5],[h-23,3.5],[h-30,1.5]])d(0,0,p,o,x);for(let p=0;p<64;p++)t.save(),t.rotate(p*Hd/32),l([[h-9,0],[h-(p%4?15:22),0]],o,p%4?1.6:4,null,!1),t.restore();for(let p=0;p<8;p++){t.save(),t.rotate(p*Hd/4);let x=p%2?h*.45:h*.87;l([[0,0],[18,-17],[x,0],[18,17]],o,2,p%2?"#865335":o),l([[0,0],[18,-15],[x-6,0]],null,0,"#ffedb3"),t.restore()}d(0,0,32,o,6,"#11243b"),c(0,0,15,25,o,r,2);for(let p of[-241,241]){c(0,p,10,17,o,o,1);for(let x of[-1,1])c(34*x,p,4,6,o,o,1),l([[52*x,p],[92*x,p]],o,2,null,!1)}let f=new Ti(e);return f.colorSpace=Dt,f.anisotropy=4,new Yt({map:f,metalness:.19,roughness:.44})}var Jt=Object.freeze({spawn:[0,2.2],yaw:Math.PI,resident:[1.25,-1.69],posts:[[-2.85,-2.42],[2.58,-.12]],walkRadius:4.15,postCollision:.79,postReadRadius:1.39,residentCollision:.72,walkSpeed:1.86,runSpeed:3.6,cameraRadius:6.04});var Ys={hall:[["椅子下面的票","长期订户 · 沈女士","这张座位票我续了九年。最早那次停电，神谕给的线路救了我父亲。你若要改掉优先权，能不能先告诉我，以后紧急时该把病历递给谁？"],["最后一排","接线员 · 柏秋","前排的席椅底下有话筒，最后一排只有铃。每次打铃，速记册就会把整排的声音合并成一个“赞成”。烦请换一只铃。"]],rail:[["月台的雨水","旅客 · 阿苇","昨晚从七号车下来，引路的蓝光打在积水上，反射成了两条。你们若来量亮度，请蹲下来看一眼。孩子和坐轮椅的人看到的路，跟你们不一样。"],["工衣的口袋","夜班钳工 · 贺师傅","闸机旁挂了三本新表格。我只有两只口袋，一只要装扳手。复核的时候，请给我们一张能把纸摊开的桌子。"]],market:[["玻璃摊的收据","摊主 · 梨梨","我喜欢公开价格，可小摊的秤砣也得换成新式的。希望试行多留一周，我得先卖完这一架玻璃鱼。"],["午饭券","学徒 · 阿喻","今天摊头有三碗饭，早班那人把第三张饭券放在这里。他说，若后面没人来，米饭冷了倒可惜。"]],light:[["未完的请求","代笔人 · 阿荷","“我问母亲能不能自己来一趟。”写到这里，铁门就落了下去。后半句是“如果她愿意”。这半句我们也付过钱了。"],["试灯记录","灯匠 · 青石","我调低了警报前的那一盏灯。有人说这样不够醒目，有人第一次敢抬眼。要不要让每个等候的人自己试一试？"]],archive:[["白纸的页码","装订师 · 燕先生","夹在第十页与十一页之间的白纸，本来就是一张白纸。我给它盖了空页的印。免得一百年后，有人为寻这一页在楼梯上跑一宿。"],["两个动词","译校学生 · 唐宜","我把告示上的“可以”抄成了“将会”。先生让我把两个词各念一遍，问我愿意用哪个去答应病中的朋友。"]],roof:[["面具的反面","摆渡人 · 简叔","有人摘下面具，有人没摘。我这张留着。风从水面上来，半夜值船总能挡点凉。别替我写成信仰。"],["没有齐声的歌","合唱团领唱 · 兰因","从前我举手，所有人一起吸气。今天我等了半拍，有个孩子先哼了一句。我们跟着他唱完了。这是第一次，我不知道下一句从哪边来。"]]},Jo=Object.keys(Ys),On=(n,e)=>"mail-"+n+"-"+e;var Ct=Math.PI,Ks=2*Ct,qM={hall:[1387593,1587542,14461273,7132894,4662576],rail:[1517634,1189430,12093776,10151158,2376538],light:[14538692,13155498,13078852,11140341,15655623],market:[8874333,1987415,13934946,16764292,7684655],archive:[2109770,4730919,11895108,10408927,7949878],roof:[5404044,2314348,15185766,16374963,9000005]};function jM(n,e){let t=document.createElement("canvas");t.width=t.height=1536;let i=t.getContext("2d"),s=p=>"#"+p.toString(16).padStart(6,"0");i.fillStyle=s(e[0]),i.fillRect(0,0,1536,1536);for(let p=-1;p<25;p++)for(let x=-1;x<25;x++)i.fillStyle="rgba(255,255,255,"+(.025+Math.sin(331*p+43*x)*.023)+")",i.fillRect(p*64,x*64,63,63),i.strokeStyle="#00000036",i.lineWidth=.8,i.strokeRect(p*64,x*64,64,64);i.translate(768,768);let r=i.createLinearGradient(-340,-550,394,560);r.addColorStop(0,"#ffc3840b"),r.addColorStop(.33,"#ffd99526"),r.addColorStop(.47,"#ffc05b00"),r.addColorStop(.66,"#ffe29019"),r.addColorStop(1,"#fff2cf00"),i.fillStyle=r,i.fillRect(-768,-768,1536,1536),i.strokeStyle=s(e[2]);let o=(p,x=2,g=[])=>{i.setLineDash(g),i.lineWidth=x,i.beginPath(),i.arc(0,0,p,0,Ks),i.stroke(),i.setLineDash([])};if(n==="rail")for(let p of[-423,423]){i.fillStyle="#efb944b8",i.fillRect(p-8,-670,16,1340);for(let x=-650;x<660;x+=19)i.fillRect(p+18,x,11,11)}else if(n==="market"){i.save(),i.rotate(Ct/4);for(let p of[76,86,181,194,301,313,420,441,645,662])i.lineWidth=p===313||p===194?5:2,i.strokeRect(-p,-p,2*p,2*p);for(let p=0;p<4;p++){i.rotate(Ct/2);for(let x=-5;x<=5;x++){let g=x*69;i.fillStyle=s(e[1]),i.fillRect(g-24,348,48,32),i.strokeRect(g-24,348,48,32),i.fillStyle="#fcd48e",i.fillRect(g-3,361,6,6)}i.beginPath(),i.moveTo(-43,225),i.lineTo(0,276),i.lineTo(43,225),i.closePath(),i.stroke(),i.beginPath(),i.moveTo(-27,44),i.quadraticCurveTo(-85,130,0,169),i.quadraticCurveTo(85,130,27,44),i.stroke()}i.restore(),o(26),o(33)}else if(n==="archive"){i.save();for(let p=-7;p<=7;p++)for(let x of[-9,9])i.strokeRect(114*p+x,-625,93,1250);i.fillStyle="#652237",i.fillRect(-163,-768,326,1536),i.lineWidth=6,i.strokeRect(-146,-777,292,1554),i.lineWidth=2,i.strokeRect(-136,-777,272,1554);for(let p of[-1,1])for(let x=-762;x<800;x+=26)i.fillStyle=s(e[2]),i.fillRect(p*122-4,x,8,8);for(let p=-4;p<=4;p++)i.save(),i.translate(0,p*192),i.rotate(Ct/4),i.strokeRect(-57,-57,114,114),i.fillStyle="#9a4850",i.fillRect(-45,-45,90,90),i.strokeRect(-37,-37,74,74),i.fillStyle=s(e[2]),i.fillRect(-14,-14,28,28),i.restore();i.restore()}else if(n==="light"){i.save();for(let p of[94,116,178,244,300,386,472,493,544])o(p,p===386?6:2);for(let p=0;p<8;p++)i.rotate(Ct/4),i.strokeStyle="#937243",i.beginPath(),i.moveTo(-23,64),i.lineTo(0,41),i.lineTo(23,64),i.lineTo(0,318),i.closePath(),i.fillStyle="#8ed3d084",i.fill(),i.stroke(),i.save(),i.translate(0,400),i.rotate(Ct*.25),i.strokeRect(-44,-44,88,88),i.fillStyle="#59bfb3",i.fillRect(-17,-17,34,34),i.restore();i.restore()}else if(n==="roof"){i.save(),o(428,8,[38,13]),o(398,2),o(458,2),o(555,4);for(let p=0;p<3;p++){i.rotate(Ks/3),i.fillStyle=s(e[2]);for(let x=264;x<363;x+=32)for(let g of[-1,1])i.beginPath(),i.moveTo(0,x),i.lineTo(g*98,x-35),i.lineTo(g*98,x-22),i.lineTo(0,x+13),i.closePath(),i.fill()}i.rotate(-.22),i.lineWidth=10,i.strokeStyle="#fff3dbb0";for(let p=0;p<3;p++)i.rotate(Ks/3),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(92,50,82,182,-2,224),i.bezierCurveTo(-50,113,-18,62,0,0),i.stroke();i.restore()}else{for(let p of[90,110,246,268,280,510,525,530,570,578,620,690])o(p,p===268?8:2);o(256,7,[2,7]),o(548,12,[2,14]),o(564,3,[4,2]);for(let p=0;p<16;p++)i.rotate(Ks/16),i.beginPath(),i.moveTo(0,2),i.lineTo(-22,55),i.lineTo(0,p%2===0?240:148),i.lineTo(22,55),i.closePath(),i.fillStyle=s(p%2===0?e[2]:e[1]),i.fill(),i.stroke(),i.beginPath(),i.moveTo(0,55),i.lineTo(22,55),i.lineTo(0,p%2===0?240:148),i.fillStyle="#080e2288",i.fill(),i.beginPath(),i.moveTo(0,282),i.lineTo(0,509),i.stroke(),i.beginPath(),i.moveTo(-108,541),i.lineTo(0,609),i.lineTo(108,541),i.stroke();o(34,6),o(39,2),o(194,2)}let a=(p,x,g,m,_=0)=>{i.save(),i.translate(p*84,x*84),i.rotate(-_),i.scale(g*84,m*84);let y=i.createRadialGradient(0,0,.08,0,0,1);y.addColorStop(0,"#020a1ca6"),y.addColorStop(.68,"#01051a55"),y.addColorStop(1,"#14072100"),i.fillStyle=y,i.fillRect(-1,-1,2,2),i.restore()};for(let[p,x]of[[-2.85,-2.42],[2.58,-.12]])a(p-.15,x+.12,.84,.72);let[l,c,d,u,h]={market:[8,0,6.5,3.18,2.15],light:[8,0,6.7,1.3,1.33],archive:[16,.5,7,2.8,2.3],roof:[8,.5,6.3,2.9,1.5],hall:[12,.5,6.78,2.18,1.15],rail:[12,0,8,1.3,1.3]}[n];for(let p=0;p<l;p++){let x=(p+c)*Ks/l;a(d*Math.sin(x),d*Math.cos(x),u,h,x)}let f=new Ti(t);return f.colorSpace=Dt,f.anisotropy=4,f}function Dp(n,e,t=!0){let i=qM[e],[,s,r,o,a]=i,l=16180925,c=793644,d=new Map,u=new Map,h=new Map,f=[],p=[],x=new ct,g=C=>(u.has(C)||u.set(C,{plaque:()=>new Ei(1,1),block:()=>new ai(1,1,1),column:()=>new zi(.5,.5,1,16),cone:()=>new Lr(.5,1,16),orb:()=>new Dr(.5,12,8),diamond:()=>new li(.5),ring:()=>new Kn(1,.028,5,48),arc:()=>new Kn(1,.043,6,40,Ct),disc:()=>new zi(.5,.5,1,32)}[C]()),u.get(C));function m(C){return h.has(C)||h.set(C,["brass","walnut","stained"].includes(C)?mg(C):C==="lit"?new ht:new Yt({roughness:C==="gold"?.29:.78,metalness:C==="gold"?.36:.08,flatShading:!0})),h.get(C)}function _(C,N,O,L,z,F,j,Z,le=0,pe=0,Ge=0,Xe){Xe??=N===r?"gold":N===o?"lit":"wood";let q=C+"-"+Xe;d.has(q)||d.set(q,{geo:g(C),mat:m(Xe),items:[]}),x.position.set(O,L,z),x.rotation.set(Ge,le,pe,"YXZ"),x.scale.set(F,j,Z),x.updateMatrix(),d.get(q).items.push([x.matrix.clone(),new _e(N)])}let y=(...C)=>_("block",...C),v=(C,N,O,L,z,F)=>_("column",C,N,O,L,z,F,z),A=(C,N,O,L,z)=>_("orb",C,N,O,L,z,z,z);function M(C,N,O=0){let L=Math.sin(C),z=Math.cos(C);return(F,j,Z,le,pe,Ge,Xe,q,ie=0,se=0,Se=0,Ce)=>_(F,j,(N+pe)*L+Z*z,O+le,(N+pe)*z-Z*L,Ge,Xe,q,C+ie,se,Se,Ce)}function R(C,N,O,L,z,F,j,Z,le){let pe=new st(g(C),new Yt({color:N,roughness:.5,metalness:.12,emissive:N,emissiveIntensity:.16}));return pe.position.set(O,L,z),pe.scale.set(F,j,Z),n.add(pe),p.push(pe.material),f.push(Ge=>le(pe,Ge)),pe}let P=new st(new Pr(9.15,96),new Yt({map:jM(e,i),roughness:.36,metalness:.11}));P.rotation.x=-Ct/2,n.add(P);let w=e==="rail"?12:16,b=!["roof","market","rail"].includes(e);for(let C=0;C<w;C++){let N=C*Ks/w,O=M(N,8.25),L=M(N+Ct/w,8.1),z=2*8.25*Math.sin(Ct/w);for(let[F,j,Z]of[[.12,.16,s],[.25,.03,r],[1,.1,s],[1.08,.045,r]])L("block",Z,0,F,0,z+.07,j,.14);for(let F=-3;F<=3;F++){let j=F*z/7;L("block",s,j,.6,0,.038,.82,.038),L("block",r,j,.55,0,.125,.125,.065,0,Ct/4)}for(let F of[-.25,.25])L("ring",r,F*z,.62,0,z*.24,.29,.56);O("column",s,0,.7,0,.26,1.4,.26);for(let F of[.13,.28,1.14,1.26])O("column",r,0,F,0,.36,.085,.36);if(b||C%3===0&&e!=="rail"){O("column",s,0,3.6,0,.33,6,.33),O("column",r,0,3.17,-.165,.033,4,.033);for(let F of[1.38,1.5,3.4,5.34,5.45,5.58,6.2])O("column",r,0,F,0,.45,.06,.45);O("block",r,0,3.72,-.26,.065,.09,.66),O("block",s,0,3.34,-.52,.39,.57,.39,Ct/4),O("column",o,0,3.34,-.52,.42,.4,.42),O("cone",r,0,3.76,-.52,.64,.36,.64)}else O("orb",o,0,1.47,0,.28,.35,.28),O("cone",r,0,1.76,0,.32,.27,.32);if(b&&(L("arc",s,0,3.4,0,z*.52,2.1,2),L("arc",r,0,3.38,-.07,z*.48,1.97,.9),L("block",s,0,5.87,0,z+.08,.55,.34),L("block",r,0,5.59,-.202,z+.08,.08,.04),C%2===0)){L("block",s,0,4.06,.22,1.26,3.1,.06),L("plaque",16777215,0,3.992,.174,1.21,1.575,1,Ct,0,0,"brass");for(let F of[-.55,.55])L("block",r,F,4.02,.18,.018,2.8,.02);for(let F of[2.866,4.984])L("diamond",l,0,F,.101,.19,.47,.13);L("block",r,0,2.61,.15,1.2,.05,.05)}}let T=(C,N)=>{let O=M(C,N);O("block",a,0,.56,0,2.34,1.12,.84);for(let L of[.1,1.04])O("block",r,0,L,0,2.42,.055,.89);O("block",s,0,1.14,0,2.56,.14,1);for(let L=-1;L<=1;L++){O("block",r,L*.74,.55,-.43,.63,.78,.03),O("block",s,L*.74,.55,-.46,.59,.74,.04),O("plaque",16777215,L*.74,.55,-.485,.585,.734,1,Ct,0,0,L===0?"brass":"walnut");for(let z of[-.345,.345]){O("block",r,L*.74+z,.55,-.459,.013,.87,.018);for(let F of[.14,.97])O("diamond",l,L*.74+z,F,-.466,.065,.11,.049)}}for(let L of[-1,1]){O("column",r,L,1.38,0,.042,.48,.042),O("column",16769972,L,1.68,0,.15,.232,.15,0,0,0,"lit");for(let z of[1.232,1.264,1.55,1.806])O("column",r,L,z,0,z===1.232?.21:.17,.033,z===1.232?.21:.17);for(let z of[-.064,.064])O("block",r,L+z,1.68,-.049,.014,.24,.022);O("orb",r,L,1.457,0,.079,.174,.079),O("cone",r,L,1.884,0,.25,.17,.25),O("diamond",l,L,1.975,0,.04,.085,.04)}};if(e==="hall"){for(let C=0;C<12;C++){let N=(C+.5)*Ks/12;T(N,6.78);let O=M(N,7.61);O("block",r,0,1.27,0,1.04,1.7,.2),O("block",1327472,0,1.27,-.08,.95,1.59,.18),O("plaque",16777215,0,1.544,-.178,.92,1.07,1,Ct,0,0,"stained"),O("block",r,0,2.12,0,.633,.633,.13,0,Ct*.25),O("block",s,0,2.12,-.079,.55,.55,.055,0,Ct*.25),O("diamond",o,0,2.245,-.133,.136,.372,.116);for(let L of[-.46,.46])O("column",r,L,1.625,-.137,.058,1.133,.058),O("diamond",l,L,2.206,-.137,.103,.273,.103);for(let L of[-.327,.327])O("block",r,L,2.193,-.122,.045,.51,.037,0,Math.sign(L)*.837);for(let L=0;L<4;L++)O("block",L===3?l:a,-.58,1.22+L*.052,0,.52,.05,.5,L*.16)}for(let C=0;C<4;C++)R("ring",r,0,5,0,2+C*.58,2+C*.58,.67,(N,O)=>N.rotation.set(1.4+.16*Math.sin(O*.42+C),C*.18,O*.06))}else if(e==="rail"){for(let C of[-5.65,5.65]){for(let N=-2;N<=2;N++){let O=N*2.85;v(s,C,2.48,O,.21,4.96);for(let z of[.18,.3,3.1,4.3,4.4])v(r,C,z,O,.33,.08);let L=Math.sign(C);y(r,C-.51*L,4,O,1.15,.065,.065),_("cone",r,C-.96*L,3.85,O,.48,.28,.48),A(o,C-.96*L,3.59,O,.35),_("arc",s,0,4.26,O,5.63,1.75,2.15),_("arc",r,0,4.25,O+.05,5.5,1.6,1.38)}y(s,C,4.69,0,.38,.58,14.7);for(let N of[0,.8])y(c,C+Math.sign(C)*(.66+N),.05,0,.13,.17,22)}for(let C=0;C<4;C++){let N=new _t;n.add(N);let O=(L,z,F,j,Z,le,pe)=>{let Ge=new Yt({color:L,emissive:L,emissiveIntensity:L===16768415?.9:.16}),Xe=new st(g("block"),Ge);Xe.position.set(z,F,j),Xe.scale.set(Z,le,pe),N.add(Xe),p.push(Ge)};O(1921635,0,1.52,0,2.22,2.66,6.75),O(13156517,0,2.84,0,2.3,.17,6.8);for(let L of[.74,.85,2.51])O(r,-1.13,L,0,.08,.06,6.8);for(let L of[-2.45,-1.19,0,1.19,2.45])O(16768415,-1.128,1.89,L,.04,.88,.99);f.push(L=>N.position.set(7.19,0,(L*3.8+C*6.92)%42-21))}}else if(e==="archive"){let C=[7548199,2179403,7753782,4216897,2372695,6501178];for(let N=0;N<16;N++){if(N%4===0)continue;let O=M((N+.5)*Ks/16,7.13);O("block",a,0,2.82,.22,2.77,5.65,.24);for(let L of[-1.32,1.32])O("block",s,L,2.82,0,.17,5.62,.7),O("block",r,L,2.82,-.361,.027,5.62,.04);for(let L=0;L<9;L++){let z=.13+L*.61;O("block",a,0,z,0,2.8,.065,.65),O("block",r,0,z,-.33,2.8,.025,.025);for(let F=-7;F<=7;F++){let j=.324+.17*Math.abs(Math.sin(77*N+23*F+L)),Z=F*.16;O("block",C[(L*F+90+N)%C.length],Z,z+j/2+.035,-.065,.143,j,.433),O("block",r,Z,z+j-.035,-.289,.11,.018,.023)}}}for(let N of[0,Ct]){T(N,6);let O=M(N,5.95);for(let L of[-1,1])O("column",l,L*.58,1.31,0,.17,.95,.17,0,0,Ct/2);O("block",l,0,1.24,0,1.2,.02,.87)}}else if(e==="market"){let C=[11355185,2916472,13272886,3693689],N=[15363122,11610915,15975240,7836213];for(let O=0;O<8;O++){let L=M(O*Ct/4,6.64);L("block",a,0,.52,0,3.62,1.04,1.3);for(let z=-4;z<=4;z++){let F=z%2===0?C[O%4]:l;L("block",F,z*.44,3.08,0,.442,.098,2.37,0,0,-.16),L("block",F,z*.44,2.77,-1.14,.442,.28,.09),L("orb",F,z*.44,2.62,-1.14,.445,.28,.08),L("block",r,z*.392,.53,-.665,.035,.96,.03)}for(let z of[-1.73,1.73])L("column",s,z,1.63,.27,.16,3.24,.16);for(let z=-1;z<2;z++){L("block",s,z*1.12,1.12,0,1,.19,1);for(let F=0;F<16;F++)L("orb",N[(O+z+1)%4],z*1.12-.33+F%4*.22,1.28+.073*Math.sin(F*O),-.33+Math.floor(F/4)*.22,.213,.208,.22)}}}else if(e==="light"){for(let C=0;C<8;C++){let N=M(C*Ct/4,6.75);N("column",l,0,2.56,0,.74,5,.74),N("column",o,0,2.62,-.36,.045,4.2,.045);for(let O of[.25,.38,1.26,1.47,2.03,2.22,4.5,4.7])N("column",r,0,O,0,1.02,.084,1.02);for(let O of[-1,1])for(let L=0;L<13;L++){let z=L/12;N("ring",L%3?r:s,O*(.45+.97*z),1.52-.83*Math.sin(Ct*z),-.25,.08,.123,.63,L%2?.95:0,O*(-.84+1.68*z))}N("cone",r,0,5.4,0,1.12,1.1,1.12)}for(let C=-8;C<=8;C++)y(C%4?s:r,C*.324,2.83,-7,.066,5.67,.082)}else{for(let C=0;C<8;C++){let N=M((C+.5)*Ct/4,6.55);N("block",s,0,.32,0,3.87,.64,1.3),N("block",r,0,.63,0,3.94,.05,1.34);for(let O=-9;O<=9;O++){N("orb",O%2?3234130:3571049,O*.192,.83,.28,.76,.72+.32*Math.sin(C+O),.84);for(let L=0;L<3;L++)N("orb",O%2?11115485:16375021,O*.19+L*.08,1.04+.18*Math.sin(C+O+L),-.08,.18,.19,.17)}for(let O of[-1,1])N("block",a,O*1.38,.32,-.67,.18,.62,.36);N("block",a,0,.5,-.67,3.92,.11,.64)}for(let C=0;C<3;C++)R("ring",r,0,5.8+C*.24,0,14+C*.3,14+C*.3,4,(N,O)=>N.rotation.set(Ct/2,.018*Math.cos(O+C),0))}let D=t?Jt.posts:[];D.forEach(([C,N],O)=>{v(s,C,.56,N,.39,1.12),v(r,C,.15,N,.73,.072),v(s,C,.07,N,.83,.14),v(r,C,.97,N,.56,.08),y(a,C,1.04,N,.85,.14,.59),y(r,C,1.111,N,.86,.03,.61);let L=new _t;L.name=`Mail_${e}_${O}`,n.add(L);let z=new st(g("block"),new ht({color:16772536}));z.scale.set(.51,.332,.037),L.add(z),p.push(z.material);for(let j of[-1,1]){for(let le of[-1,1]){let pe=new st(g("block"),new ht({color:12223800}));pe.scale.set(.29,.012,.006),pe.position.set(.122*le,.085,j*.02),pe.rotation.z=le*.58,L.add(pe),p.push(pe.material)}let Z=new st(g("diamond"),new ht({color:12473126}));Z.position.z=j*.023,Z.scale.set(.119,.12,.05),L.add(Z),p.push(Z.material)}let F=R("ring",r,C,1.72,N,.47,.47,.58,(j,Z)=>{j.position.y=1.63+.085*Math.cos(Z*2+O),j.rotation.y=Math.sin(O+Z)*.44});F.name=L.name+"_Ring",f.push((j,Z)=>{L.position.copy(F.position),L.rotation.y=F.rotation.y;let le=Z.includes(On(e,O));L.visible=F.visible=!le}),R("diamond",o,C,1.41,N,.12,.31,.12,(j,Z)=>{j.rotation.y=Z,j.position.y=1.32+.065*Math.sin(Z*2.1)})});for(let{items:C,geo:N,mat:O}of d.values()){let L=new Yn(N,O,C.length);C.forEach(([z,F],j)=>{L.setMatrixAt(j,z),L.setColorAt(j,F)}),n.add(L)}return{letters:D,tick:(C,N)=>f.forEach(O=>O(C,N)),dispose(){u.forEach(C=>C.dispose()),h.forEach(C=>{C.map?.dispose(),C.dispose()}),p.forEach(C=>C.dispose()),n.traverse(C=>{C.isInstancedMesh&&C.dispose()}),P.geometry.dispose(),P.material.map.dispose(),P.material.dispose()}}}function gg(n,e){let t=new _t;n.add(t);let i=Dp(t,e);return{place:e,destroy(){n.remove(t),i.dispose()},frame(s,r,o,a,l,c){let d=l.walk;i.tick(r,l.seen);let u=Math.sin(d.yaw),h=Math.cos(d.yaw),f=d.vx*h+d.vz*u,p=d.vz*h-d.vx*u;if(d.aim>=0){let[w,b]=i.letters[d.aim];f=w-d.x,p=b-d.z;let T=Math.hypot(f,p);if(T<1.07)f=p=0,d.aim=-1;else{let D=[i.letters[1-d.aim]];c&&D.push(Jt.resident);for(let[C,N]of D){let O=C-d.x,L=N-d.z,z=(O*f+L*p)/T,F=(O*p-L*f)/T;if(z>0&&z<Math.min(2.6,T)&&Math.abs(F)<1.02){let j=Math.sign(F||1)*Math.atan2(1.1-Math.abs(F),Math.max(.12,z-.55)),Z=f*Math.cos(j)-p*Math.sin(j);p=f*Math.sin(j)+p*Math.cos(j),f=Z}}}}let x=Math.hypot(f,p),g=x>.04&&d.read<0,m=d.fast||d.dash?Jt.runSpeed:Jt.walkSpeed;if(g){d.x+=f*m*s/x,d.z+=p*m*s/x;let w=Math.max(1,Math.hypot(d.x,d.z)/Jt.walkRadius);d.x/=w,d.z/=w;let b=Math.atan2(f,p)-d.turn;d.turn+=Math.atan2(Math.sin(b),Math.cos(b))*Math.min(1,s*13)}if(d.near=-1,i.letters.forEach(([w,b],T)=>{let D=Math.hypot(w-d.x,b-d.z);D<Jt.postReadRadius&&(d.near=T),D<Jt.postCollision&&(d.x=w+(d.x-w)*Jt.postCollision/(D||1),d.z=b+(d.z-b)*Jt.postCollision/(D||1))}),c){let[w,b]=Jt.resident,T=Math.hypot(d.x-w,d.z-b);T<Jt.residentCollision&&(d.x=w+(d.x-w)*Jt.residentCollision/(T||1),d.z=b+(d.z-b)*Jt.residentCollision/(T||1)),c.base.position.set(w,0,b),c.base.rotation.y=Math.atan2(d.x-w,d.z-b)}o&&(o.base.position.set(d.x,0,d.z),o.base.rotation.y=d.turn,o.action(g?m>2?"run":"walk":d.read>=0?"agree":"idle",d.read>=0?"smile":"",!0));let _=a.aspect<.8?4.7:4.17,y=d.x+u*_,v=d.z+h*_,A=Math.max(1,Math.hypot(y,v)/Jt.cameraRadius);y/=A,v/=A;let M=Math.hypot(y-d.x,v-d.z),R=Math.max(0,3.42-M),P=47+R*(a.aspect<.8?12:9.5);Math.abs(a.fov-P)>.02&&(a.fov=P,a.updateProjectionMatrix()),a.position.set(y,1.79+R*.275,v),a.lookAt(d.x,1.18-R*.064,d.z)}}}var xg={entrance:[2.48,.88,0,.05,.16],full:[2.31,.941,0,.06,.08],waist:[1.456,1.236,0,.05,.085],face:[.73,1.429,0,.06,.033],hands:[1.5,1.223,.07,.11,.123],basin:[.668,1.032,.105,.24,.315],stage:[2.085,1.056,0,.04,.166],fan:[1.694,1.207,0,.08,.085]},YM=[20/24,35/24];function Je(n,e,t,i,s,r,o,a={}){return{seconds:n,action:e,face:t,subtitle:i,framing:s,from:r,to:o,...a}}function Zs(n,e,t){let i=0,s=t.map(r=>{let o=i;return i+=r.seconds,{...r,start:o,end:i}});return{title:n,scene:e,shots:s,duration:i}}var Qo=[Zs("停摆的第四格","hall",[Je(3.6,"idle","","第四格已经转红，议会厅却还亮着。","entrance",-.73,-.21),Je(3.8,"speak","sad","昨夜的耗用算在我名下。诊所那笔，先别动。","face",.23,.05),Je(2.35,"skill","","轮到我们自己熄一盏灯了。","stage",-.47,.18,{sound:"bell"}),Je(3.1,"doubt","","等等，走廊的灯和站台共用一条线。","waist",.38,.25),Je(4.2,"speak","smile","那就把桌子挪到窗边。今天的账，在太阳底下算。","waist",-.1,-.4)]),Zs("门轴上的粉笔","light",[Je(3.65,"idle","","门外的孩子用粉笔，在地上画了一扇更小的门。","entrance",.61,.17),Je(3.6,"speak","sad","她问我，遇到不敢开的大门，能不能改走这扇。","face",-.24,-.1),Je(2.4,"skill","","我试着推了一下。","waist",.42,-.1,{sound:"bell"}),Je(3.2,"agree","smile","她在另一头，替我配了一声吱呀。","face",.03,.3),Je(4.3,"speak","","明天我来值班。把这块地留着，好吗？","full",-.3,-.76)]),Zs("把噪音留在带子里","rail",[Je(3.3,"idle","","试音第三次，广播里又多出一阵沙沙声。","full",-.56,-.18),Je(3.75,"object","angry","别剪！往前倒两格。听见没？","face",.3,-.06),Je(2.42,"skill","smile","一，二，起！","stage",.63,-.4,{sound:"card"}),Je(3.45,"speak","smile","那是工人拿着扳手，给我敲的拍子。","waist",-.2,.13),Je(3.9,"victory","smile","下一站，给东环夜班的各位来一首。","entrance",.15,.61)]),Zs("第五处反光","roof",[Je(3.6,"idle","","低空平台的栏杆上，忽然多了一处反光。","entrance",-.5,-.21),Je(3.35,"doubt","surprise","四束光都在这里。多出来的那一束呢？","face",.28,.04),Je(2.36,"skill","","把远近两张图叠起来。","full",-.47,.26,{sound:"bell"}),Je(3.75,"speak","smile","找到了。楼下那户人家，刚换了新窗。","waist",.14,-.21),Je(3.8,"agree","","记在图边，留块地方给下一个看见它的人。","stage",-.17,-.42)]),Zs("等到第二声","hall",[Je(3.6,"idle","","议会厅散了会。门还开着，夜班的人刚到。","entrance",-.77,-.18,{rice:[0,1]}),Je(3.9,"speak","smile","靠窗的先坐。你那一勺，我还热着呢。","face",.28,-.04,{rice:[1,1]}),Je(3.2,"agree","smile","领到饭的往里面坐坐，给后来的人挪个位置。","hands",-.38,.06,{rice:[1,0]}),Je(56/24,"skill","","第一声，开饭。第二声，等人。","basin",-.14,.13,{rice:[0,0],strikes:YM}),Je(4.6,"speak","smile","听见第二声就慢慢走。无论多晚，都有你一个座。","waist",-.12,-.48,{rice:[0,0]})]),Zs("借来的半张桌","market",[Je(3.5,"idle","","市集里只有一张空桌，桌边站了三个摊主。","entrance",.65,.23),Je(3.8,"speak","smile","半张摆货，半张修秤。你要借的又是哪半张？","face",.18,-.15),Je(2.38,"skill","","把一日分成三段。","fan",-.5,.35,{sound:"card"}),Je(3.65,"doubt","sad","唔，收摊后还得有人来抹桌子。","waist",-.22,.17),Je(4.4,"speak","smile","这一段写我。怎么，郡主就不能拿抹布了？","full",.24,.54)]),Zs("少印了一个字","archive",[Je(3.2,"idle","","档案馆关门前，有人送回了两张回执。","entrance",-.64,-.23),Je(3.9,"speak","","这张写着已经受理。另一张写着可以受理。","face",-.24,.06),Je(2.37,"skill","","再印一份。两栏并排。","hands",.07,.51,{sound:"card"}),Je(3.15,"object","angry","不，一枚章补不了那个字。","waist",-.32,-.05),Je(4.25,"speak","smile","请原来的经手人也签下名字。这趟路我陪你走。","full",.05,.52)]),Zs("给下一页留一盏灯","archive",[Je(3.65,"idle","","三十年前的来信，被夹在了明年的日历里。","entrance",.57,.16),Je(3.4,"doubt","sad","我能找到寄信的日期，却找不到回信。","face",.26,0),Je(2.35,"skill","","再往前翻一页。","stage",-.38,.3,{sound:"card"}),Je(3.9,"speak","","这里有人用铅笔写下了收信人的新住址。","hands",.41,.12),Je(4.2,"agree","smile","今晚就写到这里。下一页，等她自己来填。","waist",-.12,-.51)])];function Xr(n,e){let t=n.shots.findIndex(l=>l.end>e),i=t<0?n.shots.length-1:t,s=n.shots[i],r=Math.min(s.seconds,Math.max(0,e-s.start)),o=r/s.seconds,a=o*o*(3-2*o);return{shot:s,index:i,elapsed:r,progress:o,angle:s.from+(s.to-s.from)*a}}function Np(n,e){return{id:n,time:0,playing:e,yaw:0,pitch:0,zoom:1,clean:!1,repeat:!1,revision:0}}function vg(n,e){let t=new _t,i=new fs,s,r=3,o=2.4;for(let p of n.children)if(p.isLight){let x=p.clone();x.castShadow=!1,i.add(x)}i.add(t);let a=new _t;n.add(a);let l=Dp(t,e,!1),c=new Set;t.traverse(p=>{!p.isMesh||c.has(p.material)||(c.add(p.material),p.material.color.multiplyScalar(p.material.isMeshBasicMaterial?.74:.61))});let d=new Kn(1,.009,5,80),u=[0,1].map(()=>{let p=new ht({color:16773045,transparent:!0,depthWrite:!1}),x=new st(d,p);return x.rotation.x=Math.PI/2,a.add(x),x}),h=new B,f=new B;return{place:e,frame(p,x,g,m,_,y){if(!x||m.id!==x.id)return;let v=Qo[m.id],A=m.time,M=!1;m.playing&&(m.time+=p,m.time>=v.duration&&(m.repeat?m.time%=v.duration:(m.playing=!1,m.time=v.duration,M=!0)));let{shot:R,index:P,elapsed:w,angle:b,progress:T}=Xr(v,m.time),[D,C,N,O,L]=xg[R.framing],z=g.aspect<.84,F=g.aspect>2,j=Rt((T-.18)/.52,0,1),Z=R.rice?dl.lerp(R.rice[0],R.rice[1],j*j*(3-2*j)):1;l.tick(m.time,[]),x.base.position.set(0,0,0),x.base.rotation.y=0,x.sample(R,w,m.time,Z);let le=m.time>=A;R.sound&&le&&A<R.start&&m.time>=R.start&&_(R.sound);for(let[I,xe]of u.entries()){let ee=R.strikes?.[I],Ie=w-ee;if(xe.visible=Ie>=0&&Ie<.52,!xe.visible)continue;le&&A<R.start+ee&&_("bowl");let ue=x.bowlCenter();xe.position.copy(ue),xe.position.y+=Ie*.048,xe.scale.setScalar(.157+Math.sin(Ie*2.7)*.22),xe.material.opacity=.68*(1-Ie/.52)}let pe=R.framing==="face",Ge=R.framing==="basin",q=Math.max(D*(z?1.17:F?1.18:1),(pe?.54:Ge?.9:1.29)/g.aspect)*(1-T*.046)/m.zoom,ie=Math.min(4.78,q/(2*Math.tan(15*Math.PI/180)));r=ie,o=(pe?7.4:Ge?6.8:R.framing==="waist"?4.45:2.8)*m.zoom;let se=b+m.yaw,Se=Rt(L+m.pitch,-.19,.71);f.set(N,(Ge&&z?1.185:C)+(pe&&!x.atelier?.032:0),O),h.set(Math.sin(se)*Math.cos(Se),Math.sin(Se),Math.cos(se)*Math.cos(Se)),g.position.copy(f).addScaledVector(h,ie),g.fov=2*Math.atan(.5*q/ie)*180/Math.PI,g.lookAt(f);let Ce=m.clean||z?.5:F?.605:.54,ze=m.clean?.5:z?.442:F?.476:.461,vt=Math.max(1,y.clientWidth),Ke=Math.max(1,y.clientHeight);g.setViewOffset(vt,Ke,(.5-Ce)*vt,(.5-ze)*Ke,vt,Ke),y.dataset.action=R.action,y.dataset.face=R.face,y.dataset.cut=String(P),m.draw?.(P,M)},render(p,x,g){g?(t.parent!==i&&i.add(t),s??=fg(),s.draw(p,i,n,x,r,o)):(t.parent!==n&&n.add(t),p.render(n,x))},destroy(){t.removeFromParent(),n.remove(a),s?.dispose(),l.dispose(),u.forEach(p=>p.material.dispose()),d.dispose()}}}var xn=Math.PI,pl=2*xn;function yg(){let n=new _t,e=new _t;n.add(e);let t=15315299,i=1455188,s=3897488,r=10944511,o=16114881,a=16771986,l={brick:new ai(1,1,1),pier:new zi(.5,.5,1,8),cap:new Lr(.5,1,8),skirt:new zi(.5,.35,1,16),lancet:new li(.5),ring:new Kn(1,.024,6,96),bead:new Dr(.5,8,6)},c=new Yt({roughness:.53,metalness:.25,flatShading:!0}),d=new Yt({roughness:.25,metalness:.48,emissive:7950379}),u=new ht,h=new Map,f=new ct;function p(b,T,D,C,N,O,L,z,F=0,j=0,Z=0){let le=T===r||T===a?u:T===t?d:c,pe=b+le.id;h.has(pe)||h.set(pe,{geometry:l[b],material:le,shapes:[]}),f.position.set(D,C,N),f.rotation.set(F,j,Z,"YXZ"),f.scale.set(O,L,z),f.updateMatrix(),h.get(pe).shapes.push([f.matrix.clone(),new _e(T)])}function x(b,T,D,C,N){p(b,T,0,D,0,C*2,N,C*2)}function g(b,T,D=1,C=t){p("ring",C,0,b,0,T,T,D,xn/2)}x("skirt",i,-.24,1.53,.49),x("skirt",s,-.58,.94,.26),x("pier",o,.01,1.52,.12),x("pier",t,.112,1.48,.034),x("pier",s,.14,1.2,.021),p("cap",i,0,-.98,0,1.19,.72,1.19,xn);for(let b=0;b<8;b++){let T=b*xn/4;p("brick",t,Math.sin(T)*.27,-.974,Math.cos(T)*.27,.025,.945,.018,.7,T),p("lancet",r,Math.sin(T)*.596,-.829,Math.cos(T)*.596,.074,.45,.084,0,T)}g(-.823,.472,.75),g(-.91,.391,.74,r);for(let[b,T]of[[.05,1.54],[-.05,1.54],[-.37,1.2],[-.54,.93],[-.7,.68]])g(b,T);for(let b=0;b<32;b++){let T=pl*b/32,D=Math.sin(T),C=Math.cos(T);p("brick",b%2?i:s,1.33*D,-.18,1.33*C,.14,.32,.09,.59,T),p("lancet",b%3?r:a,1.41*D,-.175,1.41*C,.058,.29,.058,.6,T),p("brick",t,1.48*D,.16,1.48*C,.05,.27,.05,0,T),p("cap",o,1.48*D,.35,1.48*C,.075,.22,.075),b%4===0&&(p("lancet",t,1.12*D,-.54,1.12*C,.125,.53,.125),p("lancet",r,1.12*D,-.75,1.12*C,.064,.38,.064))}function m(b,T,D,C){let N=C*.67,O=C*.33;p("pier",o,b,N*.5,T,2*D,N,2*D);for(let[L,z,F]of[[.07,1.16,i],[.19,1.26,t],[.55,1.07,t],[.87,1.15,s],[.94,1.19,t],[.99,1.17,o]])p("pier",F,b,L*N,T,z*2*D,.04*C,z*2*D);p("cap",i,b,N+O*.5,T,2.42*D,O,2.42*D),p("cap",t,b,C*.986,T,.43*D,.21*C,.43*D),p("bead",a,b,C*1.084,T,.109*D,.109*D,.109*D),p("pier",t,b,C*.763,T,1.934*D,.016*C,1.934*D);for(let L=0;L<8;L++){let z=L*xn/4;p("brick",t,b+Math.sin(z)*D*.638,C*.835,T+Math.cos(z)*D*.638,.013,Math.hypot(O,D*1.17),.013,-Math.atan2(D*1.17,O),z)}for(let L=0;L<8;L++){let z=(L+.5)*pl/8,F=Math.sin(z),j=Math.cos(z);p("brick",s,b+F*D*.925,N*.53,T+j*D*.925,.48*D,N*.59,.03,0,z),p("brick",L%2?a:r,b+F*D*.942,N*.55,T+j*D*.942,.19*D,N*.48,.035,0,z);let Z=z+xn/8;p("brick",o,b+Math.sin(Z)*D,N*.51,T+Math.cos(Z)*D,.1*D,N*1.03,.095*D,0,Z)}}m(0,0,.33,2.09);for(let b=0;b<8;b++){let T=pl*b/8,D=Math.sin(T),C=Math.cos(T),N=b%2?1.12:1.45;m(D*.71,C*.71,.162,N),m(Math.sin(T+xn/8)*1.133,Math.cos(T+xn/8)*1.133,.127,.62+.28*Math.abs(D)),p("brick",o,D*.435,.496,C*.435,.272,.905,.72,0,T),p("brick",i,D*.442,1.024,C*.442,.29,.18,.712,0,T),p("brick",o,D*1.08,.24,C*1.08,.264,.344,.79,0,T),p("brick",s,D*1.08,.43,C*1.08,.283,.082,.8,0,T),p("brick",t,D*.461,1.03,C*.461,.051,.657,.042,-.73,T),p("brick",i,D*1.456,.297,C*1.456,.206,.355,.046,0,T),p("lancet",r,D*1.489,.31,C*1.489,.115,.29,.017,0,T),p("brick",o,D*1.345,.443,C*1.345,.39,.39,.32,0,T,xn*.25);for(let O of[-1,1])p("brick",t,D*1.32+C*.146*O,.5,C*1.32-D*.146*O,.04,.406,.04,0,T,-O*.758);p("ring",t,D*1.514,.483,C*1.514,.102,.102,.5,0,T);for(let O=0;O<6;O++){let L=pl*O/6,z=Math.cos(L)*.04;p("lancet",a,D*1.524+C*z,.483+Math.sin(L)*.04,C*1.524-D*z,.045,.089,.01,0,T,L+xn/2)}}for(let b=0;b<4;b++){let T=(b+.5)*xn/2;for(let D=0;D<7;D++){let C=.67+D*.103;p("ring",t,Math.sin(T)*C,-.52-.52*Math.sin(1.6*D/7),Math.cos(T)*C,.073,.094,1.35,0,T+xn*.52*(D%2),.76)}}p("lancet",r,0,-1.29,0,.203,.658,.203),p("ring",t,0,-1.33,0,.234,.234,.48,xn/2),p("ring",a,0,-1.33,0,.198,.198,.34,xn/2),g(-.97,.259,.48,r),g(1.72,.501,.5),g(1.79,.54,.35,r);for(let{geometry:b,material:T,shapes:D}of h.values()){let C=new Yn(b,T,D.length);D.forEach(([N,O],L)=>{C.setMatrixAt(L,N),C.setColorAt(L,O)}),e.add(C)}let _=new Kn(1,.011,6,112),y=new ht({color:16770985}),v=Array.from({length:4},(b,T)=>{let D=new _t,C=1.6+T*.219,N=new ht({color:T%2?7726070:16771507}),O=new st(_,N),L=new st(_,y);O.scale.set(C,C,1),L.scale.set(C-.054,C-.054,.55);let z=new Yn(l.lancet,N,16);for(let F=0;F<16;F++){let j=pl*F/16;f.position.set(C*Math.cos(j),C*Math.sin(j),0),f.rotation.set(0,0,j),f.scale.set(.054,.17,.062),f.updateMatrix(),z.setMatrixAt(F,f.matrix)}return D.add(O,L,z),e.add(D),{assembly:D,material:N}}),A=document.createElement("canvas");A.width=A.height=256;let M=A.getContext("2d"),R=M.createRadialGradient(128,128,0,128,128,128);R.addColorStop(0,"#faffff90"),R.addColorStop(.45,"#4dc3d758"),R.addColorStop(1,"#309caf00"),M.fillStyle=R,M.fillRect(0,0,256,256);let P=new Ba(new Lo({map:new Ti(A),transparent:!0,depthWrite:!1,blending:_s}));P.position.set(0,0,-1),P.scale.set(5.8,5,1),n.add(P);function w(b,T,D,C){let N=D==="turbulence",O=D==="landing",L=O||D==="descent",z=C?Math.min(1,T*.29):1;e.position.y=-.326+(L?.45*(.5+.5*Math.cos(xn*z)):.053*Math.sin(b*.88)),e.rotation.set(.122+.046*Math.sin(b*.52),b*.105+.18,(N?.13:.04)*Math.sin(b*(N?3.68:.46)));for(let F=0;F<v.length;F++){let{assembly:j,material:Z}=v[F],le=O&&z>(F+.15)/4;j.position.y=-.36+F*.12,j.rotation.set(xn*.5+.058*F+.086*Math.sin(b*.84+F),.12*Math.sin(b*.64+F),.76*F+(F%2?-1:1)*(le?0:b*.33)),Z.color.set(le?10667470:N&&F%2===0?16734014:F%2?7726070:16771507)}}return{root:n,animate:w}}function bg(){let n=0,e=null,t=0;return function(s,r,o=!1){let a=1e3/r,l=e===null||o||r!==t||s<e||s-n>=a;if(!l&&s+.22<n)return-1;let c=e===null?0:Math.min(.085,Math.max(0,(s-e)*.001));return n=(l?s:n)+a,e=s,t=r,c}}var Up=Math.PI,qr=n=>Number.isInteger(n)&&n>=0&&n<16,_g=(n,e)=>qr(n)?n<8?(e?"dolls/":"cast/")+n+".glb":"choir/"+(n-8)+".glb":-1;function KM(){let n=new _t,e=new _t,t=new Yt({color:16767385,metalness:.36,roughness:.38,emissive:7226142}),i=new Ga({color:5828326,specular:16449519,shininess:42,flatShading:!0,emissive:611164}),s=new ht({color:16772517}),r=(a,l,c,d=0,u=0,h=0)=>{let f=new st(l,c);return a.add(f),f.position.set(d,u,h),f};n.add(e);for(let a=0;a<3;a++){let l=r(e,new Kn(.94+a*.12,a===1?.037:.026,8,66),t);l.rotation.set(a*1.05,.4+a*.5,a*.65);for(let c=0;c<4;c++){let d=c*Up/2;r(l,new li(.067),s,Math.sin(d)*(.94+a*.12),Math.cos(d)*(.94+a*.12))}}let o=r(n,new li(.69),i);return o.scale.set(.63,1.2,.63),n.userData.animate=a=>{e.rotation.set(.02+Math.sin(a*.43)*.45,a*.38,a*.17),o.rotation.y=a*.81,o.position.y=Math.sin(a*1.7)*.055},n}function ZM(){let e=[],t=[],i=[];for(let a=0;a<440;a++)e.push(Math.random(),Math.random(),Math.random()),t.push(1+Math.random()*3),i.push(Math.random()*30);let s=new Vt;for(let[a,l,c]of[["position",e,3],["radius",t,1],["phase",i,1]])s.setAttribute(a,new ut(l,c));let r=new An({uniforms:{t:{value:0},weather:{value:0},dpi:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,blending:_s,vertexShader:`attribute float radius;attribute float phase;
   uniform float t;uniform float weather;uniform float dpi;varying vec2 v;
   void main(){
    vec3 p=position;float rain=step(.5,weather);
    float a=(.25+.72*p.z);
    p.y=fract(p.y+t*a*mix(.048,-1.15,rain));
    p.x=fract(p.x+mix(.025*sin(phase+1.2*t*a)+a*t*.016,.04*p.y,rain));
    v=vec2((.62+.38*sin(phase+t*2.))*a*smoothstep(0.,.1,p.y)*smoothstep(0.,.1,1.-p.y),rain);
    gl_Position=vec4(2.*p.xy-1.,.7,1.);
    gl_PointSize=dpi*mix(radius*a*2.35,6.+a*22.,rain);
   }`,fragmentShader:`varying vec2 v;
    void main(){vec2 p=gl_PointCoord-.5;
    vec2 r=vec2(p.x+.18*p.y,p.y);
    float alpha=mix(smoothstep(.5,0.,length(p)),.48*smoothstep(.045,.0,abs(r.x))*(.7-r.y),v.y);
    vec3 col=mix(vec3(1.,.8,.44),vec3(.54,.76,.96),v.y);
    gl_FragColor=vec4(col,v.x*alpha);
   }`}),o=new kr(s,r);return o.frustumCulled=!1,o.renderOrder=10,o}function JM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,63);t.addColorStop(0,"#040919b2"),t.addColorStop(.55,"#05132f52"),t.addColorStop(1,"#05132700"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new st(new Ei(1.25,.84),new ht({map:new Ti(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Up/2,i.position.y=.008,i}function QM(n){let e=new Set,t=new Set,i=new Set,s=new Set;n?.traverse(r=>{if(r.geometry&&t.add(r.geometry),r.material)for(let o of[r.material].flat())e.add(o);r.skeleton&&s.add(r.skeleton),r.isInstancedMesh&&r.dispose()}),t.forEach(r=>r.dispose()),e.forEach(r=>{r.map&&i.add(r.map),r.dispose()}),i.forEach(r=>{r.dispose(),r.image?.close?.()}),s.forEach(r=>r.dispose())}function e2(n,e,t,i){let s=n.scene,{faces:r,rice:o,shackles:a,atelier:l}=hg(s,t),c=new el(s),d=new Map(n.animations.map(M=>[M.name.toLowerCase(),c.clipAction(M)])),u=new _t;u.add(s,JM());let h=pg(s,u,e),f,p="",x="",g=!1,m=!1,_=e===4?s.getObjectByName("propL"):null,y=new B;function v(M,R,P=!1){if(m){c.stopAllAction(),f=null,m=!1;for(let b of o)b.material.userData.riceLevel.value=1}x=R||"";let w=d.get(M)||d.get("idle")||d.values().next().value;!w||f===w&&g===P||(g=P,p=M,f?.fadeOut(.17),w.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),f&&w.fadeIn(.17),w.clampWhenFinished=!0,w.setLoop(P||["walk","run","idle","speak"].includes(M)?al:Id,1/0),w.play(),f=w)}c.addEventListener("finished",()=>{g||v("idle",x)});function A(M,R,P){let w=f?.time||0;if(c.update(M),h?.(p,(f?.time||0)/(f?.getClip().duration||1)),e===4&&p==="skill"&&P)for(let N of[20/24,35/24])w<N&&f.time>=N&&i("bowl");let b=P?Math.max(0,1-Math.abs((R+e*.67)%4.35-2.8)/.115):0,T=p==="speak"&&P,D=x==="smile",C=l?(.041+.512*Math.abs(Math.sin(11.9*R+.55*Math.sin(R*4.2))))*(D?.69:x==="sad"?.74:.9)*Rt(1.5+1.9*Math.sin(R*3.36+.44),0,1):.16+.78*Math.abs(Math.sin(R*12));for(let N of r)for(let[O,L]of Object.entries(N.morphTargetDictionary)){let z=O.toLowerCase(),F=z==="blink"?Math.max(x==="blink"?1:0,b):(z==="mouth"&&T?C:x.toLowerCase()===z?l&&T?D?.5:.68:l&&m&&D?.65:1:0)*(1-b);N.morphTargetInfluences[L]=F}}return v("idle"),{base:u,action:v,animate:A,id:e,atelier:l,sample(M,R,P,w){let b=d.get(M.action);if(!b)return;(!m||f!==b)&&(c.stopAllAction(),f=b,p=M.action,g=m=!0,f.reset().setEffectiveWeight(1).setLoop(al,1/0).play()),x=M.face;let T=b.getClip().duration;b.time=["idle","speak","walk"].includes(M.action)?R%T:Math.min(T-1e-4,R),A(0,P,!0);for(let D of o)D.visible=w>.006,D.material.userData.riceLevel.value=w},bowlCenter(){return _?_.localToWorld(y.set(0,.088,0)):y.set(.249,1.09,.29)},props(M){o.forEach(R=>R.visible=!M.served),a.forEach(R=>R.visible=!M.unlocked)},dispose(){c.stopAllAction(),c.uncacheRoot(s),QM(u)}}}function wg(n,e,t){let i=document.querySelector("#scene"),s=document.querySelector("#matte"),r=document.querySelector("#world"),o=bg(),a,l,c,d,u,h=-1,f=-1,p={},x,g,m=0,_=!0,y=!1,v=null,A,M=0,R={x:0,y:0,r:1},P=!0,w=!1,b=new Wt(31,1,.05,100),T=new fs,D=KM(),C=ZM(),N=new Xs(16774632,1.38);N.position.set(4,7,5);let O=new Ya(16776191,14867710,2.18),L=new Xs(16772047,.6);L.position.set(-1,3,-4);let z=new st(new Pr(7,80),new Ha({opacity:.26,color:1379627,depthWrite:!1}));z.receiveShadow=!0,z.rotation.x=-Math.PI/2,z.position.y=.004,z.visible=!1,N.shadow.mapSize.set(1024,1024),Object.assign(N.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.25,far:20}),N.shadow.camera.updateProjectionMatrix(),N.shadow.bias=-4e-4,N.shadow.normalBias=.009,T.add(N,O,L,D,C,z);let F=new zd,j=ug(),Z=new Map,le=new Map;function pe(I){i.dataset.model=String(I),qr(I)||delete i.dataset.edition,r.classList.toggle("no-actor",I==="error"||I==="flat")}function Ge(){if(x=innerWidth,g=innerHeight,!a)return;let I=n().quality==="low",xe=I?94e4:27e5,ee=Math.min(I?devicePixelRatio:Math.max(devicePixelRatio,1.28),I?1.1:1.8,Math.sqrt(xe/(x*g)));Math.abs(a.getPixelRatio()-ee)>.01&&a.setPixelRatio(ee),(i.width!==Math.floor(x*ee)||i.height!==Math.floor(g*ee))&&a.setSize(x,g,!1),C.material.uniforms.dpi.value=ee,C.geometry.setDrawRange(0,I?118:p.scene==="rail"?440:215);let Ie=document.querySelector(".crest");if(Ie){let ue=Ie.getBoundingClientRect();document.querySelector(".front").style.setProperty("--orb-y",ue.y+ue.height*.53+"px"),R={x:(ue.x+ue.width*.5)/x,y:(ue.y+ue.height*.53)/g,r:ue.width*.064/g}}Xe(),_=!0}function Xe(){let{x:I=.5,y:xe=.54,scale:ee=1,angle:Ie=0,scene:ue}=p;if(!x||!g)return;if(b.clearViewOffset(),b.aspect=x/g,p.explore){b.fov=47,b.updateProjectionMatrix();return}let rt=2.55/ee;if(b.fov=24,b.position.set(0,.965,rt/(2*Math.tan(Up/15))),b.rotation.set(0,0,0),ue==="overture")D.position.set((R.x-.5)*rt*x/g,.965+(.5-R.y)*rt,0),D.scale.setScalar(R.r*rt),b.updateProjectionMatrix();else if(b.setViewOffset(x,g,x*(.5-I),g*(.5-xe),x,g),d&&(d.base.position.set(0,0,0),d.base.scale.setScalar(1),d.base.rotation.y=Ie),u&&qr(p.listener)&&(u.base.position.set(-p.side*.288*rt*x/g,.084,-.22),u.base.scale.setScalar(.91),u.base.rotation.y=p.side*.37,u.props(p)),A&&p.skyline){let ve=x<760&&g>=560,je=Math.min((ve?.328:.46)/3.87,(g<560?.287:ve?.88:.67)*x/g/4.85)*rt;A.root.position.set((p.skyPosition-.5)*rt*x/g,.965+(.5-p.skyY)*rt,0),A.root.scale.setScalar(je)}}function q(){if(a)return!0;if(y||n().quality==="off")return!1;try{let I=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!I)throw Error("当前设备缺少 WebGL 2");return a=new Fd({canvas:i,context:I,alpha:!0,antialias:!0}),a.setClearColor(0,0),a.shadowMap.type=$c,Ge(),!0}catch{return y=!0,e("三维加速不可用，已切换为插画模式。"),!1}}function ie(){let{hero:I,x:xe=.5,y:ee=.54,scale:Ie=1}=p;v||(v=document.createElement("div"),r.insertBefore(v,document.querySelector("#shade"))),v.hidden=!qr(I)||I>=8&&i.dataset.model==="loading"||!!d&&i.style.display!=="none",v.hidden||(v.className="portrait flat-actor face-"+I,v.style.backgroundImage=I>=8?'url("'+rs("art/resident-"+(I-8)+".webp")+'")':"",v.style.backgroundSize=I>=8?"cover":"",Object.assign(v.style,{left:xe*100+"%",top:ee*100+"%",width:"min(58vw,"+36*Ie+"vh)"}))}function se(){for(let[I,xe]of Z){if(Z.size<=(n().quality==="low"?2:4))break;xe===d||xe===u||I===f||I===h||(xe.dispose(),Z.delete(I))}}function Se(I,xe){if(Z.has(I)){let ee=Z.get(I);return Z.delete(I),Z.set(I,ee),Promise.resolve(ee)}if(!le.has(I)){let ee=F.loadAsync(rs(I)).then(Ie=>{let ue=e2(Ie,xe,j,t);return ue.path=I,Z.set(I,ue),se(),ue}).finally(()=>le.delete(I));le.set(I,ee)}return le.get(I)}async function Ce(I){let xe=_g(I,n().dolls);if(xe!==h&&(h=xe,u&&(T.remove(u.base),u=null),delete i.dataset.resident,!!qr(I)))try{let ee=await Se(xe,I);if(xe!==h||!l&&I!==p.listener||n().quality==="off")return;u=ee,u.base.scale.setScalar(1),u.props(p),u.action("idle","",!0),T.add(u.base),Xe(),i.dataset.resident=String(I),_=!0}catch{xe===h&&(h=-1,e("暂时看不到街坊的身影，仍可以点交谈。"))}}async function ze(I){let xe=_g(I,n().dolls);if(f=xe,d&&d.path!==xe&&(T.remove(d.base),d=null),!qr(I)){pe("none"),ie(),_=!0;return}Z.has(xe)||(pe("loading"),ie());let ee;try{ee=await Se(xe,I)}catch{xe===f&&(pe("error"),ie(),e("未能载入角色模型，显示人物插画。"));return}f!==xe||n().quality==="off"||(ee!==d&&(d=ee,T.add(d.base)),d.base.scale.setScalar(1),d.props(p),d.action(p.action||"idle",p.face,p.loop),i.dataset.action=p.action||"idle",i.dataset.face=p.face||"",pe(I),i.dataset.edition=ee.path.split("/")[0],Xe(),ie(),_=!0)}function vt(I){let xe=p.scene!==I.scene;p.skyline!==I.skyline&&(M=m),p={...I},_=!0;let ee=I.scene==="overture"?"overture":Object.hasOwn(tn,I.scene)?I.scene:"hall";if(r.classList.toggle("opening",ee==="overture"),r.classList.toggle("alarm",!!p.alarm),r.classList.toggle("cinema",!!I.reel&&n().quality==="high"),(xe||P)&&(s.style.backgroundImage='url("'+rs("art/"+ee+".webp")+'")',P=!1),r.style.setProperty("--shade",Rt(I.dim||0,0,1)),c&&(!I.reel||c.place!==ee||n().quality==="off")&&(c.destroy(),c=null,delete i.dataset.cut),n().quality==="off"||!q()){l&&(l.destroy(),l=null),f=-1,Ce(-1),d&&(T.remove(d.base),d=null),i.style.display="none",pe("flat"),ie();return}i.style.display="block",p.skyline&&!A&&(A=yg(),T.add(A.root)),A&&(A.root.visible=!!p.skyline),i.dataset.skyline=p.skyline||"",D.visible=ee==="overture"&&!document.body.classList.contains("hide-ui"),C.material.uniforms.weather.value=ee==="rail"?1:0,l&&(l.place!==ee||!I.explore)&&(l.destroy(),l=null),I.explore&&!l&&(l=gg(T,ee)),I.reel&&!c&&(c=vg(T,ee));let Ie=!!(l||c)&&n().quality==="high";z.visible=N.castShadow=a.shadowMap.enabled=Ie,Ge(),Ce(I.explore?I.resident:qr(I.listener)?I.listener:-1),ze(I.hero),ie()}function Ke(I){if(requestAnimationFrame(Ke),!a||document.hidden||y)return;let xe=n(),ee=xe.motion;if(xe.quality==="off"||!_&&!ee&&!l&&!c||c&&!_&&!p.reel.playing&&p.reel.rendered===p.reel.revision)return;let Ie=o(I,xe.quality==="low"?24:l||c?60:30,_);if(!(Ie<0)){if(_=!1,ee&&(m+=Ie),D.userData.animate(m),A&&p.skyline&&A.animate(m,m-M,p.skyline,ee),C.material.uniforms.t.value=c?p.reel.time:m,c){let ue=p.reel;c.frame(Ie,d,b,ue,t,i),ue.rendered=ue.revision}else d&&d.animate(ee?Ie:0,m,ee);u&&u.animate(ee?Ie:0,m,ee),l&&l.frame(Ie,m,d,b,p,u);try{c?c.render(a,b,xe.quality==="high"):a.render(T,b)}catch{y=!0,i.style.display="none",ie(),e("三维场景已暂停，请切换为插画模式。")}w||(w=!0,i.dataset.ready="true")}}return i.addEventListener("webglcontextlost",I=>{I.preventDefault(),y=!0,i.style.display="none",ie(),e("图形设备暂时中断，已保留进度。可在设置切换为插画模式。")}),i.addEventListener("webglcontextrestored",()=>{y=!1,vt(p)}),requestAnimationFrame(Ke),window.addEventListener("resize",Ge),document.fonts.ready.then(Ge),{update:vt,resize:Ge,get config(){return p},get renderer(){return a},get supported(){return!y&&n().quality!=="off"},rotate(I){d&&(d.base.rotation.y=I,p.angle=I,_=!0)},get room(){return l}}}var Op={};ur(Op,{crest:()=>Sg,render:()=>r2});function Sg(){return`<svg class="crest" viewBox="0 0 360 98" fill="none" stroke="currentColor" aria-hidden="true">
 <g stroke-width=".85">
 <path d="M7 76h103l12-4h15l12 4 12 2m31 0 19-2 12-4h15l12 4h103M14 80h88l16-4h12m100 0h12l16 4h88M48 72h47l22-4h16m94 0h16l22 4h47"/>
 <path d="m38 76 5-3 5 3-5 3zM312 76l5-3 5 3-5 3zM98 76l4-3 4 3-4 3zm156 0 4-3 4 3-4 3z" fill="currentColor"/>
 <path d="M112 63q30-3 56-38m-43 37q12-1 30-19m93 20q-30-3-56-38m43 37q-12-1-30-19M180 3v18"/>
 <circle cx="180" cy="52" r="36"/><circle cx="180" cy="52" r="39" stroke-dasharray="1 4.1"/>
 <path d="M144 80v-9l-6-9V41l10-14 15-8 8-8h18l8 8 15 8 10 14v21l-6 9v9m-66-5 11 6 19 8 19-8 11-6"/>
 <path fill="currentColor" d="m180 0 2.5 9-2.5 5-2.5-5ZM146 57l-2-20-2 20-10 2 10 2 2 9 2-9 7-2zm68 0 2-20 2 20 10 2-10 2-2 9-2-9-7-2zm-58 0 2-28 2 28zm44 0 2-28 2 28zM179 80l1-6 1 6 5 2-5 1-1 12-1-12-5-1z"/>
 <ellipse cx="180" cy="54" rx="51" ry="11" transform="rotate(-13 180 54)"/><path d="M136 58q0 20 50 7t43-22"/>
 <path d="m116 47 1.6 5.5 5.4 1.5-5.4 1-1.6 6-1-6-6-1 6-1.5zm125-22 1 5 5 1-5 1-1 6-1-6-6-1 6-1z" fill="currentColor"/>
 </g></svg>`}function t2(n){let{music:e}=n.s.settings;return`<div class="corner-options">
 <button class="round" data-ui="music" aria-label="${e?"关闭":"开启"}配乐" title="${e?"关闭":"开启"}配乐">${he(e?"volume":"muted",20)}</button>
 <button class="round" data-ui="full" aria-label="切换全屏" title="切换全屏">${he("expand",19)}</button>
 <button class="round" data-go="settings" aria-label="设置" title="设置">${he("settings",21)}</button>
 </div>`}function n2(n){let e=n.s,t=e.entered,i=e.story.history.length,s=t?"继续旅程":"新的旅程",r=(o,a,l,c=!1)=>`<button class="menu-opt ${c?"chosen":""}" ${l}>
 <i>${he(o,21)}</i><span>${a}</span>${he("right",16)}</button>`;return n.stage({scene:"overture"}),`<section class="front">
 <div class="front-tint"></div>${t2(n)}
 <div class="cover">
 <div class="brand">${Sg()}<h1>空中圣阁</h1>
 <div class="subline"><i></i><b>议会纪事</b><i></i></div>
 <small>CHRONICLES OF THE COUNCIL</small></div>
 <nav class="choices" aria-label="主菜单">
 ${r(t?"book":"feather",s,t?'data-ui="resume"':'data-ui="new"',!0)}
 ${t?r("feather","新的旅程",'data-ui="new"'):""}
 ${r("gate","议会大厅",'data-go="hub"')}
 ${r("people","人物图鉴",'data-go="cast"')}
 ${r("save","读取存档",'data-go="saves"')}
 </nav>
 </div>
 <div class="front-lower">
 <button class="immersive" data-ui="hide">${he("eye",17)}<span>鉴赏</span></button>
 <span class="rule"></span>
 <span>${t?"上次停留　"+at(ii[e.route]):"雾港市　·　秋末"}</span></div>
 <button class="right-link" data-go="guide">${he("book",17)} 书记手册</button>
 </section>`}var Mg=[["纪事","book",[["chapters","book","四幕十二场，从东环雨夜到低空晨光。"],["daily","heart","与同行者相约，听一段没有写进议程的往事。"],["walk","compass","走过六处街景，寻找散落的市民来信。"]]],["议会","scale",[["classic","cards","轮换红黑阵营，暗扣手牌，争取议点。"],["custom","settings","选择变体和方针，为这一桌另定公约。"],["endless","repeat","连续对局，带着有限补给迎接下一桌。"]]],["雾港","city",[["investigate","search","调阅案卷，校勘证词，提交可证实的结论。"],["crisis","bolt","在风暴逼近前撤离乘客，逐环减载。"],["govern","city","筹划六周预算，让不同街区的诉求得到回应。"]]],["联机","people",[["online","people","与朋友开房、入席或旁听一场会议。"],["replay","clock","跟随公开记录，逐轮重看关键决断。"]]]],i2=[["tasks","flag","任务"],["files","archive","档案"],["bonds","heart","关系"],["cast","people","图鉴"],["saves","save","存档"]];function s2(n){let e=n.s,t=Mg[n.ui.tab||0],i=e.story.history.length,s=Bt[e.hero],r=n.narrow&&innerWidth<=innerHeight,o=r&&innerHeight<=705;return n.stage({scene:"hall",hero:e.hero,scale:r?o?.52:.65:.96,x:r?.53:.662,y:r?o?.304:.315:.506,angle:-.23}),`<section class="hall">
 <div class="hall-left">
 <div class="hall-top"><div class="eyebrow">${he("spark",13)}　雾港市议会</div>
 <h1>${i>=12?"致新世纪":qf[Math.floor(i/3)]}</h1>
 <button data-go="story" class="hall-next"><span>${i===12?"回看终章":"第 "+Lt(i+1)+" 场　"+Vl[i]}</span>${he("arrow")}</button></div>
 <nav class="hall-tabs">${Mg.map(([a,l],c)=>`<button data-ui="tab" data-v="${c}" aria-pressed="${c===(n.ui.tab||0)}">${he(l,17)}${a}</button>`).join("")}</nav>
 <div class="hall-list" key="${t[0]}">${t[2].map(([a,l,c])=>`<button data-go="${a}"><i>${he(l,23)}</i><div><b>${ii[a]}</b><small>${c}</small></div>${he("right",17)}</button>`).join("")}</div>
 </div>
 <button class="hall-hero" data-go="select">${pn(e.hero)}<div><small>今日同行</small><b>${s.name}</b></div>${he("refresh",16)}</button>
 <div class="shortcut">${i2.map(([a,l,c])=>`<button data-go="${a}">${he(l,21)}<span>${c}</span></button>`).join("")}</div></section>`}var r2=n=>n.route==="home"?n2(n):s2(n);var Fp={};ur(Fp,{act:()=>p2,gauges:()=>kg,mount:()=>f2,render:()=>h2});var Ci=(n,e,t="",i="btn")=>`<button data-act="${n}" data-v="${at(t)}" class="${i}">${e}</button>`,Ts=(n,e=ii[n],t="arrow")=>`<button class="btn ghost" data-go="${n}">${e} ${he(t,16)}</button>`,Rg=n=>[n.hero,n.story.history.length,n.route,n.time];function Cg(n){return new Date(n).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}var kg=n=>`<div class="sky-stats">${Object.entries(n.city).filter(([e])=>Object.hasOwn(Ni,e)).map(([e,t])=>`<div class="${t<25?"low":""}">${he($l[e],16)}<span>${Ni[e]}</span><b>${t}</b><i style="--v:${t}%"></i></div>`).join("")}</div>`,ea=(n,e,t,i,s="")=>`<section class="journal"><div class="journal-paper panel ${s}">
 <div class="eyebrow">${he(n,15)}　${e}</div><h2>${t}</h2>${i}</div></section>`;function Tg(n){if(!n)return"<small>尚无记录</small>";if(n==="bad")return"<small>无法校验这份记录，可另存当前进度。</small>";let[e,t,i,s]=n;return`<div class="save-info">${pn(e)}<div><b>${Bt[e].name}　·　${ii[i]}</b><small>${t===12?"四幕已读":t?"主线已完成 "+t+" 场":"序章"}　　${Cg(s)}</small></div></div>`}function o2(n){let{s:e,ui:t}=n,i=Array.from({length:6},(s,r)=>{let o=t.slots?.[r];return`<section class="save-row"><div class="eyebrow">手记　${Lt(r+1)}</div>${Tg(o)}
   <div class="actions">${Ci("write","保存",r,"btn small")}${o&&o!=="bad"?Ci("read","读入",r,"btn small primary"):""}</div></section>`}).join("");return ea("save","雾港市档案局","旅程书签",`<div class="save-auto"><div class="eyebrow">当前进度</div>${Tg(e.entered?Rg(e):null)}
 <div class="actions">${Ci("export",he("download",17)+" 导出","","btn small")}${Ci("import",he("upload",17)+" 导入","","btn small")}</div></div>
 ${n.storage.status?`<p class="footnote storage-warning" role="status">${at(n.storage.status)}</p>`:""}
 <div class="save-grid">${i}</div>
 <p class="footnote">每次操作后自动记录，六本手记可分别保存节点。换设备、切换客户端或清理浏览器前，请先导出。房间与连接凭据不写入存档。</p>
 ${n.storage.get("recovery")?Ci("recovery","导出上次未能读取的记录","","btn small ghost"):""}`)}async function Ig(n){let e=await Promise.all(Array.from({length:6},(t,i)=>n.storage.manual(i)));n.route==="saves"&&(n.ui.slots=e.map(t=>{if(!t)return null;try{return Rg(n.read(t))}catch{return"bad"}}),n.refresh())}function a2(n,e){let t=async()=>{n.s.entered=!0,n.s.time=Date.now(),n.persist();let i=JSON.stringify(n.s),s=await n.storage.manual(e,i),r=await n.storage.manual(e);s===i&&r===i?(n.sound("bell"),n.toast("已写入手记 "+Lt(e+1))):n.toast("手记未能写入设备，请先导出存档。"),await Ig(n)};if(!n.ui.slots){n.toast("正在读取手记。");return}if(n.ui.slots[e])n.confirm("覆盖手记 "+Lt(e+1)+"？","这份手记的原进度将替换为当前记录。",t,"覆盖");else return t()}function Eg(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([n],{type:"application/json;charset=utf-8"})),t.download="空中圣阁-"+e+"-"+Date.now()+".json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function l2(n){let e=n.s.settings,t=(i,s,r)=>`<div class="pref-row"><div><b>${s}</b><small>${r}</small></div><button class="switch" role="switch" aria-checked="${!!e[i]}" aria-label="${s}" ${i==="music"?'data-ui="music"':i==="sfx"?'data-ui="sound"':'data-act="toggle" data-v="'+i+'"'}><i></i>${e[i]?"开":"关"}</button></div>`;return ea("settings","控制台","画面与声音",`<div class="pref-row"><div><b>画面档位</b><small>低耗会限制分辨率与帧率。插画模式保留全部文字和规则。</small></div>
 <div class="quality">${[["high","精细"],["low","低耗"],["off","插画"]].map(([i,s])=>Ci("quality",s,i,"btn small "+(i===e.quality?"primary":"ghost"))).join("")}</div></div>
 ${t("dolls","人偶造型","八位议员切换为初版人偶比例。关闭可恢复新装。")}
 ${t("motion","动态演出","控制角色表演、光尘与界面过渡。")}
 ${t("large","放大正文","增大说明文字，便于近距离阅读。")}
 ${t("music","场景配乐","根据场合切换《云海之上》《雨声入卷》《黄金议案》《逆风刻度》。")}
 <label for="volume" class="pref-row"><b>配乐音量</b><input type="range" id="volume" min="0" max="100" value="${e.volume}"><span id="vol-label">${e.volume}%</span></label>
 ${t("sfx","操作音效","菜单、发牌、回执、钟声与饭盆。")}
 <div class="actions foot-actions">${Ts("saves","存档管理","save")}${Ts("guide","书记手册","book")}<button class="btn ghost" data-ui="full">切换全屏 ${he("expand",16)}</button></div>`,"preferences")}var Ag=[["feather","怎样开始","主菜单选择「新的旅程」，挑选同行顾问。你是雾港市的书记，记录证词，也需要作出会改变街区处境的判断。每场有一次现场行动和一次议决，议决会改变人物态度、城市资源或后续对白。通过「议会大厅 → 纪事 → 主线篇章」接续或重读。","chapters"],["people","八位同行","相同的案卷，不同的人看到的代价也不同。更换同行会改变旁笺和对议中的角色。点人物头像，查看个人目标、往来与共同经历。进入「角色日常」与他们共度一段时间，或走进各自的支线。","daily"],["cards","上桌第一轮","先看本轮执红还是执黑，再选一到两张暗扣。各色分别算均点并向上取整。大王红、小王黑，都算零点。王为奇数时翻转胜负。提高本色均点或拉低对方均点都有效。开局说明会列出适用方针、谈判、情报与个人目标。","classic"],["shield","四项城市记录","民心、能源、秩序和公帑在 0 到 100 之间。主线、日常与独立任务都可能影响城市。危机是限步调度，治理要连续做好六周预算，调查则要排除误读。关卡失败也能重来。","govern"],["map","街区漫游","按方向键或 W A S D 移动，按住 Shift 跑动。拖动画面转动视角，靠近金色来信按 E 查阅。手机使用左下摇杆，也可点击「寻路」。点市民姓名可街访，首次答复会改变城况。关闭三维后，仍能直接选地点和来信。","walk"],["people","好友房与旁听","在桌面端的局域网入口启动房间服务，让朋友在同一个可信网络里打开多人大厅给出的地址。房主建房，朋友凭房号入座或申请观战。服务窗口需要保持打开。此版本使用局域网明文连接，请勿传输敏感信息。离线单页仅供单机使用。","online"],["save","书签与按键","顶部返回键或 Esc 回到上一页。F11 切换全屏。标题页可用上下键选项、回车确认。当前记录会自动保存在本设备，六本手记可手动留档。导出的 JSON 含游戏进度和对局记录，请自行保管。","saves"],["spark","关于本作","《空中圣阁：议会纪事》以四幕剧本《空中圣阁》改编。纸牌裁定借鉴《对议牌》的玩法设计。八位同行与圣光合唱团共同登场。人物、事件与机构均属虚构。配乐与背景、肖像使用生成工具制作，三维角色以骨骼动画演出。","cast"]];function c2(n){let e=n.ui.guide||0,[t,i,s,r]=Ag[e];return ea("book","书记手册　 /　"+Lt(e+1),"初抵雾港",`<div class="bookfold"><nav>${Ag.map(([o,a],l)=>Ci("guide",he(o,17)+a,l,l===e?"active":"")).join("")}</nav>
 <article><h3>${i}</h3><p>${s}</p>${Ts(r)}</article></div>`)}function d2(n){let{s:e}=n,t=n.ui.event||0,i=e.story.history.length,s=t?e.log.map(r=>`<div class="task-item"><div><small>${at(r.category)}　·　${Cg(r.time)}</small><h3>${at(r.title)}</h3><p>${at(r.text)}</p></div></div>`).join("")||'<p class="footnote">完成第一次行动后，议决与任务回执会按时间排列在这里。</p>':[...n.tasks(),...n.extraTasks(e),{title:"议会初席",text:e.council.total?"已结算 "+e.council.total+" 桌单机议会，公开记录可在复盘中重读。":"完成一桌议事。初访圣阁提供三轮入门对议。",done:e.council.total>0,route:e.council.total?"replay":"classic"},{title:"无尽议会",text:"已到达的最佳席次　"+e.council.best+"。连续议事，每桌结束后挑选补给。",done:e.council.best>0,route:"endless"}].map(r=>`<button data-go="${at(r.route)}" class="task-item ${r.done?"done":""}">${he(r.done?"check":"flag",19)}<div><h3>${at(r.title)}</h3><p>${at(r.text)}</p></div>${he("right",17)}</button>`).join("");return ea("flag","书记台　 /　主线 "+Lt(i)+" · 12",i===12?"低空新纪":Vl[i],`${kg(e)}<div class="actions tabs">${Ci("tab","任务",0,"btn small "+(t?"":"primary"))}${Ci("tab","事件　"+e.log.length,1,"btn small "+(t?"primary":""))}${Ts("files","档案馆","archive")}</div>
 <div class="task-items">${s}</div>`)}function u2(n){let{ui:e,s:t}=n,i=t.evidence.find(a=>a.id===e.file)||t.evidence.at(-1);if(!i)return ea("archive","奥庭　/　证物清单","尚未入卷",`<p class="footnote">这本案卷会按获得顺序收录主线物证、调查结论与市民来信。建议从东环空轨站的两份检修记录开始。</p>
 <div class="actions">${Ts("story","前往主线")}${Ts("investigate","查阅独立案卷")}${Ts("walk","走访雾港")}</div>`);let s=t.evidence.find(a=>a.id===e.compare),r=s&&s!==i,o=a=>`<section class="archive-sheet"><small>${he("feather",14)}　${at(a.source)}</small><h3>${at(a.title)}</h3><p>${at(a.text)}</p></section>`;return ea("archive","奥庭　 /　共 "+t.evidence.length+" 份记录","证物清单",`
 <div class="archive-tools">
 <label>${he("search",18)}<input type="search" aria-label="查找档案" placeholder="检索标题、来源或原文" maxlength="120" autocomplete="off" id="find-doc" value="${at(e.query||"")}"><small role="status" id="found-doc"></small></label>
 ${Ci("pair",s?he("close",14)+" 取消并读":he("layers",14)+" 固定并读",i.id,"btn ghost small")}
 </div>
 ${s?`<p class="pin-label">已固定《${at(s.title)}》 ${r?"":"　再选一份记录进行比对。"}</p>`:""}
 <div class="bookfold docs ${r?"pairing":""}"><nav>${t.evidence.map((a,l)=>Ci("file",Lt(l+1)+"　"+at(a.title),a.id,i===a?"active":"")).reverse().join("")}</nav>
 <article><div class="archive-reading">${r?o(s):""}${o(i)}</div>
 <div class="actions">${Ts("tasks","核对事件","flag")}${Ts("investigate","奥庭调查","search")}</div></article></div>`)}function h2(n){return n.stage({scene:["settings","guide"].includes(n.route)?"hall":"archive",dim:.4}),{settings:l2,saves:o2,guide:c2,tasks:d2,files:u2}[n.route](n)}function p2(n,e,t){if(e==="import")return document.querySelector("#import").click();if(e==="export")return Eg(JSON.stringify(n.s),"手记");if(e==="recovery")return Eg(n.storage.get("recovery"),"未能读取的记录");if(e==="write")return a2(n,+t);if(e==="read")return n.storage.manual(+t).then(n.restore).catch(i=>n.toast(i.message));e==="guide"&&(n.ui.guide=+t),e==="quality"&&(n.s.settings.quality=t),e==="toggle"&&(n.s.settings[t]=!n.s.settings[t]),e==="file"&&(n.ui.file=t),e==="pair"&&(n.ui.compare=n.ui.compare?null:t),e==="tab"&&(n.ui.event=+t),n.refresh()}function f2(n,e){n.route==="saves"&&!n.ui.slots&&!n.ui.slotBusy&&(n.ui.slotBusy=!0,Ig(n));let t=e.querySelector(".bookfold nav");if(n.route==="files"&&t){let i=e.querySelector("#find-doc"),s=new Map(n.s.evidence.map(o=>[o.id,[o.title,o.source,o.text].join(" ").toLowerCase()])),r=()=>{let o=i.value.trim().toLowerCase();n.ui.query=i.value;let a=0;for(let l of t.querySelectorAll("button"))l.hidden=!!o&&!s.get(l.dataset.v)?.includes(o),l.hidden||a++;e.querySelector("#found-doc").textContent=a?a+" 份":"没有找到",t.scrollTop=0};i.oninput=r,i.onkeydown=o=>{o.key==="Escape"&&i.value&&(o.preventDefault(),i.value="",r())},r()}if(t){let i=t.querySelector(".active");i&&(t.scrollTop=i.offsetTop-t.offsetTop-50)}}var Bp={};ur(Bp,{act:()=>w2,mount:()=>M2,render:()=>_2});var m2={idle:"待机",walk:"行走",run:"跑步",speak:"发言",agree:"同意",object:"反对",doubt:"受质疑",skill:"施展技能",victory:"胜利",defeat:"失利"},g2={"":"自然",smile:"微笑",angry:"生气",sad:"难过",surprise:"惊讶",blink:"闭眼"},x2=[[[1,"监护与放权","她手里的计费杖也能解开铁锁。灯墟是否愿意说下去，应由灯墟自己决定。"],[5,"两份预算","余千询拿来的分配盘，迫使她为一向不列账的公共成本标价。"]],[[0,"对齐柱旁","她认得灰数靠近的脚步。安全与沉默之间，还有一条需要自己辨明的界线。"],[4,"等一碗饭","蔚湛思愿意放下铁盆，等她决定什么时候开口。"]],[[3,"画面之外","同一段警报，极墨想补足镜头，狂燧想让更多人先听见。"],[6,"更正也要响亮","智乐美替她分出引文与推断。更正该送回原来的听众手中。"]],[[7,"缺口","长卷里的文字与四束光的画面互相校正，仍然有两者都未抵达的地方。"],[2,"转播","极墨负责取景，狂燧负责传播。裁掉的画面也要有人标明。"]],[[1,"安静的一餐","蔚湛思不会替灯墟说话。她把饭盆放到触手可及的位置。"],[5,"临时厨房","余千询核算配额，她先问排队的人里有几位还没吃饭。"]],[[6,"公开的代价","开放协议写了十七页，智乐美帮她压成一张摊主看得懂的纸。"],[0,"交叉复核","她希望独立复核，也知道阀门不能脱离值班员而运行。"]],[[7,"对照校勘","两人的长卷和双语打印条一个负责找回前文，一个负责标出修订。"],[2,"对照原帖","狂燧的广播快过印刷。她让每次更正都带上原来的时间戳。"]],[[3,"光束的边缘","极墨画下盲区，她在卷轴上为缺失的几秒留出空白。"],[6,"同一页的两端","原话留下来了，读者仍需知道哪种译法从哪一版开始。"]]],v2=[["先把夜班的电留足，其他命令才有执行的余地。","给每次关阀签名，也给别人查这份签名的入口。"],["拒绝的理由写清了吗？先给同一个人第二次说明的机会。","边界定好以后，也该定下下一次复核的时间。"],["公告贴在最高处，最先离场的人反而看不见。我去沿街转播。","我来做两段广播，前一段读原话，后一段读更正。"],["能不能看看观测台下方？画面里最安静的一片，可能刚好在盲区。","我把四束光分别投向站台、桥面、出口和等候区。请你记下交界。"],["别急着开下一轮会。换班的人还在等水，给他们留够十分钟。","厨房还能添几副碗筷，把刚才先走的那位也叫回来吧。"],["公帑不够就让方案分期，把谁先用、谁后用写进试行表。","把下一班的维护费先留出来，再决定多余的配额归谁。"],["版本越多，越要在第一行写上生效日期。","给我两份原文，我会把改过的动词单独印出来。"],["少一页就记“缺”，多等一夜也不会凭空长出证词。","先按送达时间排，再按发生时间排一次。两列很少相同。"]];function y2(n,e){return`<div class="lineup" aria-label="选择人物">${Bt.map(t=>`<button title="${t.name}" data-act="person" data-v="${t.id}" aria-pressed="${t.id===e}">${pn(t.id)}<span>${t.name}</span></button>`).join("")}</div>`}var Pg=(n,e,t)=>Object.entries(e).map(([i,s])=>`<button data-act="${n}" data-v="${i}" aria-pressed="${t===i}">${s}</button>`).join("");function b2(n){let{s:e,ui:t}=n;n.stage({scene:"archive",dim:.45});let i=t.person,s=Bt[i],r=e.memories[i],o=t.consult===i,a=v2[i][[e.city.power,e.city.order,e.city.trust,e.city.order,e.city.trust,e.city.credit,e.city.order,e.city.trust][i]<47?0:1];return`<section class="bonds-wrap">
 <section class="bonds-map">
 <svg viewBox="0 0 500 500" aria-hidden="true">
 <circle cx="250" cy="250" r="194"/><circle cx="250" cy="250" r="177" stroke-dasharray="1 6"/><circle cx="250" cy="250" r="121"/>
 ${Bt.map(({id:l})=>`<path class="${l===i?"chosen":""}" d="M250 250V56" transform="rotate(${l*45} 250 250)"/>`).join("")}</svg>
 <div class="map-center"><span>书记</span><b>你</b></div>
 ${Bt.map(l=>{let c=l.id*Math.PI/4;return`<button aria-pressed="${l.id===i}" style="left:${50+38.8*Math.sin(c)}%;top:${50-38.8*Math.cos(c)}%" data-act="person" data-v="${l.id}">${pn(l.id)}<b>${l.name}</b><small>${Ou(e.bonds[l.id])}</small></button>`}).join("")}
 </section>
 <div class="panel tie-panel">
 <div class="tie-head">${pn(i)}<div><h2>${s.name}</h2><p>${s.title}</p></div><strong>${Ou(e.bonds[i])}　${e.bonds[i]>0?"+":""}${e.bonds[i]}</strong></div>
 <p class="tie-goal">${s.goal}</p>
 <h3>人物往来</h3>
 ${x2[i].map(([l,c,d])=>`<button class="tie-row" data-act="person" data-v="${l}">${pn(l)}<div>${Bt[l].name}　·　${c}<small>${d}</small></div>${he("right",15)}</button>`).join("")}
 <h3>共同经历</h3>
 <div class="tie-history">${r.length?r.map(l=>`<p>${at(l)}</p>`).join(""):"<p>在主线、日常或议会里做出选择，留下你们共同的记忆。</p>"}</div>
 ${o?`<div class="tie-answer">${r[0]?"“"+at(r[0])+"”<br>":""}${a}</div>`:""}
 <div class="actions"><button class="btn" data-act="consult">${he("feather")} 询问近况</button><button class="btn primary" data-go="daily">角色日常 ${he("arrow")}</button></div>
 </div></section>`}function _2(n){let{ui:e,s:t}=n;e.person??=t.hero;let i=Bt[e.person],s=n.route==="select",r=!s&&e.showMoves;if(n.route==="bonds")return b2(n);let o=n.narrow&&!n.short,a=e.zoom??1,l=e.face||null,c=o?.422:.922,d=Rt((a-1)/2.25,0,1);return n.stage({scene:i.scene,hero:i.id,x:o?.5:.323,y:(o?.244:.456)+d*(.447*c*a/2.55),scale:c*a,angle:e.yaw??-.14,action:e.anim||"idle",face:l,loop:r}),`<section class="people-screen ${r?"attuning":""} ${s?"choosing":""}">
 <div class="spinzone" aria-label="拖动旋转人物">
 <div class="spin-tools">
 <button data-act="turn" data-v="0">正面</button><button data-act="turn" data-v="1.571">侧面</button><button data-act="turn" data-v="3.142">背面</button><button data-act="portrait" aria-pressed="${a>2.85}">${a>2.85?"全身":"近景"}</button><button data-act="zoom" aria-label="${a>1?"缩小":"放大"}">${he(a>1?"minus":"plus",16)}</button>
 </div>
 </div>
 <section class="bio">
 <div class="bio-kicker">${he("spark",15)} ${s?e.fresh?"启程前，选择一位同行顾问":"选择你的同行顾问":"人物志　 /　"+Lt(i.id+1)}</div>
 <div class="bio-heading">${pn(i.id)}<div><h1>${i.name}</h1><p>${i.title}</p></div></div>
 ${r?`<section class="performance"><h3>动作演示</h3><div>${Pg("animate",m2,e.anim||"idle")}</div>
 <h3>神态</h3><div>${Pg("emotion",g2,e.face||"")}</div>
 <small>拖动人物转身，点选动作循环演示。${t.settings.motion?"":"动作已暂停，可在设置开启。"}</small></section>`:`<div class="bio-text"><div class="quote">“${i.quote}”</div><p>${i.desc}</p>
 <dl><dt>随身物</dt><dd>${i.prop}</dd><dt>专长</dt><dd>${i.skill}　·　${i.goal}</dd></dl></div>`}
 <div class="actions">
 ${s?`<button class="btn primary" data-act="choose">${he("feather")} ${e.fresh?"同赴雾港":"确认同行"} ${he("arrow")}</button>`:`<button class="btn ${r?"primary":""}" data-act="moves">${he(r?"book":"play",15)} ${r?"返回简介":"动作与表情"}</button>
 <button class="btn ghost" data-act="showcase">${he("eye",16)} 实景演出</button>
 <button class="btn ${r?"ghost":"primary"}" data-act="tie">人物关系 ${he("arrow",16)}</button>`}
 </div>
 </section>${y2(n,i.id)}</section>`}function w2(n,e,t){let i=n.ui;switch(e){case"person":i.person=+t,i.yaw=-.14,i.anim="idle",i.face="",i.consult=null;break;case"showcase":i.reel=null,n.go("theatre");return;case"moves":if(!n.visual.supported){n.toast("当前为插画模式，请先在设置中启用三维。");return}i.showMoves=!i.showMoves,i.anim="idle",i.face="";break;case"turn":i.yaw=+t;break;case"portrait":i.zoom=i.zoom>2.85?1:n.narrow&&!n.short?3.55:3.64;break;case"zoom":i.zoom=i.zoom>1?1:n.narrow?2.4:1.68;break;case"animate":i.anim=t,t==="skill"&&i.person!==4&&n.sound("bell");break;case"emotion":i.face=t;break;case"tie":n.go("bonds");return;case"consult":i.consult=i.person,n.sound("bell");break;case"choose":n.sound("yes"),n.selectHero(i.person);return}n.refresh()}function M2(n,e){if(n.route==="bonds"){let o=e.querySelector(".tie-answer");o&&o.scrollIntoView({block:"nearest"});return}e.querySelector(".lineup [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"});let i=e.querySelector(".spinzone"),s=0,r=0;i.onpointerdown=o=>{o.target.closest("button")||(i.setPointerCapture(o.pointerId),s=o.clientX,r=n.ui.yaw??0)},i.onpointermove=o=>{i.hasPointerCapture(o.pointerId)&&(n.ui.yaw=r+(o.clientX-s)*.014,n.visual.rotate(n.ui.yaw))},i.onwheel=o=>{!n.visual.supported||n.narrow||(o.preventDefault(),n.ui.zoom=Rt((n.ui.zoom??1)-Math.sign(o.deltaY)*.18,.75,4.2),n.refresh())},n.visual.supported||(i.querySelector(".spin-tools").hidden=!0)}var zp={};ur(zp,{act:()=>Gd,mount:()=>E2,render:()=>T2});var Es=(n,e,t,i)=>`<button class="venue-control" data-act="${n}" aria-label="${e}" title="${e}" ${i==null?"":'aria-pressed="'+i+'"'}>${he(t,19)}</button>`,Wd=n=>"0:"+String(Math.floor(n)).padStart(2,"0");function S2(n,e){n.time>=e.duration&&(n.time=0),n.playing=!n.playing}function T2(n){let e=n.ui.person??n.s.hero,t=n.ui.reel??=Np(e,n.s.settings.motion),i=Qo[t.id],s=Bt[t.id],r=n.visual.supported;n.stage({scene:i.scene,hero:t.id,reel:t,dim:r?.04:.3,unlocked:!1,x:.51,y:.46});let{shot:o,index:a}=Xr(i,t.time);return r?`<section class="venue" data-performer="${t.id}">
    <div class="venue-stage" aria-label="拖动环绕镜头，滚轮改变远近"></div>
    <div class="venue-title"><small>${he("feather",15)} 随身短剧　·　${Lt(t.id+1)} 　 ${tn[i.scene]}</small><h2>${i.title}</h2></div>
    <div class="venue-camera">${Es("closer","拉近镜头","plus")}${Es("farther","拉远镜头","minus")}${Es("reset","复位镜头","compass")}${Es("clean","隐藏界面，轻点可恢复","eye")}</div>
    <footer class="venue-foot">
      <div class="venue-copy"><b>${s.name}</b><span class="cue-label">${Lt(a+1)}　/　${Lt(i.shots.length)}</span>
        <p class="cue-text" aria-live="polite">${o.subtitle}</p>
      </div>
      <div class="venue-strip">
      ${Es("previous","上一位","left")}${Es("play",t.playing?"暂停":"播放",t.playing?"pause":"play")}${Es("next","下一位","right")}
        <output class="venue-now">${Wd(t.time)}</output><div class="venue-slider">
        <input aria-label="短剧进度" type="range" class="venue-time" value="${t.time}" min="0" max="${i.duration}" step="0.001">
        ${i.shots.slice(1).map(l=>'<i style="left:'+l.start/i.duration*100+'%"></i>').join("")}
        </div><span>${Wd(i.duration)}</span>
        ${Es("again","从头播放","refresh")}${Es("repeat","循环播放","repeat",t.repeat)}
      </div>
    </footer>
  </section>`:`<section class="venue static-show"><article><div class="eyebrow">${s.name}　·　${tn[i.scene]}</div><h2>${i.title}</h2>${i.shots.map(l=>"<p>"+l.subtitle+"</p>").join("")}<p>当前为插画模式，可在支持三维加速的设备上观看演出。</p><button class="btn primary" data-go="settings">画面设置</button></article></section>`}function Gd(n,e){let t=n.ui.reel,i=Qo[t.id];if(e==="previous"||e==="next"){let s=(t.id+(e==="next"?1:7))%8;n.ui.reel=Np(s,n.s.settings.motion),n.ui.reel.repeat=t.repeat,n.ui.person=s,n.refresh();return}e==="play"&&S2(t,i),e==="again"&&(t.time=0,t.playing=!0),e==="repeat"&&(t.repeat=!t.repeat),e==="reset"&&(t.zoom=1,t.pitch=0,t.yaw=0),e==="clean"&&(t.clean=!t.clean,document.body.classList.toggle("clean-view",t.clean)),e==="closer"&&(t.zoom=Rt(t.zoom*1.16,.77,1.56)),e==="farther"&&(t.zoom=Rt(t.zoom/1.16,.77,1.56)),t.revision++,t.draw?.(Xr(i,t.time).index)}function E2(n,e){let t=e.querySelector(".venue-stage");if(!t)return;let i=n.ui.reel,s=Qo[i.id],r=e.querySelector(".cue-label"),o=e.querySelector(".cue-text"),a=e.querySelector(".venue-time"),l=e.querySelector(".venue-now"),c=e.querySelector("[data-act=play]"),d=e.querySelector("[data-act=repeat]"),u=-1,h,f,p=null;i.draw=g=>{g!==u&&(r.textContent=Lt(g+1)+"　/　"+Lt(s.shots.length),o.textContent=s.shots[g].subtitle,e.querySelector(".venue").dataset.shot=String(g),u=g),f!==i.repeat&&(f=i.repeat,d.setAttribute("aria-pressed",String(f))),h!==i.playing&&(h=i.playing,c.innerHTML=he(h?"pause":"play",19),c.title=h?"暂停":"播放",c.setAttribute("aria-label",c.title)),l.textContent!==Wd(i.time)&&(l.textContent=Wd(i.time)),Math.abs(Number(a.value)-i.time)>5e-4&&(a.value=i.time),a.style.setProperty("--time",i.time/s.duration*100+"%")},i.draw(Xr(s,i.time).index),document.body.classList.toggle("clean-view",i.clean),a.oninput=()=>{i.time=Number(a.value),i.playing=!1,i.revision++,i.draw(Xr(s,i.time).index)},t.onpointerdown=g=>{g.isPrimary&&(t.setPointerCapture(g.pointerId),p={x:g.clientX,y:g.clientY,pitch:i.pitch,yaw:i.yaw,moved:!1})},t.onpointermove=g=>{if(!p||!g.isPrimary)return;let m=g.clientX-p.x,_=g.clientY-p.y;!p.moved&&Math.hypot(m,_)<5||(p.moved=!0,i.yaw=p.yaw-m*.009,i.pitch=Rt(p.pitch+_*.0035,-.26,.5),i.revision++)},t.onpointerup=g=>{!p||!g.isPrimary||(!p.moved&&i.clean&&Gd(n,"clean"),p=null)},t.onpointercancel=()=>{p=null},t.onwheel=g=>{g.preventDefault(),i.zoom=Rt(i.zoom*Math.exp(-g.deltaY*.0011),.77,1.56),i.revision++};let x=g=>{g.isComposing||g.ctrlKey||g.altKey||g.metaKey||g.target.matches("input")||g.defaultPrevented||(g.key==="Escape"&&i.clean?(g.preventDefault(),Gd(n,"clean")):g.code==="Space"&&!g.target.closest("button")?(g.preventDefault(),Gd(n,"play")):(g.key==="ArrowLeft"||g.key==="ArrowRight")&&(g.preventDefault(),a.value=Rt(i.time+(g.key==="ArrowLeft"?-1:1),0,s.duration),a.oninput()))};return document.addEventListener("keydown",x,!0),()=>{delete i.draw,document.body.classList.remove("clean-view"),document.removeEventListener("keydown",x,!0)}}var ou={};ur(ou,{act:()=>jp,init:()=>Xg,leave:()=>F2,mount:()=>O2,render:()=>L2,tasks:()=>ru,valid:()=>qg});var ji=[{name:"少了一刻的钟",subject:"东环空轨站",voice:"许先生把车票摊在售票窗下。“我接受晚点，可闸机说我进站以前，列车就已经开了。”",prompt:"两份原始时刻为何互相打架？",hero:7,scene:"rail",labels:["车票与回执","站内信号","街头访问"],sources:[[0,"票根背面","许先生的铅笔字","十九点前到了闸口。天已经黑了，我没看手表。"],[0,"进站存根","南端闸机 · 喷印纸卷","编号 F71。进站显示 19:08。闸机沿用塔楼母钟，在发车灯亮起时拍照留存。"],[1,"发车灯接点","调度室 · 独立计时","F71 进入画面，发车灯同时点亮。校准后的站务钟记为 18:53。"],[1,"更换通知","旧站北门","北端闸机于上月停用，北端时钟未校准。"],[2,"号外标题","街角报摊","“旅客穿过时空，承运方瞒报行程？”记者仍在等候答复。"],[2,"附近车夫","桥下候客区","他那天确实坐了我的车。至于是哪一班，我记不清。"]],guesses:["旅客剪接了票根","同一事件的两套时钟相差十五分钟","承运方下令提前发车"],pair:[1,2],answer:1,hint:"找同时拍下 F71 和发车灯的两份记录。纸卷上的票号还不够，需要共同的瞬间。",result:"同一盏灯点亮时，南闸记 19:08，独立站务钟记 18:53。差十五分钟。尚不能据此确定真正的离站时刻。",caveat:"核对计时基准后再审理退款，保留原始纸卷。"},{name:"会发光的账单",subject:"玻璃开放市集",voice:"修伞匠把两颗魔晶放上柜台。“招牌灯只亮过一次，账房却扣了两回。”",prompt:"在不推断谁有恶意的前提下，可以证明什么？",hero:5,scene:"market",labels:["市集柜台","计量器","公会账本"],sources:[[0,"修伞铺小票","玻璃市集 · T17","一笔交易，识别码 L402。两枚魔晶，灯油和电各一枚。"],[0,"另一摊位的副本","茶叶摊 · T71","同一晚换灯，付四枚魔晶。账单号 L420。"],[1,"照明控制器","折页计时盘","T17 灯光自 18:00 至 21:00 一直亮着，耗用标准配额一份。"],[1,"维护工签条","维修间","次日更换了输入纸卷，未更换计量器。"],[2,"公会日终明细","结算册 · T17","同一识别码 L402 于 20:10 入账两枚，20:11 再入账两枚。无冲正记录。"],[2,"口头约定","摊主会","节庆夜可能提价。还没有人拿到生效时间。"]],guesses:["同一凭据在账本里重复入账","所有摊位都被统一涨价","灯油供应商偷走两枚魔晶"],pair:[0,4],answer:0,hint:"寻找同一摊号、同一识别码的交易凭据和结算明细。",result:"T17 留存一笔 L402，公会同号入账两笔。可申请冲正，多记的原因仍须复核终端。",caveat:"先退重复款，再对相同识别码的账项抽查。"},{name:"栏外的第七行",subject:"圣光对齐室",voice:"听障旅客阿苇保留了每一张回执。“请告诉我，为什么我读到的通知总比别人短一行？”",prompt:"哪一步丢失了无障碍改道说明？",hero:6,scene:"light",labels:["译审台","投影间","值班记录"],sources:[[0,"口述速记","前台","改道提示由值班员念过，未记录具体措辞。"],[0,"旧模板","第 8 版","第六行后是署名，旧通知没有无障碍通道说明。"],[1,"输入端校验单","投影间 · 稿号 19A","接收七行。两种语言第七行均为“升降梯转入西廊”。与译审件逐行复核一致。"],[1,"投影端回读","街角屏 · 稿号 19A","输出六行。固定窗口最多显示六行，自动翻页关闭。底行停在第六行。"],[2,"门卫记事","西廊","等候者比往日少了一半。有一辆空轮椅停在电梯旁。"],[2,"别处的报修单","北岸屏 · 稿号 19B","两种语言的地名拼写不同。"]],guesses:["译审员删掉了两种语言中的一句","西廊从未开放","显示窗口截去了收到的第七行"],pair:[2,3],answer:2,hint:"校准稿号，查看同一通知在进入和离开投影机时的行数。",result:"19A 在输入端含七行，固定屏只显示六行。缺行发生在投影环节。",caveat:"重排通知，上屏后由实际读者复核末行。"},{name:"夜航的空白",subject:"低空公共平台",voice:"夜班船工带来了一册全是墨点的日志。“他们说二号浮标整夜都没响应。那我儿子看到的灯光又是什么？”",prompt:"采集站的空白能证明那盏灯熄灭吗？",hero:3,scene:"roof",labels:["夜船","灯塔","平台记录"],sources:[[0,"船工之子","未校时的目击","远处有两道蓝光，消失在雾里。我无法分清哪一道离我更近。"],[0,"轮机电表","货船","轮机工作到次日清晨，电表余量 3 格。"],[1,"一号灯塔","巡查簿","一号电池于 01:00 更换，灯罩有旧裂纹。"],[1,"二号浮标自检","本地机械累时器","00:00 至 02:00，独立记录了 120 次每分钟一次的点灯电流，灯罩状态未知。"],[2,"公共数据表","平台公告","二号通道 00:00 至 02:00 均为空白。表格隐藏了设备状态。"],[2,"接收器工单","平台原始机务表","00:00 至 02:00，二号接收器断开做防盐检修。停收期间统计留空。"]],guesses:["整夜没有任何故障","接收中断，浮标本地仍有点灯电流","值班船工关闭了浮标"],pair:[3,5],answer:1,hint:"找本地点灯电流与接收器的独立记录。电流存在不能保证灯罩透光。",result:"同一时段接收器在检修，二号浮标记录到点灯电流。还不能判断海上是否能看到光。",caveat:"空白保留并标注停收，补查灯罩与能见度。"}],Xd=(n=0)=>({id:n,open:[],cites:[],guess:-1,focus:-1,attempts:0,hint:!1,solved:!1,message:""});function Lg(n,e,t){let i=ji[n.id];if(n.solved||!Number.isInteger(t))return!1;switch(e){case"open":if(!i.sources[t])return!1;n.open.includes(t)||n.open.push(t),n.focus=t;break;case"cite":if(!n.open.includes(t))return!1;if(n.cites.includes(t))n.cites=n.cites.filter(s=>s!==t);else if(n.cites.length<2)n.cites.push(t);else return n.message="两处引文已满。先点击一处已引用的记录撤回。",!1;break;case"claim":if(!i.guesses[t])return!1;n.guess=t;break;case"hint":return n.hint=!0,!0;case"submit":if(n.cites.length!==2||n.guess<0)return!1;if(n.attempts++,!i.pair.every(s=>n.cites.includes(s)))return n.message="复核未通过。现有引文缺少相互印证的两份原始记录。请核对对象、版本和时刻。",!1;if(i.answer!==n.guess)return n.message="引文可以相互印证，结论却超出了它们能证明的范围。重新措辞。",!1;n.solved=!0;break;default:return!1}return n.message="",!0}function fl(n=!1){return{hard:n,step:0,cell:n?7:10,phase:0,train:2,west:30,bridge:!1,engine:!0,checked:!1,coordinated:!1,warm:!1,supply:!1,public:!1,stamp:0,commands:[],notes:[],ended:""}}function qd(n){return 1+(n.engine?1:0)+(n.step===5||n.step===10?2:0)}function $p(n){let e=Math.max(0,n.stamp+4-n.step);return[["stop",0,"停下神谕引擎","每步不再额外耗电，回收 3 格",n.engine?"":"引擎已停"],["train",3,"查验南侧车厢","两岗交叉确认，逐列清空",n.train?"":"已全部清空"],["bridge",7,"复核旧桥修订","确认限重，开放西侧步行通道",n.bridge?"旧桥已开放":""],["power",5,"暂停商业线","保留医院和应急通信，补充 7 格",n.supply?"已切换线路":""],["warn",2,"沿线广播","西侧每步可多撤离两组，耗电 1 格",n.coordinated?"已接通沿线":""],["warm",4,"送饭与敲盆引路","恢复候车区士气，额外引导两组",n.warm?"已分饭":n.bridge?n.west===0?"已撤完":"":"等待旧桥复核"],["move",2,"西侧分组过桥","禁带重物，两人一组，每步转移 "+(n.coordinated?7:5)+" 组",n.bridge?n.west?"":"已全部撤离":"先复核旧桥"],["record",6,"公布指令与日志","补齐四区值班回执，开放公众核对",n.public?"日志已公示":n.train?"南车未空":""],["read",1,"判断第二环压力","灯墟复核幅度与压力，保留原读数",n.phase!==1?"只在第一环降载后":n.checked?"已通过复核":e?"还要稳定 "+e*30+" 秒":""],["release",0,"第"+["一","二","三","四"][Math.min(3,n.phase)]+"环降载","按顺序下达指令，回收 1 格",n.engine?"神谕引擎仍在运行":n.train?"南车未空":n.public?n.phase===1&&!n.checked?"待压力复核":n.phase===2&&n.west?"西侧仍有人":"":"先向全城公示"],["hold",1,"保持监视","经过 30 秒，一切设备照常耗能",""]].map(([t,i,s,r,o])=>({id:t,who:i,name:s,desc:r,why:n.ended?"本次演习已结束":o}))}var ml=n=>n.hard?14:17;function jd(n,e){let t=$p(n).find(s=>s.id===e);if(!t||t.why)return!1;n.cell-=qd(n),n.step++;let i=t.name;switch(e){case"stop":n.engine=!1,n.cell+=3;break;case"train":n.train--,i+=n.train?"，仍有一列待查。":"，南侧清空，两名确认人已签字。";break;case"bridge":n.bridge=!0;break;case"power":n.supply=!0,n.cell+=7;break;case"warn":n.coordinated=!0,n.cell--;break;case"warm":n.warm=!0,n.west=Math.max(0,n.west-4);break;case"move":n.west=Math.max(0,n.west-(n.coordinated?14:10)),i+="，尚余 "+n.west+" 人。";break;case"record":n.public=!0;break;case"read":n.checked=!0,i+="，振幅下降，可以执行。";break;case"release":n.phase++,n.cell++,n.phase===1&&(n.stamp=n.step);break}return n.commands.push(e),n.notes.unshift(i),n.cell<0?n.ended="blackout":n.phase===4?n.ended="landed":n.step>=ml(n)&&(n.ended="late"),!0}var Vp=["东环交通","旧区供热","学馆与诊所"],gl=[{title:"开闸试行",who:"旧区锅炉工 · 肖伯",text:"“地暖管埋在街下，大家看不见。机器一停，半条街的热水都要靠烧。”",loss:[9,17,8],policies:[["先修入户阀","旧区供热立刻恢复 12 点。拨出 5 公帑。",[0,12,0],[2,0,0,-5]],["按户错峰","延缓峰值，先为夜班供暖。能源 +7，秩序 −4。",[0,4,0],[0,7,-4,0]]]},{title:"清晨的车票",who:"赶考学生 · 唐宜",text:"“加开一班慢车吧。多停两站，山坡上的孩子才能跟上。”",loss:[18,7,9],policies:[["增开慢车","交通 +13，能源 −7，民心 +4。",[13,0,0],[4,-7,0,0]],["推迟开考","给学生多留一刻钟。学馆 +6，秩序 −3，公帑 +3。",[0,0,6],[0,0,-3,3]]]},{title:"药房的纸条",who:"夜班护士 · 阿珍",text:"“诊所的查询机每晚都排队。有人只是想知道，明天还能不能来换药。”",loss:[7,10,19],policies:[["保留人工窗","学馆与诊所 +10，秩序 +2，公帑 −6。",[0,0,10],[0,0,2,-6]],["让渡商铺配额","学馆与诊所 +7，能源 +6，民心 −4。",[0,0,7],[-4,6,0,0]]]},{title:"大雾封港",who:"摆渡人 · 简叔",text:"“船不靠岸，换班的人可以搭车。可那批新锅炉的零件，夜里该往哪里放？”",loss:[15,14,8],policies:[["租下干库","保护供热零件。供热 +8，公帑 −4，秩序 +3。",[0,8,0],[0,0,3,-4]],["空轨先运货","交通 −6，供热 +11，能源 −3。",[-6,11,0],[0,-3,0,0]]]},{title:"蓝灯节",who:"玻璃摊主 · 梨梨",text:"“少亮一排灯就要少收一成货款。今晚的街市还办不办？”",loss:[8,16,11],policies:[["节庆照常","商税补充公帑 +10，能源 −10，民心 +4。",[0,-4,0],[4,-10,0,10]],["半街熄灯","保留换乘与急诊灯。能源 +5，公帑 +2，民心 −4。",[2,0,4],[-4,5,0,2]]]},{title:"公开复核日",who:"市政书记员 · 柏秋",text:"“让每一笔钱都找得到下一班经手人。有些人还在等我们第一周答应的复查。”",loss:[12,13,14],policies:[["公开原始账册","民心 +7，公帑 −6，占用学馆场地 4 点。",[0,0,-4],[7,0,0,-6]],["街区抽查","秩序 +5，公帑 −2。未被抽到的街区仍可申诉。",[2,2,2],[0,0,5,-2]]]}],Dg=["trust","power","order","credit"];function xl(n){let e=Dg.map(t=>Rt(Math.round(46+(n[t]-50)*.36),32,65));return{week:0,district:[50,50,50],budget:[0,0,0],rule:-1,funds:e,first:[...e],reserve:0,history:[],end:""}}var Yd=n=>Math.max(0,Math.min(9,Math.floor(n.funds[3]/9)+2))+n.reserve,ki=n=>Yd(n)-n.budget.reduce((e,t)=>e+t,0);function Hp(n){if(n.rule<0||n.end)return null;let e=gl[n.week],[t,,i,s]=e.policies[n.rule],r=Yd(n)-ki(n),o=n.district.map((h,f)=>Rt(h-e.loss[f]+Math.min(n.budget[f],3)*5+Math.max(0,n.budget[f]-3)*2+i[f])),a=Math.min(...o),l=Math.min(2,ki(n)),c=[a<30?-9:a>49?4:0,6-r,Math.max(...o)-a>28?-6:2,6-r+Math.max(0,ki(n)-l)],d=n.funds.map((h,f)=>Rt(h+s[f]+c[f])),u=a<15||Math.min(...d)===0?"failed":n.week===5?a>=34&&Math.min(...d)>=20?"ratified":"review":"";return{district:o,choice:t,funds:d,reserve:l,end:u,budget:[...n.budget],week:n.week}}function Kd(n){let e=Hp(n);return!e||ki(n)<0?!1:(n.history.push(e),Object.assign(n,{district:e.district,funds:e.funds,week:n.week+1,reserve:e.reserve,end:e.end,rule:-1,budget:[0,0,0]}),!0)}var Ng=n=>Object.fromEntries(Dg.map((e,t)=>[e,n[t]]));var rn=(n,e,t,i="btn",s=!1)=>`<button data-act="${n}" data-v="${e}" class="${i}" ${["give","take"].includes(n)?'aria-label="'+(n==="take"?"收回":"拨给")+Vp[e]+'一枚魔晶"':""} ${s?"disabled":""}>${t}</button>`,Gp=(n,e)=>`<div class="civic-head"><span class="eyebrow">${he("spark",14)}　${n}</span><h2>${e}</h2></div>`,Zd=(n,e)=>`<div class="liaison">${pn(n)}<div><b>${Bt[n].name}</b><p>${e}</p></div></div>`;function Og(n){let e=n.s.activities,t=e.q,i=ji[t.id],s=i.sources[t.focus];n.stage({scene:i.scene,dim:.43});let r=ji.map((c,d)=>rn("case",d,Lt(d+1)+"　"+c.name+(e.cases.includes(d)?" "+he("check",15):""),d===t.id?"selected":"")).join(""),o=i.labels.map((c,d)=>`<div class="case-shelf"><h4>${c}</h4>
 ${i.sources.map(([u,h,f],p)=>u!==d?"":rn("open",p,`<span>${he(t.cites.includes(p)?"check":t.open.includes(p)?"eye":"book",16)}</span><b>${h}</b><small>${f}</small>`,"paper-slip "+(t.focus===p?"reading ":"")+(t.cites.includes(p)?"picked":""))).join("")}</div>`).join(""),a=`<div class="civic-done">${he("check",32)}<h2>互证成立</h2><p>${i.result}</p><p>${i.caveat}</p>
 <small>已查阅 ${t.open.length} 份 · 复核 ${t.attempts} 次 · 《${i.name}》已入卷</small><div class="actions">
 <button class="btn" data-go="files">到档案馆查看</button>${e.cases.length<4?rn("case",ji.findIndex((c,d)=>!e.cases.includes(d)),"下一份案卷 "+he("arrow"),"btn primary"):'<button class="btn primary" data-go="hub">返回大厅</button>'}
 </div></div>`,l=s?`<div class="exhibit"><small>${s[2]}</small><h3>${s[1]}</h3><p>${s[3]}</p>${rn("cite",t.focus,t.cites.includes(t.focus)?"撤回引文":"列为依据","btn small")}</div>`:Zd(i.hero,"打开左侧或上方的记录。找出两份能互相印证的原件，分别点「列为依据」，再选出一项判断。");return`<section class="civic"><div class="civic-wrap panel"><nav class="case-index">${r}</nav><div class="civic-pair">
 <div>${Gp(i.subject+"　 /　独立调查",i.name)}<p class="testimony">${i.voice}</p>${t.solved?Zd(i.hero,i.hint):o}</div>
 <div class="case-desk">${t.solved?a:`${l}
 <div class="cite-line">依据　${t.cites.length} / 2　${t.cites.map(c=>rn("cite",c,i.sources[c][1]+" ×","cite")).join("")}</div>
 <h3>${i.prompt}</h3><div class="claims">${i.guesses.map((c,d)=>rn("claim",d,`<i>${String.fromCharCode(65+d)}</i>${c}`,d===t.guess?"chosen":"")).join("")}</div>
 ${t.message?`<p class="refuse" role="status">${at(t.message)}</p>`:""}${t.hint?Zd(i.hero,i.hint):""}
 <div class="actions">${rn("hint",0,"请教"+Bt[i.hero].name,"btn ghost",t.hint)}${rn("submit",0,"提交复核 "+he("feather"),"btn primary",t.cites.length!==2||t.guess<0)}</div>`}
 </div></div></div></section>`}function A2(n){return`<svg class="storm-dial" viewBox="0 0 300 165">
 <g fill="none" stroke="#d6bd8b50"><circle cx="150" cy="81" r="78"/><circle cx="150" cy="81" r="73" stroke-dasharray="1 3"/><path d="M150 0v165M0 81h300M10 46h45l20 20M10 123h48l20-20"/></g>
 <path d="M85 54h25V32h8v14h13V21h9v15l10-33 9 32 7-16 8 15v11h10V21l9 20v13h18l-61 90z" fill="#d9bd8240" stroke="#f7d99a"/>
 ${Array.from({length:4},(t,i)=>{let s=n.phase>i?"#8ecab7":i===n.phase?"#ffc67b":"#8ca5c1",r=94-i*14;return`<g stroke="${s}" fill="none" stroke-width="1.5" opacity="${n.phase>i?.46:1}"><ellipse cx="150" cy="${61+i*21}" rx="${r}" ry="22"/><ellipse cx="150" cy="${64+i*21}" rx="${r}" ry="22" stroke-width=".7" stroke-dasharray="2 4"/>
  <path d="M${150+r} ${62+i*21}h${110-r}"/><text x="266" y="${66+i*21}" font-size="12" fill="${s}" stroke="none">${n.phase>i?"✓":Lt(i+1)}</text></g>`}).join("")}<path d="M150 35l15 44-15 47-15-47z" fill="#9fece460" stroke="#9fece4"/>
 <circle cx="150" cy="79" r="6" fill="#ffefac"/></svg>`}function R2(n){return n.engine?"先停下神谕引擎。保留医院和应急线，别让商业回路占用余电。":n.cell<=qd(n)+2&&!n.supply?"余电很低。请余千询切换线路，补回七格。":n.train?"确认南侧两列车厢的每一节都清空，留下双岗记录。":n.public?n.phase?n.bridge?n.west?"西侧乘客两人一组。让人流稳定，保留完整广播。":n.phase===1&&!n.checked?n.step-n.stamp<4?"等足两分钟，可以保持监视。":"灯墟可以复核压力和振幅了。":"逐环下达指令，每次确认一个环的回执。":"去档案馆找旧桥修订。别让重物上桥。":"确认链已经闭合，灰数可以发出第一道指令。":"把降载依据投向全城，等四区回执。"}function Fg(n){let e=n.s.activities,t=e.storm,i=t.ended==="landed";n.stage({scene:i?"roof":"rail",dim:.42});let s=Math.max(0,t.stamp+4-t.step)*30,r=`<div class="storm-meter">
 ${[["剩余步数",ml(t)-t.step],["储能",Math.max(0,t.cell)+" 格"],["南侧待清",t.train+" 列"],["西侧待撤",t.west+" 人"]].map(([c,d])=>`<div><small>${c}</small><b>${d}</b></div>`).join("")}
 </div>`,o=`<div class="actions">${rn("drill","normal","标准 · 17 步","btn small "+(t.hard?"":"primary"))}${rn("drill","hard","强风 · 14 步","btn small "+(t.hard?"primary":""))}</div>`,a=$p(t).filter(c=>!["引擎已停","已全部清空","旧桥已开放","已切换线路","已接通沿线","已分饭","已全部撤离","日志已公示","已通过复核"].includes(c.why)),l=t.ended?`<div class="civic-done">${he(i?"spark":"refresh",38)}<h2>${i?"圣阁抵达低空平台":t.ended==="late"?"调度超时":"备用电耗尽"}</h2>
 <p>${i?"最后一组乘客抵达，四环依次停转。"+(t.warm?"厨房把剩饭盛进了夜班工人的碗。":"候车区还在等一顿热饭。"):t.ended==="late"?"先停引擎，清空南侧，再利用第二环等待的两分钟安排过桥。":"每次指令都要耗电。优先停引擎，留意第六与第十一步的额外损耗，必要时切换商业线。"}</p>
 <small>演习用时 ${t.step*30} 秒　·　${e.best?"最佳 "+e.best*30+" 秒":"可保留主线进度重试"}</small>${o}</div>`:`<div class="storm-warning">${he("bolt")} 本步耗电 ${qd(t)} 格　<span>${t.phase===1?"第二环维稳剩余 "+s+" 秒":"每步经过半分钟"}</span></div>
 <div class="order-list">${a.map(c=>rn("order",c.id,`${pn(c.who)}<div>${c.name}<small>${c.why||c.desc}</small></div>`,"order "+(c.id==="release"?"trigger":""),!!c.why)).join("")}</div>
 <p class="civic-fine">风暴在第 6、11 步额外损耗 2 格。看到余电接近零时，先切换供电。四环全部降载前，超时或电量低于零都将结束演习。</p>`;return`<section class="civic"><div class="civic-wrap panel"><div class="civic-pair storm">
 <div>${Gp("冬至风暴　 /　应急演习","四环降载")}${t.ended?"":o}${A2(t)}${r}
 ${t.ended?"":Zd(t.phase?t.phase===1?1:5:0,R2(t))}
 <div class="oplog">${t.notes.slice(0,3).map((c,d)=>`<p>${Lt(t.step-d)}　${at(c)}</p>`).join("")}</div></div>
 <div>${l}</div></div></div></section>`}var Ug=(n,e)=>n===e?"":`<em class="${n>e?"more":"less"}">${n>e?"+":""}${n-e}</em>`;function Bg(n){let e=n.s.activities.term,t=gl[e.week],i=Hp(e);n.stage({scene:"market",dim:.52});let s=e.end?{ratified:"通过复核",failed:"提前休会",review:"待复审"}[e.end]:t.title,r=`<div class="service-bars">${Vp.map((d,u)=>{let h=e.district[u];return`<div class="service"><div><b>${d}</b>　${h} ${i?Ug(i.district[u],h):""}
  <div class="meter"><i style="width:${h}%"></i></div><small>${t&&!e.end?"本周自然损耗 "+t.loss[u]+" 点":"期末水平"}</small></div>
  ${e.end?"":`<div class="stepper">${rn("take",u,he("minus",15),"qty",!e.budget[u])}${e.budget[u]}${rn("give",u,he("plus",15),"qty",!ki(e))}</div>`}
  </div>`}).join("")}</div>`,o=`<div class="storm-meter">${Object.entries(Ni).map(([d,u],h)=>`<div><small>${he($l[d],14)} ${u}</small><b>${e.funds[h]} ${i?Ug(i.funds[h],e.funds[h]):""}</b></div>`).join("")}</div>`,a=`<details class="term-history" ${n.ui.termHistory??!!e.end?"open":""}><summary>每周议决　·　${e.history.length} / 6</summary>${e.history.map((d,u)=>`<p>${Lt(u+1)}　${at(d.choice)}　·　${d.budget.join(" / ")}</p>`).join("")}</details>`,l=`<div class="civic-done">${he("scale",36)}<h2>${s}</h2><p>${e.end==="ratified"?"三处服务仍在运转，市民代表签下了下一轮预算的复核日期。第一次通过时，收支变化会部分带回主城。":e.end==="failed"?"有一项服务低于 15，或有一项城市资源已经归零。建议优先照顾最弱的服务，减少超额投资。":"六周结束，服务未全部达到 34 点，或有一项城市资源低于 20。请对照记录，调整支出。"}</p>
 <div class="actions">${rn("term",0,"重新任职","btn")}<button class="btn primary" data-go="hub">返回大厅</button></div></div>`,c=e.end?l:`<div class="address"><div class="eyebrow">市民来席　/　${t.who}</div><p>${t.text}</p></div>
 <div class="laws">${t.policies.map(([d,u],h)=>rn("policy",h,`<b>${d} ${h===e.rule?he("check"):""}</b><small>${u}</small>`,h===e.rule?"chosen":"")).join("")}</div>
 <p class="civic-fine">${i?"数字旁为签署后的变化，已算入自然损耗和税收。结转 "+i.reserve+" 枚。":"分配本周魔晶，选一项政策查看完整收支。"} 结算时公共服务低于 15 或城市资源归零将提前休会。</p>
 <div class="actions">${rn("clear",0,"收回分配","btn ghost")}${rn("ratify",0,"签署第 "+(e.week+1)+" 周议程","btn primary",e.rule===-1)}</div>`;return`<section class="civic"><div class="civic-wrap panel"><div class="civic-pair municipal">
  <div>${Gp(e.end?"雾港市政　/　届期报告":"六周任期　/　"+Lt(e.week+1)+" · 06",e.end?"本届收支":t.title)}
  ${o}${e.end?"":`<div class="cash">可拨魔晶 <b>${ki(e)} / ${Yd(e)}</b></div>`}${r}
  ${e.end?"":`<details class="civic-fine term-guide" ${n.ui.termGuide??(e.week===0&&!n.narrow&&!n.short)?"open":""}><summary>任期目标与拨款规则</summary>每处前 3 枚各恢复 5 点，其后每枚只恢复 2 点。每周公帑和能源各入库 6 点，支出按已拨魔晶扣除。剩余最多结转 2 枚，多余入库。服务不均影响秩序，最低一处影响民心。六周后每项服务至少 34，四项资源至少 20。<div>${rn("term",0,"重新任职","underlined")}</div></details>`}
  ${e.history.length?a:""}</div><div>${c}</div>
 </div></div></section>`}var vn=(n,e)=>({at:n,texts:e}),Jn=[{name:"沈女士",role:"长期订户",actor:8,scene:"hall",mail:0,icon:"shield",concern:"她续了九年席位。一次停电时，圣阁替她父亲找到了还有电的病房。她担心改制后紧急病历无处可递。",first:"先说清哪扇门是给病人留的。我愿意等，也不愿把那扇门等没了。",replies:[vn(1,["楼下的店主教了我一段节拍。我让父亲也学了一遍，万一床头的铃坏了呢。","看见分线图上的病房，我才知道那晚电缆离医院有多近。请把这张图一直挂着。","街坊有了联络点。我把值班室的号码交给他们，病历原件还在自己手里。"]),vn(11,["我来周四的复核桌。第一件想问的，是病人离开窗口以后，那份纸还要排多久。","诊所就在家门口。倘若夜里停机，我还是想知道第二处能去哪里。","我能理解先修环。等新额度的时候，给急病留的那一份，可别跟着一起往后排。"])]},{name:"贺师傅",role:"夜班钳工",actor:9,scene:"rail",mail:1,icon:"bolt",concern:"他守夜班，敢在亲眼查过的车厢后面签字。表格再多，也得先给人一张能摊开手的桌子。",first:"要我签名，先让我看见那节车厢。别隔着三层纸就叫我担保。",replies:[vn(3,["修到桥下那家，我才知道原来插头也断了。幸好带班亲自来了一趟。","折页印得好懂。我在等那台没法开机的旧终端，也有人来瞧瞧它。","排班簿上有了接手人。下一班再说“不归我管”，我就能告诉他归谁管。"]),vn(9,["路灯亮起来，我在桥口摊开两张表。雨大，有个人拿外套给我挡了一下。","孩子在厨房那边暖过来了。我把清车回执带在身上，亲手交给另一班。","那两盏手灯一左一右，刚好够我们对着读完车号。两份回执都有名字。"])]},{name:"梨梨",role:"玻璃摊主",actor:10,scene:"market",mail:0,icon:"star",concern:"她喜欢明码标价，眼下却买不起接入端口的新秤。多留一周，她就能先把那架玻璃鱼卖完。",first:"价格写出来挺好。可别今天换了牌子，明天就说旧秤不许用。",replies:[vn(2,["街区检修员说能先替我校一遍旧秤。这一架玻璃鱼就不必急着贱卖了。","公益时段多了一班，我白天就能留在摊上。夜里那一班还有几个空位？","街区的账我看了两遍。旧秤换新那一行，我想自己添一条意见。"]),vn(8,["路线先派人走过一趟，我放心多了。玻璃鱼留着吧，先把人带出去。","我把装玻璃鱼的软布送到厨房去了。少打一个包，总好过有人挨一夜冻。","退款登记排得比我想的快。我那张秤的预付款收据，能否也查查？"])]},{name:"青石",role:"街区灯匠",actor:11,scene:"light",mail:1,icon:"spark",concern:"有人嫌灯暗，有人怕强光。他想让等候的人亲手试灯，再决定亮度与警报的方式。",first:"灯照得见门口，也得让门里的人看得见自己伸出的手。",replies:[vn(4,["口述暂停时，我让那盏灯留着微光。等的人看得见，里面的人也不必忍着刺眼。","极墨说转镜面前会先打招呼。我才发现，这是我装了半辈子灯一直忘了做的事。","“仍在判断”几个字挂上去，窗口外的人不再一看见红光就走。"]),vn(9,["旧桥最末那盏得换。旁边的盲区记号，留到我亲手换完为止。","先让厨房有暖风，我懂。夜里回来的时候，别忘了给带路的人留一截灯芯。","两盏手灯也能相互照应。下次给灯柄添一截绳，扛东西的人更好拿。"])]},{name:"唐宜",role:"译校学生",actor:12,scene:"archive",mail:1,icon:"book",concern:"她曾把“可以”抄成“将会”。她想让普通人知道，究竟哪句话可以拿来当一份承诺。",first:"我总得先想一想，若是写给病中的朋友，我敢不敢用这个动词。",replies:[vn(5,["回执上写“已收”，我在页边提醒自己，它没有说“已核实”。","我能帮忙听磁带。没有开头的句子，我会在抄本上留一道标记。","两份气象表连时间都还没对上。现在翻成“同时”，会差出多远呢？"]),vn(6,["锅炉开了。有人一边喝水一边问我，原来那句话里，“若”该放在哪里。","检修时长写的是“预计”。我在抄三遍之前，先去问过今晚值班的人。","四稿一起挂出去以后，终于有人在页边画出了我漏掉的那两个字。"])]},{name:"简叔",role:"摆渡人",actor:13,scene:"roof",mail:0,icon:"moon",concern:"夜船来去全凭两岸的灯号。他保留面具挡风，也提醒别人，不要替戴面具的人猜立场。",first:"一盏灯熄了，我还能问问对岸。要是两头都等同一条命令，船就得在江心打转。",replies:[vn(7,["船到岸就交班。总算有人愿意在圣阁的调度簿上也写一个到岸的时辰。","街区多了观察席，我愿从水上替他们认一认桥脚。别的地方，我不敢说。","两本记录，记得分开放。我的两本船簿，一本在船上，一本在岸上。"]),vn(10,["我在渡口也报了一次平安。有人连夜跑来问，面具下面是不是他等的人。","贺师傅要的那截管件我能运。先说好，夜里靠岸得有人接缆。","你们念完记录，渡头才松了一口气。那两分钟的河水，我一直记得。"])]},{name:"许先生",role:"遇难者家属",actor:14,scene:"rail",icon:"clock",concern:"父亲没能坐完那趟空轨。他要知道哪一天做过检修。这个问题在三个雨季里，一直被抄成了另一个问题。",first:"父亲的表停在九点十四分。我的问题能不能从那一天接着问下去？",replies:[vn(0,["两串编号我抄在伞柄上了。下回雨再大，纸淋湿了，我也能找回这件事。","复核员把下次见面的日子写好了。大概是我这三年来，最想收到的一张日历。","我把自己的声音听了一遍。我确实说过，“只核对检修日期”。谢谢你录下来。"]),vn(5,["调阅函发出去的那天，我给父亲的表上了一回弦。还没有走，不过我会等。","我在家里翻出两盘旧磁带。辨认得出来的声音，我会一个一个标给你看。","桥上的风要和海面上的风分开看。我不懂气象，但我知道两只表也会有时差。"])]},{name:"阿苇",role:"夜校生与旅客",actor:15,scene:"rail",mail:0,icon:"map",concern:"她每天搭末班车回家。积水里的路灯分成两条，站直了看不见。她想让画图的人也蹲下来一次。",first:"我妹妹说，好看的路灯照进水里，走近了就不知道该往哪边去。",replies:[vn(3,["修好旧机器以后，妹妹能和我一起读说明了。不过，第一行还是读了三遍。","我在试读桌前画了一扇门。妹妹指着门说，这回她知道去哪儿问了。","排班簿上有值夜的名字。放学后经过，我能去问问倒影里的那条路吗？"]),vn(11,["星期四我带妹妹来。让她亲手把站台画在纸上，你们就知道那两条光有多像。","街边第一次有我妹妹够得到的终端。她把第一份申请留给了车站的路灯。","环先修好也对。下个月核对新配额时，能不能把站台的照明也算进去？"])]}];function Jd(n){return typeof n=="string"&&Jn.find(e=>n.includes(e.name))||null}function Qd(n,e){return n.replies.filter(t=>t.at<e.length).map(t=>({at:t.at,text:t.texts[e[t.at]]}))}var eu={hall:["一张病历，两条队伍","我父亲的旧牌和邻居刚领的纸条，哪个先递上去？值夜的说今晚只够开一道窗。",[["派一名医士在队前分诊","他让我把旧牌翻过来，背面正好能记体温。邻居的孩子今晚先看。",{trust:3,credit:-2}],["按登记次序叫号，另备急救铃","父亲把铃推到队伍中间。他说，谁够得着谁拉。明天记得问问守铃的人。",{order:2,power:-1}]]],rail:["还差一张桌子","车已经发走，一张车底检查单给雨泡散了。我有三个人可以问，可总得有人接下一班。",[["让下一班晚开三分钟，逐人核实","把晚点原因一块儿挂上去吧。旅客站在雨里，也有权知道自己为什么等。",{order:3,trust:-1}],["请交班员留下，另付夜班钱","先给他一条干毛巾。等字迹能辨认了，重抄那份还请钉在原纸旁。",{trust:2,credit:-2}]]],kin:["停下的怀表","我把表拨回九点十四分，放到他们桌上。他们说，走不动的表，不能证明列车是几点停的。那它还能留下吗？",[["作为遗物单独登记，原件交还家属","这上头有他手上的汗渍。登记之后，麻烦给我一张收条，别让下一个人又来要表。",{trust:2,credit:-1}],["申请独立校时，先注明无法定时","我愿意等师傅来。打开表盖的时候，请喊我在旁边看着。",{order:2,power:-1}]]],traveler:["雨里有两条路","我妹妹看见两条蓝线，指着积水问我哪条是出口。明早又要下雨了，带路的人先站在哪里？",[["值班员守在积水边，带走末班旅客","我把路线图留给他。别照我站着的高度看，要再低一些。",{trust:2,credit:-1}],["临时封一处水洼，开一条亮灯的绕行线","路长了一截。能把灯调低一点吗？湿地反出来的光，还是会把真路盖住。",{order:2,power:-2}]]],market:["称一尾鱼","要不你也拎拎看？玻璃鱼怕摔，我把木屑也放进了秤盘。明码标价这第一笔，究竟该怎么算？",[["给街口添一座公秤，包装分计","挂在背风面吧。长街的穿堂风，能让秤多跳一格。",{order:2,credit:-2}],["先用旧秤，买卖双方一起归零","好，我把木屑用的纸袋换成透明的，客人也好看清楚。要复秤的话，摊主得多等一会儿。",{trust:2,order:-1}]]],light:["门上的那片光","灯亮的时候，一位客人在门外站了很久。他说没听见开门，另一位却捂着耳朵。你会怎么改？",[["门边装一条会震动的扶手","等我磨圆棱角。扶着它的手，有的得在这扇门前停很久。",{trust:3,power:-2}],["留一名引导员，让等候者先试提示音","我试过站在他们的位置了。换班的时候，一定要说清哪一边已经试过。",{order:2,credit:-1}]]],archive:["未盖章的动词","旧通告贴出去了。勘误被我攥在手里。今天有人凭第一版跑了三站路，我该先把哪一份给他看？",[["两份并排，标出改动的时刻","我去拿细线，把两张纸缝在一处。免得风一吹，又只剩一句保证。",{order:3,credit:-1}],["先替他办回程，再当面读勘误","他把车票收下了，问我明天还在不在。我答应了他，这回我把“会”字圈了起来。",{trust:3,credit:-2}]]],roof:["最末一班船","潮水再退半尺就靠不了岸。桥那头还有人往这儿跑。要是等，我就得借一点升降台的电。",[["点亮泊位灯，让最后一船等一等","有人朝灯挥了一下手。他说不是要过河，他跑来给夜班带饭。过会儿你也分一碗。",{trust:2,power:-2}],["准时离港，派人带路去夜宿点","那人把饭盒交给了带路的。我记下了他的名字，明早靠岸就把盒子还给他。",{power:2,credit:-1}]]]},tu=n=>n==="rail"?["rail","kin","traveler"]:[n],vl=n=>n==="kin"?Jn[6]:n==="traveler"?Jn[7]:Jn.find(e=>e.scene===n&&Number.isInteger(e.actor));function jr(n,e){return[0,1].find(t=>n.evidence.some(i=>i.id==="visit-"+e+"-"+t))??-1}var Wp=n=>Object.keys(eu).filter(e=>jr(n,e)>=0).length;function zg(n,e,t){if(!eu[e]||![0,1].includes(t)||jr(n.s,e)>=0)return!1;let i=vl(e),[s,r,o]=eu[e],[a,l,c]=o[t];return n.evidence({id:"visit-"+e+"-"+t,title:s,source:tn[i.scene]+" · "+i.name,text:i.name+"　"+r+`

书记　`+a+`。

`+i.name+"　"+l})?(n.note(s,"在"+tn[i.scene]+"答复"+i.name+"，"+a+"。","走访"),n.remember(n.s.hero,"听到"+i.name+"的请求后，你决定"+a+"。",1),n.change(c),n.sound("bell"),!0):!1}function $g(n,e){let t=vl(e),i=tu(t.scene),[s,r,o]=eu[e],a=jr(n.s,e),l=n.narrow&&!n.short,c=Qd(t,n.s.story.history).at(-1);return n.stage({scene:t.scene,hero:t.actor,x:l?.5:.274,y:l?.294:.57,scale:l?.536:1.07,action:a===-1?"speak":"agree",face:a===-1?"":"smile",dim:.12}),`<div class="visit-screen"><section class="visit">
  <div class="visit-lead"><span class="eyebrow">${he(t.icon,16)}　${tn[t.scene]}　/　街访</span><button class="round" aria-label="返回街区" data-act="goodbye">${he("close")}</button></div>
  ${i.length>1?`<nav class="visit-tabs">${i.map(d=>`<button class="btn small ${d===e?"primary":"ghost"}" data-act="contact" data-v="${d}">${vl(d).name}${jr(n.s,d)>=0?he("check",13):""}</button>`).join("")}</nav>`:""}
  <h2>${s}</h2><h3>${t.name} <small>　${t.role}</small></h3>
  ${c?`<p class="visit-reminder">${at(c.text)}</p>`:""}
  <p>${r}</p>
  ${a<0?`<div class="visit-options">${o.map(([d,,u],h)=>`<button data-act="answer" data-v="${h}"><span>${d}</span><small>${Object.entries(u).map(([f,p])=>Ni[f]+" "+(p>0?"+":"")+p).join("　")}</small></button>`).join("")}</div>`:`<p class="visit-said">书记　·　${o[a][0]}。</p><p>${o[a][1]}</p>
  <div class="actions"><button class="btn ghost" data-go="files">查看记录</button><button class="btn primary" data-act="goodbye">回到街区 ${he("arrow")}</button></div>`}
  </section></div>`}var C2=["议会厅","东环站","玻璃市集","对齐室","档案馆","低空平台"];function nu(n){return n.ui.walk??={x:Jt.spawn[0],z:Jt.spawn[1],yaw:0,turn:Jt.yaw,drag:!1,fast:!1,vx:0,vz:0,near:-1,aim:-1,read:-1}}function Vg(n){let e=n.s.activities,t=e.place,i=nu(n),s=i.read<0?null:Ys[t][i.read],r=tu(t),o=r.includes(i.contact)?i.contact:t;if(i.talk)return $g(n,o);let a=!n.visual.supported,l=vl(o),c=`<button class="btn walk-speak" data-act="talk">${he("people")} ${r.length>1?"乘客与职工　"+r.filter(d=>jr(n.s,d)>=0).length+"/3":l.name+(jr(n.s,t)>=0?" · 已访":"")}</button>`;return n.stage({scene:t,hero:n.s.hero,action:"idle",explore:!a,resident:l.actor,walk:i,seen:e.seen,dim:s?.5:0}),`<div class="walker">
 <div class="walk-touch"></div>
 <div class="walk-head"><strong>${he("map")} ${tn[t]}</strong><small>市民来信　${e.seen.length} / 12</small></div>
 <div class="walk-places">${Jo.map((d,u)=>`<button data-act="travel" data-v="${d}" aria-pressed="${d===t}">${C2[u]}<small>${[0,1].filter(h=>e.seen.includes(On(d,h))).length}/2</small></button>`).join("")}</div>
 ${a?`<div class="walk-commands flat">${c}${Ys[t].map(([d],u)=>`<button class="btn primary" data-act="read" data-v="${u}">${d}</button>`).join("")}</div>`:`<div class="walk-pad" aria-label="移动"><i></i></div>
 <div class="walk-commands">${c}<button class="btn primary" data-act="inspect">${he("compass")} 寻路</button>
 <button class="btn" data-act="run" aria-pressed="${i.fast}">${i.fast?"步行":"跑步"}</button></div>
 <p class="walk-tip">${n.narrow||n.short?"左侧摇杆移动，拖动画面转向":"W A S D 移动　·　Shift 跑动　·　拖动转向　·　E 查阅"}</p>`}
 ${s?`<div class="letter-screen"><section class="letter"><div class="eyebrow">${tn[t]}　 /　市民来信 </div><h2>${s[0]}</h2><p>${s[2]}</p><div class="author">—— ${s[1]}</div><div class="actions"><button class="btn" data-go="files">查看档案</button><button class="btn primary" data-act="fold">合起信纸 ${he("check")}</button></div></section></div>`:""}
 </div>`}function Xp(n,e){let t=nu(n),i=n.s.activities,s=i.place,r=On(s,e);if(Ys[s]?.[e]){if(t.read=e,t.aim=-1,!i.seen.includes(r)){i.seen.push(r);let[o,a,l]=Ys[s][e];n.evidence({id:r,title:o,source:a,text:l}),n.note(o,a+"在"+tn[s]+"留下了来信。","走访"),n.remember(n.s.hero,"一起在"+tn[s]+"读到《"+o+"》。",1),i.seen.length===12&&n.change({trust:5}),n.sound("bell")}n.refresh()}}function Hg(n,e,t){let i=nu(n),s=n.s.activities;if(e==="travel"&&Jo.includes(t))s.place=t,delete n.ui.walk,n.refresh();else if(e==="talk")i.talk=!0,i.aim=-1,n.refresh();else if(e==="contact"&&i.talk&&tu(s.place).includes(t))i.contact=t,n.refresh();else if(e==="answer"&&i.talk){if(zg(n,i.contact||s.place,Number(t))){n.refresh();let r=document.querySelector(".visit");r&&(r.scrollTop=r.scrollHeight)}}else if(e==="goodbye")i.talk=!1,n.refresh();else if(e==="fold")i.read=-1,n.refresh();else if(e==="read")Xp(n,+t);else if(e==="run")i.fast=!i.fast,n.refresh();else if(e==="inspect"){if(i.aim>=0){i.aim=-1;return}if(i.near>=0&&(!s.seen.includes(On(s.place,i.near))||[0,1].every(o=>s.seen.includes(On(s.place,o))))){Xp(n,i.near);return}let r=[0,1].find(o=>!s.seen.includes(On(s.place,o)));i.aim=r??(i.x<0?1:0)}}function Gg(n,e){let t=nu(n),i=n.s.activities,s=e.querySelector(".walk-pad"),r=e.querySelector(".walk-touch"),o=e.querySelector('[data-act="inspect"]');if(!s||t.read>=0)return;let a=new Set,l=0,c=0,d=0,u=()=>{l=c=0,a.clear(),t.vx=0,t.vz=0,t.dash=!1,s.firstElementChild.style.transform=""},h=()=>{t.vx=l+Number(a.has("KeyD")||a.has("ArrowRight"))-Number(a.has("KeyA")||a.has("ArrowLeft")),t.vz=c+Number(a.has("KeyS")||a.has("ArrowDown"))-Number(a.has("KeyW")||a.has("ArrowUp")),t.dash=a.has("ShiftLeft")||a.has("ShiftRight"),(t.vx||t.vz)&&(t.aim=-1)},f=m=>{if(document.querySelector("#overlay").hidden){if(m.code==="KeyE"&&m.type==="keydown"&&!m.repeat){Xp(n,t.near);return}/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(m.code)&&(m.type==="keydown"?a.add(m.code):a.delete(m.code),h(),m.preventDefault())}};document.addEventListener("keydown",f),document.addEventListener("keyup",f),window.addEventListener("blur",u),s.onpointerdown=m=>{s.setPointerCapture(m.pointerId),s.onpointermove(m)},s.onpointermove=m=>{if(!s.hasPointerCapture(m.pointerId))return;let _=s.getBoundingClientRect(),y=m.clientX-_.x-_.width/2,v=m.clientY-_.y-_.height/2,A=Math.max(32,Math.hypot(y,v));l=y/A,c=v/A,s.firstElementChild.style.transform=`translate(${l*30}px,${c*30}px)`,h()},s.onlostpointercapture=u,r.onpointerdown=m=>{d=m.clientX,r.setPointerCapture(m.pointerId)},r.onpointermove=m=>{r.hasPointerCapture(m.pointerId)&&(t.yaw-=(m.clientX-d)*.007,d=m.clientX)};let p="",x=()=>{let m=t.aim>=0?"停止寻路":t.near<0?"寻路":i.seen.includes(On(i.place,t.near))?i.seen.includes(On(i.place,1-t.near))?"重读来信":"寻找下一封":"查阅来信";p!==m&&(o.innerHTML=he(t.near>=0?"book":"compass")+" "+m,p=m)},g=setInterval(x,120);return x(),()=>{u(),clearInterval(g),document.removeEventListener("keydown",f),document.removeEventListener("keyup",f),window.removeEventListener("blur",u)}}function Wg(n){delete n.ui.walk}var Xg=()=>({q:Xd(),cases:[],storm:fl(),best:0,term:null,passed:!1,place:"hall",seen:[]}),Js=(n,e)=>Number.isInteger(n)&&n>=0&&n<=e,iu=(n,e,t)=>Array.isArray(n)&&n.length<=e&&n.every(t)&&new Set(n).size===n.length,su=n=>typeof n=="boolean";function I2(n){if(!su(n.hard)||!Array.isArray(n.commands)||n.commands.length>ml(n))return!1;let e=fl(n.hard);return n.commands.every(t=>jd(e,t))?Object.keys(e).every(t=>JSON.stringify(n[t])===JSON.stringify(e[t])):!1}var yl=(n,e,t=100)=>Array.isArray(n)&&n.length===e&&n.every(i=>Js(i,t));function P2(n){if(n===null)return!0;if(!Js(n.week,6)||!yl(n.first,4)||!yl(n.funds,4)||!yl(n.district,3)||!Js(n.reserve,2)||!yl(n.budget,3,11)||![-1,0,1].includes(n.rule)||!Array.isArray(n.history)||n.history.length!==n.week||!["","ratified","review","failed"].includes(n.end)||n.week===6&&!n.end||ki(n)<0||n.first.some(t=>t<32||t>65))return!1;let e=xl({trust:50,power:50,order:50,credit:50});e.first=e.funds=n.first.slice();for(let t of n.history){if(e.end||!yl(t.budget,3,11)||(e.budget=t.budget.slice(),e.rule=gl[e.week].policies.findIndex(([s])=>s===t.choice),!Kd(e)))return!1;let i=e.history.at(-1);if(!Object.keys(i).every(s=>JSON.stringify(i[s])===JSON.stringify(t[s])))return!1}return["week","district","reserve","funds","end"].every(t=>JSON.stringify(e[t])===JSON.stringify(n[t]))&&(!n.end||n.rule===-1&&n.budget.every(t=>t===0))}function qg(n){try{let e=n.q;return e.solved&&(!n.cases.includes(e.id)||!ji[e.id].pair.every(t=>e.cites.includes(t))||e.guess!==ji[e.id].answer||!e.attempts)?!1:Js(e.id,3)&&iu(e.open,6,t=>Js(t,5))&&iu(e.cites,2,t=>e.open.includes(t))&&(e.focus===-1||e.open.includes(e.focus))&&[-1,0,1,2].includes(e.guess)&&su(e.hint)&&su(e.solved)&&Js(e.attempts,99999)&&typeof e.message=="string"&&e.message.length<220&&iu(n.cases,4,t=>Js(t,3))&&I2(n.storm)&&Js(n.best,17)&&su(n.passed)&&P2(n.term)&&Jo.includes(n.place)&&iu(n.seen,12,t=>Jo.some(i=>[0,1].some(s=>t===On(i,s))))}catch{return!1}}function ru(n){let e=n.activities;return[{title:"奥庭调查",text:"独立案卷已复核 "+e.cases.length+" / 4。每案需要两份互证的原件。",done:e.cases.length===4,route:"investigate"},{title:"圣阁危机",text:e.best?"四环安全降载，最快用时 "+e.best*30+" 秒。":"把西侧三十人和南侧两列车安全送离。",done:!!e.best,route:"crisis"},{title:"雾港治理",text:e.passed?"六周预算已通过复核。":"分拨经费，守住三处公共服务。",done:e.passed,route:"govern"},{title:"隔街应答",text:"已走访圣光合唱团成员 "+Wp(n)+" / 8。空轨站有三位，其他街区各一位。",done:Wp(n)===8,route:"walk"},{title:"沿街听闻",text:"市民来信已入卷 "+e.seen.length+" / 12。",done:e.seen.length===12,route:"walk"}]}function L2(n){switch(n.route){case"walk":return Vg(n);case"investigate":return Og(n);case"crisis":return Fg(n);case"govern":return n.s.activities.term??=xl(n.s.city),Bg(n)}}function qp(n,e,t,i){let s=()=>{e(),n.refresh()};i?n.confirm(t,"这项活动的当前进度会重新计算。已入卷的记录和主线选择不受影响。",s,"继续"):s()}function D2(n,e,t){let i=n.s.activities,s=i.q;if(e==="case")return qp(n,()=>i.q=Xd(t),"切换案卷？",!s.solved&&s.open.length);if(s.solved)return;let r=Lg(s,e,t);if(r&&e==="submit"){let o=ji[s.id];n.sound("yes"),i.cases.includes(s.id)||(i.cases.push(s.id),n.evidence({id:"proof-"+s.id,title:o.name,text:o.result+`

依据　`+o.pair.map(a=>o.sources[a][1]).join("、")+`
批注　`+o.caveat,source:"奥庭复核 · "+o.subject}),n.note(o.name,o.result,"调查"),n.remember(o.hero,"我们一起核对过《"+o.name+"》的两份原件。",3),n.change({trust:2,order:1}))}else r||n.sound("no");n.refresh()}function N2(n,e,t){let i=n.s.activities,s=i.storm;if(e==="drill")return qp(n,()=>i.storm=fl(t==="hard"),"重新开始演习？",s.step&&!s.ended);jd(s,t)&&(s.ended==="landed"?(i.best||(n.remember(1,"第一环停下以后，书记等到了我的压力复核。",4),n.evidence({id:"storm",title:"四环降载演习报告",source:"应急调度室 · 演习",text:"第一环经确认后降载。第二环至少维稳两分钟，西侧三十人分组过桥，第三、第四环依次降载。总用时 "+s.step*30+" 秒。"}),n.change({order:3,power:2,trust:s.warm?4:1})),i.best=Math.min(i.best||99,s.step),n.note("演习完成","总计 "+s.step*30+" 秒，余电 "+s.cell+" 格。"+(s.warm?"等候者领到了饭。":"临时厨房还未开放。"),"危机"),n.sound("yes")):s.ended?n.sound("no"):n.sound(t==="warm"?"bowl":t==="release"?"bell":"card"),n.refresh())}function U2(n,e,t){let i=n.s.activities,s=i.term;if(e==="term")return qp(n,()=>{delete n.ui.termHistory,delete n.ui.termGuide,i.term=xl(n.s.city)},"重新任职？",s.week&&!s.end);if(s.end)return;let r=+t;if(e==="give"&&ki(s)>0&&s.budget[r]++,e==="take"&&s.budget[r]>0&&s.budget[r]--,e==="policy"&&(s.rule=r),e==="clear"&&(s.budget=[0,0,0]),e==="ratify"&&Kd(s)&&(delete n.ui.termGuide,delete n.ui.termHistory,n.sound("bell"),s.end)){let o=s.end==="ratified";n.note("六周议程 · "+(o?"通过":s.end==="review"?"待复审":"提前休会"),"公共服务水平 "+s.district.join(" / ")+"。政策记录　"+s.history.map(a=>a.choice).join("、")+"。","治理"),!i.passed&&o&&(i.passed=!0,n.change(Ng(s.funds.map((a,l)=>Math.round((a-s.first[l])/4)))),n.remember(5,"和你一起算到第六周。下轮预算仍要给维护留下位置。",4),n.evidence({id:"town",title:"雾港六周预算",source:"市民代表会",text:s.history.map((a,l)=>"第 "+(l+1)+" 周　"+a.choice+"。分配 "+a.budget.join(" / ")+"。").join(`
`)}))}n.refresh(),e==="ratify"&&(document.querySelector("#view").scrollTop=0)}function jp(n,e,t){if(n.route==="walk")return Hg(n,e,t);if(n.route==="investigate")return D2(n,e,+t);if(n.route==="crisis")return N2(n,e,t);if(n.route==="govern")return U2(n,e,t)}function O2(n,e){if(n.route==="walk")return Gg(n,e);if(n.route==="govern")for(let[t,i]of[[".term-guide","termGuide"],[".term-history","termHistory"]]){let s=e.querySelector(t);s&&(s.ontoggle=()=>{s.isConnected&&(n.ui[i]=s.open)})}}function F2(n){n.route==="walk"&&Wg(n)}var Mu={};ur(Mu,{act:()=>VS,init:()=>$x,leave:()=>WS,mount:()=>GS,render:()=>OS,valid:()=>Hx});var Fn=["灰数","灯墟","狂燧","极墨","蔚湛思","余千询","智乐美","宛暗慧"],Yp=[2,4,6,8,10,12],Yr=["初识","推敲","深思"],ui=["红方","黑方"],hi=["执行官","参议员"],au={classic:"经典对议",custom:"自定义议会",endless:"无尽议会",online:"多人议会",replay:"观战与复盘"},pi={plain:["纯净议事","按原花色和点数裁定。起手四张，每次暗扣一至两张。"],court:["除尊","J、Q、K 均视作对应颜色的王，计零点，也参与翻转。"],pass:["空覆","每席三次机会不出牌。双方都空覆时各得一分，本轮不补牌。"],snatch:["同夺","双方有同花色或同有效点数的牌，就弃掉全体余牌。补不满时交换总分并结束。"],die:["引骰","每席可掷骰三次，每次占一张牌位。头两掷决定颜色和花色，第三掷翻倍计点。"],coin:["转币","每席可用三次。钱币占一张牌位，不参与均点，按一张王翻转胜方。"],binary:["求同","非王牌只看奇偶，奇数计一点，偶数计零点。"],tide:["积变","每逢偶数轮切换所有牌色。非王牌点数加轮数后取除以 13 的余数。"]},Rn={ask:["互问","轮流问一句，允许虚张声势。质疑会公开双方整手牌，猜对得一分，猜错对方得一分。"],show:["明察","每轮各亮至少一张新手牌，没有新牌时可重亮。全亮额外得一分。"],again:["连辩","红席可要求再暗扣一手，分别裁定。每席三次，第二手不计牌注。"],bet:["牌注","另押零至两张手牌，不参与均点。首手胜者加得双方总押牌数。"],invest:["增益投资","可放弃一次收益换一次投资。2 次均点加一，4 次胜分加一，6 次可从弃牌取牌两轮。8 次且全桌投资总数不超过轮数时胜出。"],link:["共联","红席每局可发动三次。公开顶牌，红黑依次可弃同花色或同原点牌。"],browse:["共览","两色均点相等时明置牌库，各自暗选补牌。选中同一张时双方各得一分并弃掉冲突牌，重选。"],gift:["巧礼","己方均点不低于当前轮数，或不高于自己的余牌张数，另得一分。"],color:["调色","原点数与本轮轮数奇偶不同时翻转牌色。"],invert:["反述","轮次和原点数分别满足选定的奇偶条件时，有效点数变为相反数。"],return:["回归","每四轮洗回弃牌。达到目标议点或轮次上限时结算。"]},Cn=[["底牌交易","双方随机交换等量手牌。","每席随机交一张手牌给下家。"],["临界宣告","同时公开各自最高或最低的牌。","只向下家展示一张最高或最低的牌。"],["换位思考","抽两种原点数，互换计分值。"],["物极必反","本轮只出现一种颜色且分出胜负时，再反转胜负一次。"],["局部微操","按奇偶反向加减一点，王仍为零。"],["定向调节","抽定一种牌类换走，补牌后不重复检查。","抽定一种花色换走，补牌后不重复检查。"],["互通有无","公开双方一项手牌统计。","公开各席开轮时的红牌数量。"],["低位妥协","改为向下取整或由小均点获胜。","合议点改为向下取整，大者仍胜。"],["风云突变","交换阵营、混合重发或临时增加一项扩展。","混合重发所有手牌，身份和积分照旧。"]],ta=[["原谱","只看最高与最低点的平均，向上取整。"],["同音共鸣","同色非王牌原点数有重复时，该色合议点加一。"],["独奏返场","某色仅亮出一张牌且这张牌不是王，该色合议点加一。"]],As=[["互认同盟","结盟后互相告知当前阵营。密议期内承诺不倒戈，违约会影响关系。"],["交换线索","提出以自己一张手牌换看对方一张，双方同意才展示，牌仍留在手中。"],["约定留力","约定本轮首手最多扣一张牌。毁约会损害双方关系。"]],Kp={learn:["初访圣阁","三轮纯净议事，适合第一次上桌。"],debate:["真伪之间","五轮互问。敢不敢为一句回答亮出整手牌？"],circles:["风华合韵","六席，两种职业，秘密阵营与九项提案。"]};function fi(n="learn"){return{n:n==="circles"?6:2,rounds:n==="learn"?3:n==="debate"?5:6,level:n==="learn"?0:1,base:"plain",extras:n==="debate"?["ask"]:[],policy:-1,target:12,roundParity:1,cardParity:1,variant:0,reveal:3}}var Oe=(n,e,t)=>Number.isInteger(n)&&n>=e&&n<=t,Rs=n=>!!n&&typeof n=="object"&&!Array.isArray(n);function Qs(n){return Rs(n)&&Object.keys(n).length===Object.keys(fi()).length&&Yp.includes(n.n)&&Oe(n.rounds,1,16)&&Oe(n.level,0,2)&&typeof n.base=="string"&&Object.hasOwn(pi,n.base)&&Array.isArray(n.extras)&&n.extras.length<=Object.keys(Rn).length&&n.extras.every(e=>typeof e=="string"&&Object.hasOwn(Rn,e))&&new Set(n.extras).size===n.extras.length&&Oe(n.policy,-2,8)&&Oe(n.target,1,50)&&Oe(n.roundParity,0,1)&&Oe(n.cardParity,0,1)&&Oe(n.variant,0,2)&&Oe(n.reveal,0,16)}function na(n){return n.n>2?"风华合韵 · "+n.n+" 席 · "+ta[n.variant][0]:[pi[n.base][0],...n.extras.map(e=>Rn[e][0]),n.policy===-2?"随机方针":Cn[n.policy]?.[0]].filter(Boolean).join(" · ")}var bl=[["灯塔值守","优先保留余牌，用单牌赢下一手。"],["边界答卷","在互问质疑中得分，或履行一次留力约定。"],["叫醒全城","扣出两张，或在合韵中参与提案。"],["四束光","让红黑两色同场出现，并且己方胜出。"],["分饭时间","与其他人达成约定，或促成一次平局。"],["共同公约","达成约定，或使自己的提案通过。"],["校订条目","如实回答、交换线索或请人复核一份档案证据。"],["失落的页码","在第二轮或之后取胜，或取得交换线索。"]],lu=[["观测镜","下一桌每轮开局，查看对方一张随机手牌。"],["热饭一碗","花费三分恢复一点士气，至多三点。"],["复核令","下一桌每轮可要求重发自己的全部手牌一次。"],["协作札","下一桌对手更愿意接受约定，开局好感提高二十五点。"]];function cu(n){let e=fi("learn");e.rounds=3+Math.min(2,Math.floor((n-1)/4)),e.level=Math.min(2,Math.floor(n/3));let t=["plain","plain","court","die","coin","pass","snatch","binary","tide"];return e.base=t[(n-1)%t.length],n>1&&e.extras.push(["ask","show","bet","color","again","gift","invert","link","browse"][(n-2)%9]),n>5&&(e.policy=(n+Math.floor(n/9)*5)%9),e}function un(n,e=40){return typeof n=="string"?Array.from(n.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g," ").replace(/\s+/g," ").trim()).slice(0,e).join(""):""}function Zp(n,e,t,i=[]){let s=Fn.map((o,a)=>a).filter(o=>o!==e&&o!==t),r=[e,t,...s];return Array.from({length:n},(o,a)=>{let l=r[a%8];return{hero:l,name:i[a]??Fn[l]+(a>7?"·代席":""),robot:a>=Math.max(1,i.length)}})}var B2=["♥","♦","♠","♣"],z2=["王","A","2","3","4","5","6","7","8","9","10","J","Q","K"],pt=n=>n%54>=52?0:n%54%13+1,Yi=n=>Math.floor(n%54/13),Ii=n=>n%54<26||n%54===52?0:1,Jp=n=>B2[Yi(n)]??"✦",Qp=n=>z2[pt(n)],Mt=n=>pt(n)?Jp(n)+Qp(n):n%54===52?"大王":"小王",Kr=(n,e)=>pt(n)===pt(e)||Yi(n)<4&&Yi(n)===Yi(e),ia=(n,e,t)=>n.n===2&&(n.extras.includes(t)||e.temporary===t);function kn(n,e,t,i){let s=pt(n),r=e.n===2,o=Ii(n);if(r&&e.base==="tide"&&t%4>=2&&(o^=1),ia(e,i,"color")&&s%2!==t%2&&(o^=1),!s||r&&e.base==="court"&&s>10)return{id:n,color:o,point:0,joker:!0};let l=s;r&&e.base==="binary"&&(l%=2),r&&e.base==="tide"&&(l=(s+t)%13);let c=i.swap;return c&&c.includes(l)&&(l=c[0]+c[1]-l),i.delta&&(l+=(s%2===0?1:-1)*i.delta),ia(e,i,"invert")&&t%2===e.roundParity&&s%2===e.cardParity&&(l=-l),{id:n,color:o,point:l,joker:!1}}function Ki(n,e,t={},i=[0,0]){let s=e.n>2,r=[[],[]];for(let p of n)(p.color===0||p.color===1)&&r[p.color].push(p);let o=t.floor?Math.floor:Math.ceil,a=[],l=r.map((p,x)=>{if(!p.length)return a.push("无牌"),0;let g=p.map(M=>M.point),m=g.reduce((M,R)=>M+R,0),_=p.length,y=i[x]??0;if(s){m=Math.max(...g)+Math.min(...g),_=2;let M=p.filter(R=>!R.joker).map(R=>pt(R.id));e.variant===1&&new Set(M).size<M.length&&y++,e.variant===2&&M.length===1&&p.length===1&&y++}let v=o(m/_)+y,A=s?`(${Math.min(...g)}+${Math.max(...g)})`:String(m);return a.push(`${A}÷${_}${y?" 再加 "+y:""}得 ${v}`),v}),c=r.some(p=>!p.length),d=-1;!s&&c&&r[0].length!==r[1].length?d=r[0].length?0:1:l[0]!==l[1]&&(d=+(l[0]<l[1]!=!!t.low));let u=!s&&d>=0&&n.filter(p=>p.joker).length%2===1;u&&(d^=1);let h=!!t.reverse&&c&&d>=0;h&&(d^=1);let f=["红 "+a[0]+"　黑 "+a[1],t.floor?"向下取整":"向上取整",c&&!s&&d>=0?"单色优先":t.low?"取小值":"",u?"奇数王翻转":"",h?"单色再反转":""].filter(Boolean).join(" · ");return{red:l[0],black:l[1],win:d,joker:u,reverse:h,formula:f}}function jg(n,e,t,i){return Array.isArray(n)&&n.length>=t&&n.length<=i&&n.length===new Set(n).size&&n.every(s=>Number.isInteger(s)&&e.includes(s))}function Ne(n,e,t="",i="",s=!1){return`<button type="button" data-act="co-${n}" data-v="${t}" class="btn ${i}"${s?" disabled":""}>${e}</button>`}var tf=(n,e)=>n.map(([t,i])=>`<option value="${t}" ${String(t)===String(e)?"selected":""}>${i}</option>`).join(""),Zi=(n,e,t,i)=>`<label class="co-field"><span>${e}</span><select name="${n}">${tf(t,i)}</select></label>`,ef=n=>n.map((e,t)=>[t,Array.isArray(e)?e[0]:e]),$2=n=>n?"disabled":"",_l=n=>n?"true":"false";function V2(n){let e=n%54>=52?0:n%54%13+1,t=e===0||e>10;return`<svg class="co-inlay" viewBox="0 0 100 144" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">
    <path d="M31 9h12l7 5 7-5h24l10 11v12M9 111v12l10 12h24l7-5 7 5h12M7 54l5 18-5 18m86-36-5 18 5 18"/>
    <path d="M50 32 83 72l-33 40-33-40z" fill="#ecd9ae" fill-opacity=".23"/>
    <circle cx="50" cy="72" r="30"/><circle cx="50" cy="72" r="23" opacity=".56"/>
    ${Array.from({length:12},(s,r)=>'<path d="M50 45v'+(r%3?"3":"5")+'" transform="rotate('+r*30+' 50 72)"/>').join("")}
    <path d="M18 72 14 69l-4 3 4 3zM82 72l4-3 4 3-4 3zM50 106l4 7-4 7-4-7z" fill="currentColor"/>
    ${t?'<path d="M39 26l6 4 5-9 5 9 6-4-3 10H42zm4 13h14" stroke-width="1.6" fill="#e8cf9e"/>':'<path d="m50 22 4 8-4 8-4-8zm-8 9h-5m21 0h5" fill="currentColor"/>'}
  </svg>`}function du(n,{selected:e=!1,clickable:t=!1,tiny:i=!1,marked:s="",focus:r=!1}={}){let o=n%54,a=o>=52?o===52?"大":"小":Qp(n),l=Jp(n),c=o>=52?"王":l,d=t?"button":"span";return`<${d} class="co-card ${Ii(n)?"co-black":"co-red"} ${i?"co-tiny":""} ${r?"co-focus":""}"
    ${t?`type="button" data-act="co-card" data-v="${n}" aria-pressed="${_l(e)}"`:""}
    aria-label="${Mt(n)}" title="${Mt(n)}">
    ${i?"":V2(n)}<span class="co-rank">${a}<small>${l}</small></span><span class="co-sigil">${c}</span>
    <span class="co-rank co-foot">${a}<small>${l}</small></span>
    ${s?`<span class="co-note">${s}</span>`:""}
  </${d}>`}function er(n,e,t=""){return`<div class="co-callout"><span class="co-gem"></span><div>
    <span class="eyebrow">${n.esc(n.cast[e].title)}</span>
    <h2>${Fn[e]}</h2>${t?`<p>${t}</p>`:""}</div></div>`}function Yg(n,e,t){return`<div class="co-sub"><span>选择对席</span><strong>${Fn[t]}</strong></div>
    <div class="co-rivals">${Fn.map((i,s)=>s===e?"":`<button type="button" data-act="co-rival" data-v="${s}" aria-pressed="${_l(s===t)}">${n.portrait(s)}<span>${i}</span></button>`).join("")}</div>`}function Kg(n,e=!1){let t=n.n>2;return`<form id="co-rules" class="co-config">
    <div class="co-fields">
    ${Zi("n","席位",Yp.map(i=>[i,i===2?"双席对议":i+" 席合韵"]),n.n)}
    ${Zi("rounds","议程",Array.from({length:16},(i,s)=>[s+1,s+1+" 轮"]),n.rounds)}
    ${Zi("level","对手",ef(Yr),n.level)}
    </div>
    ${t?`<div class="co-fields co-fill">
      ${Zi("variant","合议变奏",ef(ta),n.variant)}
      ${Zi("reveal","分数公开",Array.from({length:17},(i,s)=>[s,s?"每 "+s+" 轮":"只在终局"]),n.reveal)}
      </div><div class="co-tip">${ta[n.variant][1]}各席暗持两张牌。隐藏身份，争取同阵营或同职业的伙伴。</div>`:`<div class="co-fields co-fill">
      ${Zi("base","基础规则",Object.entries(pi).map(([i,s])=>[i,s[0]]),n.base)}
      ${Zi("policy","开轮方针",[[-1,"不启用"],[-2,"每轮随机"],...ef(Cn)],n.policy)}
    </div>
    <p class="co-tip">${pi[n.base][1]} ${Cn[n.policy]?.[1]??""}</p>
    <details class="co-fold" ${n.extras.length&&!e?"open":""}><summary>组合扩展<span>已选 ${n.extras.length} / 11</span></summary>
    <div class="co-extra">${Object.entries(Rn).map(([i,[s,r]])=>`<label title="${r}"><input type="checkbox" name="extras" value="${i}" ${n.extras.includes(i)?"checked":""}><span>${s}</span></label>`).join("")}</div>
    ${n.extras.map(i=>`<p class="co-mini"><b>${Rn[i][0]}</b>　${Rn[i][1]}</p>`).join("")}
    ${n.extras.includes("return")?Zi("target","回归目标",Array.from({length:50},(i,s)=>[s+1,s+1+" 议点"]),n.target):""}
    ${n.extras.includes("invert")?`<div class="co-fields co-fill">${Zi("roundParity","反述轮次",[[1,"奇数轮"],[0,"偶数轮"]],n.roundParity)}${Zi("cardParity","反述牌面",[[1,"奇数点"],[0,"偶数点"]],n.cardParity)}</div>`:""}
    </details>`}
    ${e?'<p class="co-mini">两位真人就可开局，空位由议员补齐。开始后不再增加玩家。</p>':""}
  </form>`}function H2(n){return`<div class="co-sub"><span>对席策略</span><div class="co-seg">${Yr.map((e,t)=>`<button type="button" aria-pressed="${_l(n===t)}" data-act="co-level" data-v="${t}">${e}</button>`).join("")}</div></div>`}function G2(n,e,t){let i=n.s.hero,s=fi(t.type),r=["三轮","五轮","六人"];return`<div class="co-stagecopy">${er(n,t.rival,n.esc(n.cast[t.rival].goal||""))}</div>
    <section class="co-sheet">
      <div class="co-kicker">${n.icon("cards")} 第 ${e.total+1} 次议事</div>
      <h1>落座，听见彼此</h1>
      <p class="co-lead">你将以<strong>${Fn[i]}</strong>的身份出席。${s.n===2?"你先执红。对手打出的红牌，也会计入你的均点。":"你只知道自己的阵营。与谁结盟，由你决定。"}</p>
      <div class="co-presets">${Object.entries(Kp).map(([o,[a,l]],c)=>`<button type="button" data-act="co-kind" data-v="${o}" aria-pressed="${_l(t.type===o)}">
          <i>0${c+1}</i><span><strong>${a}</strong><small>${l}</small></span><em>${r[c]}</em></button>`).join("")}</div>
      ${Yg(n,i,t.rival)}
      ${H2(t.level)}
      <div class="co-row co-cta">${Ne("modal",n.icon("book")+" 牌规","guide","ghost")}
      ${Ne("start","开始议事 "+n.icon("arrow"),"","primary")}</div>
    </section>`}function W2(n,e){return`<div class="co-stagecopy">${er(n,e.rival,"自选对席 · "+Yr[e.config.level])}</div>
    <section class="co-sheet">
      <div class="co-kicker">${n.icon("scale")} 制定议事规则</div><h1>拟一份新章程</h1>
      <div class="co-row">${Object.entries(Kp).map(([t,[i]])=>Ne("preset",i,t,"small ghost")).join("")}</div>
      ${Kg(e.config)}
      ${Yg(n,n.s.hero,e.rival)}
      <div class="co-row co-cta">${Ne("modal","详查牌规","guide","ghost")}${Ne("start","依此开局 "+n.icon("arrow"),"","primary")}</div>
    </section>`}var nf=n=>`<span class="co-hearts" aria-label="士气 ${n} 点">${"◆".repeat(n)}<em>${"◇".repeat(3-n)}</em></span>`;function X2(n,e,t){let i=e.run,s=cu(i.step),r=i.choose&&i.hp>0;return`<div class="co-stagecopy">${er(n,t.rival,"此席目标 · "+bl[t.rival][0])}</div>
    <section class="co-sheet">
    <div class="co-kicker">${n.icon("star")} 最高连席 ${e.best} 桌</div>
    <h1>${i.hp?r?"休整片刻":"第 "+i.step+" 桌":"长夜已尽"}</h1>
    <div class="co-sub">士气 ${nf(i.hp)}<strong>已积 ${i.points} 分</strong></div>
    <p class="co-lead">${i.hp?"胜得五分，平得两分，完成委托另得一分。输一桌扣一点士气，士气归零时结束。每桌后选择一项补给。":"三点士气已经用尽。可在复盘中翻阅历次会谈。"}</p>
    ${r?`<div class="co-presets">${lu.map(([o,a],l)=>`<button type="button" data-act="co-boon" data-v="${l}" ${$2(l===1&&(i.hp===3||i.points<3))}><i>0${l+1}</i><span><strong>${o}</strong><small>${a}</small></span></button>`).join("")}</div>`:i.hp?`<div class="co-paper"><div class="co-kicker">预告 · ${s.rounds} 轮 · ${Yr[s.level]}</div>
        <h3>${na(s)}</h3><p>${pi[s.base][1]}</p>
        ${s.extras.map(o=>`<p>${Rn[o][1]}</p>`).join("")}${s.policy>=0?`<p>${Cn[s.policy][1]}</p>`:""}
        ${i.boon>=0?`<p>${lu[i.boon][0]}　${lu[i.boon][1]}</p>`:""}
      </div>`:""}
    <div class="co-row co-cta">${Ne("modal","查看牌规","guide","ghost")}
    ${i.hp?r?"":Ne("start","入席 "+n.icon("arrow"),"","primary"):Ne("reset-run","再入长夜","","primary")}</div>
    </section>`}function Zg(n,e,t){return n.stage({scene:"hall",hero:t.rival,x:n.narrow?.75:.28,y:n.narrow?.418:.57,scale:n.narrow?1.04:1.36,angle:.16,action:"idle",dim:.08}),`<div class="co-wrap co-setup">${n.route==="custom"?W2(n,t):n.route==="endless"?X2(n,e,t):G2(n,e,t)}</div>`}function Jg(n,e,t){return n.stage({scene:"hall",hero:n.s.hero,x:n.narrow?.75:.28,y:n.narrow?.418:.57,scale:n.narrow?1.04:1.26,angle:.16,dim:.1}),`<div class="co-wrap co-setup">
    <div class="co-stagecopy">${er(n,n.s.hero,"本机议员 · "+n.esc(n.cast[n.s.hero].prop||""))}</div>
    <section class="co-sheet">
      <div class="co-kicker">${n.icon("people")} 多人议会</div><h1>邀友同席</h1>
      <p class="co-lead">在同一台电脑的不同浏览器，或同一局域网的设备上议事。每间房独立发牌，只显示本席手牌。</p>
      ${t.message?`<p class="co-alert" role="status">${n.esc(t.message)}</p>`:""}
      ${t.saved?`<div class="co-row">${Ne("resume-net","返回 "+n.esc(t.saved)+" 号房","","primary")}${Ne("forget-net","取消续接","","ghost")}</div>`:""}
      <label class="co-field">本席称呼<input id="co-nick" maxlength="12" autocomplete="off" placeholder="输入昵称" value="${n.esc(e.name)}"></label>
      <div class="co-seg co-long">${["新建议会","凭码入席","申请观战"].map((i,s)=>`<button type="button" data-act="co-nettab" data-v="${s}" aria-pressed="${_l(e.netTab===s)}">${i}</button>`).join("")}</div>
      ${e.netTab?`<label class="co-field">房间号<input id="co-code" inputmode="text" maxlength="6" placeholder="六位房间号" value="${n.esc(e.code)}" autocapitalize="characters" autocomplete="off"></label>`:Kg(e.config,!0)}
      <div class="co-row co-cta">${Ne("modal","同网说明","network","ghost")}${Ne("connect",t.busy?"正在连接…":["创建房间","申请席位","申请观战"][e.netTab],"","primary",t.busy||!t.supported)}</div>
    </section></div>`}function Qg(n,e){let t=e.room;return n.stage({scene:"hall",hero:n.s.hero,x:n.narrow?.75:.28,y:n.narrow?.418:.57,scale:n.narrow?1.04:1.25,angle:.16,dim:.1}),`<div class="co-wrap co-setup"><div class="co-stagecopy">${er(n,n.s.hero)}</div>
    <section class="co-sheet"><div class="co-kicker">${n.icon("people")} ${t.role==="pending"?"等待观战许可":"同席邀请"}</div>
    <h1 class="co-code">${n.esc(t.id)}</h1>
    ${e.message?`<p class="co-alert" role="status">${n.esc(e.message)}</p>`:""}
    ${t.role==="pending"?"<p>房主同意后，才能看到公开牌局。</p>":`<p class="co-lead">${na(t.cfg)} · ${t.cfg.rounds} 轮</p>
      <div class="co-row">${Ne("copy-code","复制房号","","small")}${Ne("modal","连接帮助","network","small ghost")}</div>
      ${t.owner&&!e.status?.lan?'<p class="co-tip">当前仅本机可加入。请在另一浏览器打开同一地址，或使用局域网版邀请其他设备。</p>':""}
      <div class="co-sub"><strong>已入席 ${t.members.length} / ${t.cfg.n}</strong><span>观战 ${t.guests}</span></div>
      ${t.members.map((i,s)=>`<div class="co-member">${n.portrait(i.hero)}<div><b>${n.esc(i.name)}</b><small>${Fn[i.hero]} · ${s===t.host?"房主":"议员"}</small></div><em>${i.connected?"在席":"重连中"}</em></div>`).join("")}
      ${sf(n,t)}
      ${t.owner?(t.watchers||[]).map(i=>`<div class="co-request"><span>${n.esc(i.name)} 正在观战</span>${Ne("revoke","移出",i.key,"small ghost")}</div>`).join(""):""}
      <p class="co-mini">两位真人均在线后，房主可以开始。空位由议员补齐。每项操作限 120 秒，超时后由议员代办一次，席位仍归你。</p>`}
      <div class="co-row co-cta">${Ne("disconnect","退出房间","","ghost")}
      ${t.owner?Ne("begin-net","开始议事","","primary",t.members.length<2||t.members.some(i=>!i.connected)||e.busy):""}</div>
    </section></div>`}function sf(n,e){return(e.pending||[]).map(t=>`<div class="co-request"><span>${n.esc(t.name)} 请求观战</span>${Ne("approve","同意",t.key,"small")}${Ne("deny","拒绝",t.key,"small ghost")}</div>`).join("")}var ex={show:"明察",ask:"询问手牌",answer:"回应问询",challenge:"核验回答",commit:"暗扣",plan:"密议",ballot:"表决",boost:"请求连辩",encore:"连辩",stake:"牌注",invest:"增益投资",link:"公开顶牌",drop:"共联",recover:"回收弃牌",browse:"共览",review:"议程确认",done:"终局"},Zr={joker:"你有大王或小王吗？",face:"你手里有 J、Q 或 K 吗？",...Object.fromEntries([1,2,3,4].flatMap(n=>[["red"+n,"你恰有 "+n+" 张红牌吗？"],["black"+n,"你恰有 "+n+" 张黑牌吗？"]])),...Object.fromEntries(Array.from({length:10},(n,e)=>["value"+(e+1),"你有原点数为 "+(e+1)+" 的牌吗？"]))};function tr(n,e){return n==="joker"?e.some(t=>pt(t)===0):n==="face"?e.some(t=>pt(t)>10):n.startsWith("value")?e.some(t=>pt(t)===Number(n.slice(5))):e.filter(t=>Ii(t)===Number(n.startsWith("black"))).length===Number(n.at(-1))}var St=(n,e,t)=>t?{key:n,label:e,note:t}:{key:n,label:e},wl=(n,e)=>({key:n,label:e,min:0,max:0}),yn=(n,e,t,i="none",s=0,r=0,o=[])=>({title:n,hint:e,actions:t,pool:i,min:s,max:r,values:o}),q2=St("next","进入下一轮");function rf(n,e){if(!n.waiting.includes(e))return null;let t=n.players[e],i=n.issue,s=n.cfg.n>2,r=t.hand,o=c=>ia(n.cfg,n.effect,c),a=t.side===0?"红":"黑",l=ui[t.side]+(s?" · "+hi[t.job]:"");switch(n.phase){case"show":return yn("选择公开牌","至少亮一张金边新牌，没有金边时可任选。亮出全部手牌可得一分。",[St("show","亮出所选")],"hand",1,r.length);case"ask":return yn("问一句，探探虚实","可问对席一次。对方能说谎，你也可以要求双方公开手牌核验。",[St("skip","跳过本次提问"),...Object.entries(Zr).map(([c,d])=>St(c,d))]);case"answer":return yn("请作答",Zr[i.key]+"　可以虚张声势。被对方识破，对方得一分。",[St("yes","是"),St("no","否")]);case"challenge":return yn("相信这句回答吗？",Zr[i.key]+"　对方答「"+(i.claim?"是":"否")+"」。质疑即双方亮牌，识破谎言得一分，否则对方得一分。",[St("trust","暂且相信"),St("check","质疑，双方亮牌")]);case"plan":{let c=l+"。"+(t.nextPlan>0&&t.nextPlan<=n.round&&n.round<n.cfg.rounds?"提案若中选便消耗本职机会。方针下轮生效。":"本轮不能提案。")+(t.changed?"已经变更过身份。":"倒戈或易职全局合计一次。"),d=[St("keep","保留立场")];return t.changed||d.push(St("defect","倒戈至"+ui[1-t.side]),St("switch","易职为"+hi[1-t.job])),t.nextPlan>0&&t.nextPlan<=n.round&&n.round<n.cfg.rounds&&d.push(...Cn.map(([u,h,f],p)=>St("plan"+p,u,f||h))),yn("立场与提案",c,d)}case"ballot":{let[c,d,u]=Cn[n.motion.plan];return yn("表决 · "+c,(u||d)+"　"+hi[n.motion.role]+"提出。"+(n.motion.role===0?"反对票过半才通过。":"反对票不超过一半即通过。"),[St("yes","赞成"),St("no","反对"),St("abstain","弃权")])}case"commit":case"encore":{if(s)return yn("全席暗扣",l+"。打出一张，或本轮不扣。按牌色分组，每色只取最高和最低点计算均值。王计 0 点，不翻转。",[St("play","暗扣"),wl("pass","不扣")],"hand",1,1);let c=Math.min(2,r.length),d=[St("play",n.phase==="encore"?"再扣一手":"暗扣")],u=["pass","die","coin"].includes(n.cfg.base)&&t.uses>0&&n.phase==="commit";u&&d.push({key:"special",label:pi[n.cfg.base][0]+" × "+t.uses,min:0,max:n.cfg.base==="pass"?0:1}),n.phase==="commit"&&t.boon===2&&!t.rerolled&&n.deck.length>=r.length&&d.push(wl("redraw","复核令 · 重发"));let h=n.effect.low?"本轮取较小均点，留意低牌。":"己色大牌可以抬高均点，对方颜色的小牌可以拉低对方均点。";return yn(n.phase==="encore"?"连辩 · 再议一手":"选牌暗扣","你执"+a+"。"+h+(u?" "+pi[n.cfg.base][1]:"")+(o("bet")?" 暗扣后还可押牌。":""),d,"hand",1,c)}case"boost":return yn("是否再议一手？","执红席还可发动 "+t.encores+" 次。双方各用余牌再扣一手，两手独立结算。",[St("again","发动连辩"),St("skip","就此揭示")]);case"stake":return yn("再押几张？","双方的牌注都加给首手胜者，押牌不计入均点。",[St("bet","确认牌注"),wl("skip","不押")],"hand",1,Math.min(2,r.length));case"invest":{let c=n.income[0];return yn("收下议点，还是投资？",c.reason+" 得 "+c.amount+" 点。已投资 "+t.investment+" 次。"+Rn.invest[1],[St("take","收下 "+c.amount+" 议点"),St("invest","放弃收益并投资一次")])}case"link":return yn("共联 · 要揭开顶牌吗？","你还可发动 "+t.links+" 次。双方依次可弃掉同花色或同点的牌。",[St("link","揭开顶牌"),St("skip","保留机会")]);case"drop":return yn("共联 · "+Mt(n.top),"金边标出同花色或同原点数的牌。可弃一张，没有金边时请选「不弃」。",[St("discard","弃一张"),wl("skip","不弃")],"hand",1,1);case"recover":return yn("从弃牌里回收","可回收一至两张弃牌，跳过不消耗次数。剩余 "+t.recovers+" 次。",[St("take","回收所选"),wl("skip","跳过")],"discard",1,Math.min(2,4-r.length,n.discard.length),n.discard.slice());case"browse":{let c=Math.min(4-r.length,n.deck.length);return yn("共览 · 暗选补牌","选够 "+c+" 张。若与他人选择冲突，双方各得一点，弃掉冲突牌后重选。",[St("take","收下所选")],"pile",c,c,n.deck.slice().sort((d,u)=>d-u))}case"review":return yn("轮末确认","全体确认后进入下一轮。",[q2]);default:return null}}function tx(n,e,t){if(!t||typeof t!="object"||Array.isArray(t))return!1;let i=rf(n,e);if(!i||typeof t.key!="string")return!1;let s=i.actions.find(a=>a.key===t.key);if(!s)return!1;let r=t.cards,o=i.pool==="hand"?n.players[e].hand:i.values;if(!jg(r,o,s.min??i.min,s.max??i.max)||n.phase==="drop"&&r.length&&!Kr(r[0],n.top))return!1;if(n.phase==="show"){let a=n.players[e].seen;if(o.some(l=>!a.includes(l))&&r.every(l=>a.includes(l)))return!1}return!0}var j2=n=>["show","ask","answer","challenge","plan","ballot","commit"].includes(n);function Bn(n,e){return j2(n.phase)?!["plan","commit"].includes(n.phase)||n.waiting.includes(e):!1}function sa(n,e=-1,t=!1){let i=Oe(e,0,n.cfg.n-1)?e:-1,s=n.players[i],r=n.phase==="done",o=n.cfg.n===2,a={cfg:n.cfg,round:n.round,me:i,phase:n.phase,title:ex[n.phase],tick:n.tick,remaining:n.deck.length,effect:n.effect,empty:n.empty,waiting:n.waiting,reason:n.reason,winners:n.winners,voice:n.voice,lines:n.lines,history:n.history,current:n.hands.length?{hands:n.hands,lines:n.lines}:null,seats:n.players.map((l,c)=>({name:l.name,hero:l.hero,robot:l.robot,score:o||r||i===c?l.score:l.shownScore,side:o||r||i===c?l.side:null,job:r||i===c?l.job:null,investment:l.investment,open:l.public}))};return n.proof&&(a.proof={...n.proof}),n.phase==="ballot"&&(a.motion={plan:n.motion.plan,role:n.motion.role}),(n.phase==="answer"||n.phase==="challenge")&&(a.issue={...n.issue}),n.phase==="drop"&&(a.top=n.top),n.phase==="invest"&&(a.income={...n.income[0]}),s&&(a.prompt=rf(n,i),a.mine={hand:s.hand,known:s.known,seen:s.seen,side:s.side,job:s.job,done:s.done,changed:s.changed,power:s.nextPlan>0&&s.nextPlan<=n.round&&n.round<n.cfg.rounds,mail:s.mail,spy:s.spy,allies:s.allies,canOffer:Bn(n,i)&&!s.sent,partners:s.partners,requests:Bn(n,i)?s.requests.filter(l=>Bn(n,l.from)):[],pledged:s.pledged,rapport:s.rapport,claims:s.claims,citations:i===0&&!s.cited&&Bn(n,i)?n.evidence:[],alternatives:r||n.phase==="review"?s.alternatives:[]}),t?a:structuredClone(a)}function Ml(n,e){if(n.phase!=="done")return null;let t=n.history.concat([{round:n.round,hands:n.hands,lines:n.lines,scores:n.players.map(i=>i.score)}]);return structuredClone({label:e,names:n.players.map(i=>i.name),heroes:n.players.map(i=>i.hero),winners:n.winners,frames:t,reason:n.reason})}var of=n=>n===0||n===1?`<strong class="co-team co-team${n}">${ui[n]}</strong>`:"",Y2=n=>n?"disabled":"",nx=n=>n==null?"暗":n+" 点",nr=(n,e)=>e.map(t=>`<p>${n.esc(t)}</p>`).join(""),K2=(n,e)=>{let t=kn(e,n.cfg,n.round,n.effect);return t.color!==Ii(e)||t.point!==pt(e)||e%54<52&&t.joker?(t.color===0?"红":"黑")+(t.joker?"王":t.point):""};function ix(n,e,t,i,s,r){return`<div class="co-seat ${t===i?"co-mine":""} ${s?"co-current":""} ${r?"co-major":""}">
    ${n.portrait(e.hero)}
    <div class="co-seatname"><b>${n.esc(e.name)}${t===i?" · 你":""}</b>
    <small>${e.side!=null?of(e.side):t+1+" 号席"}
      ${e.job!=null?hi[e.job]:e.robot?" 议员":""}</small></div>
    <span class="co-points">${nx(e.score)}${e.investment?`<small>投 ${e.investment}</small>`:""}</span>
  </div>`}function Z2(n,e){let t=e.cfg.n===2,i=e.seats.map((o,a)=>ix(n,o,a,e.me,e.waiting.includes(a),t)),s=e.seats.length>6?e.seats.length/2:e.seats.length,r=`<div class="co-medal"><small>议程</small><b>${e.round}<span> / ${e.cfg.rounds}</span></b></div>`;return t?`<div class="co-duo">${i[0]}${r}${i[1]}</div>`:`<div class="co-group"><div class="co-sub"><strong>第 ${e.round} / ${e.cfg.rounds} 轮</strong>
      <span>全体空轮 ${e.empty} / 4</span>${Ne("modal","席位全览","seats","small ghost")}</div>
      <div class="co-strip" style="--columns:${s};--seats:${e.seats.length}">${i.join("")}</div></div>`}function J2(n,e,t,i){let s=i?.pool,r=e.mine,o=r?.hand||[];if(!s&&!o.length)return"";let a=s==="pile"||s==="discard"?i.values:o,l=i?.min??0,c=i?.max??0,d=t.cards.length&&["commit","encore"].includes(e.phase)?Ki(t.cards.map(x=>kn(x,e.cfg,e.round,e.effect)),e.cfg,e.effect,e.cfg.n===2?[0,1].map(x=>Number(e.seats.some(g=>g.side===x&&g.investment>=2))):[0,0]):null,u=s==="pile"?"公开牌库":s==="discard"?"弃牌堆":"你的手牌",h=c?`<small>已选 ${t.cards.length} / ${c}</small>`:"",f=r.hand.filter(x=>!r.seen.includes(x)),p=x=>e.phase==="show"?f.includes(x):e.phase==="drop"?Kr(x,e.top):!1;return`<div class="co-rack">
    <div class="co-racktop"><span>${u}　${h}</span>
      ${o.length&&s!=="pile"&&s!=="discard"?`<small>${of(r.side)} ${r.job==null?"":hi[r.job]}</small>`:""}
    </div>
    <div class="co-hand ${a.length>5?"co-many":""}">${a.map(x=>du(x,{selected:t.cards.includes(x),clickable:!!c,tiny:a.length>5||!c,marked:K2(e,x),focus:p(x)})).join("")}</div>
    ${c&&!t.cards.length&&l>0&&!t.tip?`<span class="co-whisper">${l===c?"点选 "+l+" 张":"点选 "+l+" 至 "+c+" 张"}</span>`:""}
    ${d?`<span class="co-whisper">本手暂计　<strong class="co-team0">红 ${d.red}</strong>　<strong class="co-team1">黑 ${d.black}</strong>${d.joker?" · 含翻转":""}　对席未揭</span>`:""}
  </div>`}function Q2(n,e,t){let i=e.prompt;if(!i)return e.me<0?`<div class="co-hold">${n.icon("eye")} 观战席只展示公开行动。请等待下一次揭示。</div>`:`<div class="co-hold">${n.icon("clock")} 等候 ${e.waiting.filter(r=>!e.seats[r].robot).map(r=>n.esc(e.seats[r].name)).join("、")} 完成操作</div>`;let s=i.actions.map(({key:r,label:o,note:a,min:l,max:c},d)=>{let u=t.cards.length,h=u>=(l??i.min??0)&&u<=(c??i.max??0);return h&&e.phase==="show"&&e.mine.hand.some(f=>!e.mine.seen.includes(f))&&(h=t.cards.some(f=>!e.mine.seen.includes(f))),h&&e.phase==="drop"&&u&&(h=Kr(t.cards[0],e.top)),i.actions.length>5||a?`<button class="co-option" type="button" data-act="co-move" data-v="${r}" ${Y2(!h||t.busy)}>
      <span>${n.esc(o)}</span>${a?`<small>${n.esc(a)}</small>`:""}${n.icon("right",15)}</button>`:Ne("move",n.esc(o),r,d===0?"primary":"ghost",!h||t.busy)}).join("");return`<div class="co-actions ${i.actions.length>5?"co-scrollopts":""}">${s}</div>`}function uu(n,e,t){return e?.hands?.length?`<div class="co-reveal">${e.hands.map((i,s)=>`<div class="co-breakdown">
      <div class="co-sub"><b>${s?"连辩":"揭牌"} · ${i.win<0?"平局":ui[i.win]+"胜"}</b>
        <span><strong class="co-team0">红 ${i.red}</strong>　<strong class="co-team1">黑 ${i.black}</strong></span></div>
      <div class="co-openrows ${i.rows.length>2?"co-openmulti":""}">
        ${i.rows.map((r,o)=>`<div class="co-openrow">
          <small>${n.esc(t[o])}</small><div>${r.cards.map(a=>du(a,{tiny:!0})).join("")}
          ${r.virtual?`<span class="co-stamp">${n.esc(r.virtual)}</span>`:""}
          ${r.cards.length||r.virtual?"":'<span class="co-stamp">不扣</span>'}</div>
          ${r.wager?.length?`<small>押 ${r.wager.map(Mt).join(" ")}</small>`:""}
        </div>`).join("")}
      </div>
      <p class="co-mini">${n.esc(i.formula)}</p>
    </div>`).join("")}</div>`:""}function eS(n,e,t,i){let s=e.prompt,r=e.phase==="review"||e.phase==="done",o=e.seats.map(d=>d.name),a=e.me>=0,l=e.proof?(e.proof.success?"质疑成功":"质疑失败")+"<br>双方公开":"已公开",c=!e.current&&e.seats.some(d=>d.open.length)?e.seats.filter(d=>d.open.length).map(d=>n.esc(d.name)+"　"+d.open.map(Mt).join("　")).join("<br>"):"";return`<section class="co-console">
    <div class="co-deckline"><span>${n.icon("cards",16)} 余牌 ${e.remaining}${i?.until?'<small title="操作倒计时，超时后由议员代办一次" id="co-clock"></small>':""}</span>
      <span>${n.esc(e.effect.text||na(e.cfg))}</span></div>
    ${r?`<h2>${e.phase==="done"?a?e.winners.includes(e.me)?e.winners.length===e.cfg.n?"共同胜出":"你赢得了议会":"议席落定":"终局":"第 "+e.round+" 轮记录"}</h2>
      ${e.reason?`<p class="co-lead">${n.esc(e.reason)}</p>`:""}
      ${e.phase==="done"?`<p class="co-mini">胜席　${e.winners.map(d=>n.esc(o[d])).join("、")}</p>`:""}
      ${uu(n,e.current,o)}
      ${tS(n,e)}
      <div class="co-lines">${nr(n,(e.current?.lines||e.lines).filter(d=>d!==e.reason&&!d.startsWith("揭示 ·")&&!d.startsWith("连辩 ·")))}</div>`:`<div class="co-sub"><h2>${n.esc(s?.title||e.title)}</h2>
        ${a&&s&&!["review","next"].includes(e.phase)?Ne("aid","听建议","","small ghost"):""}</div>
        <p class="co-lead">${n.esc(s?.hint||(a?"你的操作已提交，可以查看席间记录。":"切换到议程记录，可以查看已经公开的发言和裁定。"))}</p>
        ${e.current?.hands?.length?uu(n,e.current,o):""}
        ${e.lines.length?`<div class="co-recent">${nr(n,e.lines.slice(-2))}</div>`:""}
        ${c?`<div class="co-disclosed"><small>${l}</small><span>${c}</span></div>`:""}
        ${e.mine?.spy?.length?`<p class="co-tip">${n.esc(e.mine.spy.at(-1))}</p>`:""}
        ${a?J2(n,e,t,s):""}`}
    ${t.tip&&!r?`<div class="co-tip" role="status">${n.icon("spark",16)} ${n.esc(t.tip)}</div>`:""}
    ${e.phase==="done"?nS(n,e):Q2(n,e,t)}
  </section>`}function tS(n,e){let t=e.mine?.alternatives;if(!t?.length)return"";let i=t.filter(s=>s.outcome===1).length;return`<details class="co-fold co-whatif">
    <summary>换一手试算<span>${t.length} 种出法，${i} 种占优</span></summary>
    <p class="co-mini">固定对席已公开的牌，复用当轮方针和手牌，只比较第一手胜负。试算不会修改已结算的议点。</p>
    <div class="co-outcomes">${t.map(s=>`<div class="${s.actual?"co-actual":""}">
      <span>${s.cards.map(Mt).join(" ")}${s.actual?" · 原手":""}</span>
      <span>红 ${s.red}　黑 ${s.black}</span>
      <b>${s.outcome>0?"胜":s.outcome<0?"负":"平"}</b>
    </div>`).join("")}</div>
  </details>`}function nS(n,e){return n.route==="online"?`<div class="co-row co-cta">
    ${Ne("disconnect","离席","","ghost")}
    ${Ne("save-online",e.me<0?"收藏本局":"存入复盘","","primary")}</div>`:`<div class="co-row co-cta">${Ne("replay-last","复盘本局","","ghost")}
    ${Ne("end-local",n.route==="endless"?"长夜结算 "+n.icon("arrow"):"返回议事厅","","primary")}</div>`}function sx(n,e,t,i){let s=e.voice?.seat??(e.me===1?0:1),r=e.seats[s].hero,o=e.phase==="done",a=e.winners?.includes(s),l=o?a?"victory":"defeat":e.voice?.action||"idle",c=l==="victory"||l==="agree"?"smile":l==="defeat"?"sad":l==="object"?"angry":l==="doubt"?"surprise":null;n.stage({scene:"hall",hero:r,action:l,face:c,x:n.narrow?.2:.18,y:n.narrow?.394:.575,scale:n.narrow?1.01:1.29,angle:.15,dim:.1});let d=e.voice?n.esc(e.voice.text):"先看公开的牌，再听一听每个人的主张。",u=e.mine&&(e.mine.requests.length||e.mine.mail.length&&JSON.stringify(e.mine.mail)!==t.read||t.unread.length);return`<div class="co-wrap co-board">
    <aside class="co-speaker"><div class="co-speech"><strong>${e.voice?n.esc(e.seats[s].name):"议事提示"}</strong><p>${d}</p></div></aside>
    <div class="co-body">
      <nav class="co-tabs">
        ${i?`<span class="co-roomlabel">房号 ${n.esc(i.id)}</span>`:""}
        ${n.route==="endless"?`<span>第 ${n.s.council.run.step-(o?1:0)} 桌 ${nf(n.s.council.run.hp)}</span>`:""}
        ${e.me>=0?Ne("modal",n.icon("flag",16)+" 委托"+(e.mine.done?" ✓":""),"mission","small ghost"):""}
        ${e.me>=0?Ne("modal",n.icon("people",16)+" 磋商"+(u?" ●":""),"talk","small ghost"):""}
        ${Ne("modal",n.icon("archive",16)+" 记录","log","small ghost")}
        ${Ne("modal",n.icon("book",16)+" 规则","guide","small ghost")}
        ${i?Ne("modal",n.icon("more",16)+" 房间"+(i.pending?.length?" ●":""),"room","small ghost"):Ne("modal",n.icon("more",16)+" 更多","pause","small ghost co-more")}
      </nav>
      ${t.message?`<div class="co-alert" role="status">${n.esc(t.message)}</div>`:""}
      ${i?.members?.some(h=>!h.connected&&!h.departed)?'<p class="co-tip">有人正在重新连接，离线超过 90 秒将由议员接管。</p>':""}
      ${i?.notice?`<div class="co-tip" role="status">${n.esc(i.notice)}</div>`:""}
      ${Z2(n,e)}
      ${eS(n,e,t,i)}
    </div></div>`}function iS(n,e){let t=[[9],[9,40],[9,2]],i=e.lesson,s=t[i],r=e.showKing?[38,53]:[38],o=s?Ki([...s,...r].map(l=>kn(l,{n:2,base:"plain",extras:[]},1,{})),{n:2,variant:0}):null,a=o?e.showKing?["小王使黑均点降为 7。红方原本占优，但奇数张王把胜方翻给黑方。","黑色均点降为 5。小王又将胜方翻给了黑方。","两色均点都为 7。小王不会翻转平局。"][i]:["普通情况下，红桃 10 无法胜过黑桃 K。","梅花 2 拉低了黑色均点，翻转前红方占优。","同色的低牌会拉低你自己的均值。"][i]:"";return`<div class="co-lesson">
    <h3>小练习 · 为什么打对方颜色的牌？</h3>
    <p>你执红，先看对席出的 ${r.map(Mt).join("、")}。试选一手，让红方获胜。</p>
    <div class="co-samples">${t.map((l,c)=>`<button type="button" data-act="co-lesson" data-v="${c}" aria-pressed="${c===i}" aria-label="试打 ${l.map(Mt).join(" ")}">${l.map(d=>du(d,{tiny:!0})).join("")}</button>`).join("")}</div>
    ${o?`<p class="co-tip"><b>${o.win<0?"平局":o.win===0?"红方胜":"黑方胜"}</b>　${o.formula}<br>${a}</p>
      ${Ne("king",e.showKing?"移走小王再算一次":"让对席再加一张小王","","small ghost")}`:""}
  </div>`}function sS(n,e,t){let i=e.n>2,s=i?[["01　认清身份","红、黑两方人数相等，执行官和参议员也各占一半。每人持两张牌，牌来自两副牌。阵营与职业独立抽取，开局只有自己知道。"],["02　密议与表决","每人可提案一次，末轮不再受理。只有一份提案时直接生效，多份则等概率抽取一份，只有中选者消耗机会。执行官提案要反对票过半，参议员提案则要反对票不超过一半。通过的方针下轮实施。"],["03　倒戈与易职","整场合计一次。倒戈换阵营，易职换职业。立即改变身份，保留议点，下轮获得一次提案机会。"],["04　同时暗扣","各出一张或不出，按牌色分组。每色取最高和最低的平均并向上取整，缺色计零，王按对应颜色零点计，不翻转。胜方每人加一点，平局不加。全场累计四次全体不扣就结束。"],["05　共享胜利","最高分并列时全桌胜。若只有一人最高，统计最终与其同阵营同职业的人数（含本人）。少于总席一半则同阵营胜，多于一半则第一名与异阵营同职业者胜，恰好一半则两组都胜。"],["本桌变奏",ta[e.variant][1]]]:[["01　谁执哪一色","共 54 张，双方各摸四张。首席先执红，次席执黑，每轮交换。无论由谁打出，红桃和方块归红方，黑桃和梅花归黑方。"],["02　选一至两张","高点的己色牌通常有利。也可打出对方颜色的小牌，压低对方均点。点牌选中，再点一次取消，准备好后按「暗扣」。"],["03　怎么算","每色点数总和除以张数，向上取整。A 为 1，J、Q、K 为 11、12、13。只有一种颜色就由这一色胜出。大王红、小王黑，各计零点。总王数为奇数且分出胜负时，胜方反转。"],["算一手看看","你执红，打出 ♥10 和 ♣2。对方打出 ♠K。红方 10，黑方向上取整得 8，红方获胜。若对方还打出小王，黑方均点降为 5，但一王会反转，黑方反胜。"],["04　计分与终局","通常获胜者得一议点，平局双方各得一点。每轮补至四张。达到轮限或不能继续发牌时比较总议点，相同则共同胜出。"],[pi[e.base][0],pi[e.base][1]],...e.extras.map(r=>Rn[r])];return`<p class="co-tip">${na(e)} · ${e.rounds} 轮 · ${Yr[e.level]}</p>
    ${i?"":iS(n,t)}
    ${s.map(([r,o])=>`<h3>${r}</h3><p>${o}</p>`).join("")}
    <h3>席间磋商</h3><p>每轮可主动提出一次约定。收到的约定须由自己决定，只在当前轮有效。声明阵营、交换线索都只向双方展示。留下委托记录不改裁判分数。私聊可能是试探，只有裁判出示的事实可以核验。</p>
    <details class="co-fold"><summary>九项方针</summary>${Cn.map(([r,o,a])=>`<p><b>${r}</b>　${i&&a||o}</p>`).join("")}</details>`}function rS(n,e,t,i){if(!e.mine)return"";let s=e.me,r=e.seats.map((f,p)=>[p,p+1+" 席 · "+n.esc(f.name)+(t.unread.includes(p)?" ● 新信":"")]).filter(([f])=>f!==s),o=r.some(([f])=>f===t.target)?t.target:r[0][0],a=e.mine,l=Bn(e,s)&&Bn(e,o),c=!e.seats[o].robot,d=i?.mail?.filter(f=>f.from===o||f.to===o)||[],u=a.mail.at(-1),h=a.claims.filter(f=>f.seat===o);return`<div class="co-mail">
    <p>向特定议员送出密函。每轮一次，只有收发双方可以看到答复。${e.cfg.n>2?"本轮的阵营声明可能因倒戈而失效。":""}</p>
    ${Bn(e,s)?a.requests.map(f=>`<div class="co-request"><span>${n.esc(e.seats[f.from].name)} · ${As[f.kind][0]}</span>
      ${Ne("accept","应允",f.from,"small")+Ne("decline","婉拒",f.from,"small ghost")}</div>`).join(""):""}
    <label class="co-field">收件人<select id="co-target">${tf(r,o)}</select></label>
    ${l&&a.canOffer?`<div class="co-extra co-pledges">${As.map(([f,p],x)=>`<button type="button" data-act="co-offer" data-v="${x}"><strong>${f}</strong><small>${p}</small></button>`).join("")}</div>`:`<p class="co-tip">${l?"本轮已经送出一封约定。":"当前阶段或对席已停止新的磋商。"}</p>`}
    ${u?`<p class="co-tip">${n.esc(u)}</p>`:""}
    ${i&&c?ox(n,t,"private"):""}
    ${a.citations?.length&&!c?`<details class="co-fold"><summary>请对方核验档案证据 · 每局一次</summary>
      <p class="co-mini">只能引用档案中已有的记录。对方会指出还缺少的依据，不会直接改判或添加证据。</p>
      ${a.citations.map((f,p)=>`<div class="co-request"><span>${n.esc(f.title)}<br><small>${n.esc(f.source)}</small></span>${Ne("present","送核",p,"small")}</div>`).join("")}</details>`:""}
    ${a.allies.length?`<p>本轮盟友　${a.allies.map(f=>n.esc(e.seats[f].name)).join("、")}</p>`:""}
    ${h.length?`<p><b>口头答复 · 未核验</b><br>${h.map(f=>n.esc(Zr[f.key])+(f.claim?" 是。":" 否。")).join("<br>")}</p>`:""}
    ${a.spy.length?`<h3>本席所见</h3>${nr(n,a.spy)}`:""}
    <h3>密函簿</h3><div class="co-lines">${nr(n,[...a.mail].reverse())||"<p>尚未收到来信。</p>"}</div>
    ${d.length?`<h3>私信</h3>${rx(n,d)}`:""}
  </div>`}function rx(n,e){return`<div class="co-lines">${e.slice().reverse().map(t=>`<p><b>${n.esc(t.name)}</b>　${n.esc(t.text)}</p>`).join("")}</div>`}function ox(n,e,t){return`<div class="co-chat"><input id="co-chat" autocomplete="off" maxlength="100" placeholder="${t==="private"?"仅发给所选真人":"房间所有人可见"}" value="${n.esc(e[t]||"")}">${Ne("send",n.icon("send",18)+" 发送",t,"small")}</div>`}function ax(n,e,t,i,s){let r=t?.seats[t.me]?.hero??n.s.hero,o=t?.seats.map(c=>c.name)||[],l={guide:["议事手册",()=>sS(n,s,e)],room:["房间管理",()=>`<p>房号　${n.esc(i.id)}　观战 ${i.guests} 人</p>
      ${sf(n,i)}${Ne("copy-code","复制房号","","small")}
      ${i.owner?(i.watchers||[]).map(c=>`<div class="co-request"><span>${n.esc(c.name)} 正在观战</span>${Ne("revoke","移出",c.key,"small")}</div>`).join(""):""}
      <h3>公聊席</h3>${ox(n,e,"public")}${rx(n,i.messages)}
      <div class="co-row co-cta">${Ne("disconnect","离开房间","","ghost")}
      ${i.owner&&t?.phase==="done"?Ne("rematch","回到等候室","","primary"):""}</div>`],network:["同网连接",()=>`<p>由一位玩家启动局域网版，或在源码目录运行 <code>npm start -- --lan</code>。其余玩家在同一可信网络里打开主持人的游戏地址，选择「多人大厅」，输入房号。同机双人可用两个浏览器打开 <code>${location.protocol==="file:"?"http://127.0.0.1:41773/":n.esc(location.origin+"/")}</code>，各自起名。</p>
      ${e.net?.status?`<div class="co-tip">${e.net.status.lan?"当前局域网入口<br>"+e.net.status.urls.map(n.esc).join("<br>"):"当前服务只接受本机连接。"}</div>`:""}
      <h3>公开与保密</h3><p>房主审批观战。观战席看不到密函、手牌或个人目标。局域网连接不适合传送敏感信息。每项操作限 120 秒，超时后由议员代办一次，席位仍归你。临时断线可在原标签页于 90 秒内续接。主动离开后由电脑接管。</p>
      <p>房号只在当前游戏服务有效。勿把本地地址公开到互联网。服务结束，房间随即关闭。</p>`],talk:["席间磋商",()=>rS(n,t,e,i)],pause:["暂离议会",()=>`<p>你的选择会随当前存档保留，可从同一模式继续。</p>
      <div class="co-row co-cta">${Ne("suspend","回到大厅","","primary")}${Ne("abandon","放弃本桌","","ghost")}</div>`],mission:["个人委托",()=>`<h3>${bl[r][0]}</h3>
      <p>${bl[r][1]}</p><p class="co-tip">${t.mine.done?"本桌已完成":"本桌尚未完成"}　·　个人委托单独记录，不改变输赢。</p>
      <p>本轮　${of(t.mine.side)} ${hi[t.mine.job]||""}</p>
      ${t.mine.job!=null?`<p>${t.mine.changed?"已经变更身份":"尚可倒戈或易职一次"} · ${t.mine.power?"提案权可用":"暂无提案权"}</p>`:""}
      ${t.mine.spy.length?`<h3>本席线索</h3>${nr(n,t.mine.spy)}`:""}
      ${t.mine.allies.length?`<h3>本轮盟友</h3><p>${t.mine.allies.map(c=>n.esc(o[c])).join("、")}</p>`:""}`],seats:["全部席位",()=>`<div class="co-seatslist">${t.seats.map((c,d)=>ix(n,c,d,t.me,t.waiting.includes(d),!1)).join("")}</div>`],log:["公开记录",()=>`<p class="co-tip">公开记录不含未揭示的暗牌与密函。</p>
      <h3>本轮</h3>${nr(n,t.lines)||"<p>尚未有公开记录。</p>"}
      ${t.history.slice().reverse().map(c=>`<details class="co-fold"><summary>第 ${c.round} 轮</summary>${uu(n,c,o)}${nr(n,c.lines)}</details>`).join("")}`]}[e.modal];return l?`<div class="co-shade"><section role="dialog" aria-modal="true" aria-label="${l[0]}" class="co-dialog">
    <header><h2>${l[0]}</h2>${Ne("modal",n.icon("close")+" 关闭","","small ghost")}</header>
    <div class="co-textbook">${l[1]()}</div></section></div>`:""}function lx(n,e,t){let i=e.archives[t.replayIndex],s=i?.frames[t.frame],r=i?i.heroes[(t.frame+1)%i.heroes.length]:7;return n.stage({scene:"archive",hero:r,x:n.narrow?.75:.24,y:n.narrow?.418:.57,scale:n.narrow?1.04:1.2,angle:.15,dim:.14}),!i||!s?`<div class="co-wrap co-setup"><div class="co-stagecopy">${er(n,r,"“我只收录已经揭开的那一页。”")}</div>
      <section class="co-sheet">
      <div class="co-kicker">${n.icon("book")} 公开纪要</div><h1>议会回声</h1>
      <p class="co-lead">逐轮翻查亮牌、判分和提案结果。只收录公开事实，最近 ${e.archives.length} 桌。</p>
      <div class="co-row">${Ne("watch-bots","观摩六席议会","","primary")}${Ne("watch-online","凭码观战","","ghost")}</div>
      ${e.archives.length?`<div class="co-presets co-records">${e.archives.map((o,a)=>`<button type="button" data-act="co-archive" data-v="${a}">
        <i>${String(a+1).padStart(2,"0")}</i>
        <span><strong>${n.esc(o.label)} · ${o.frames.length} 轮</strong>
        <small>${n.esc(o.names.join("、"))}</small></span>${n.icon("right")}</button>`).join("")}</div>`:'<p class="co-tip">还没有完局。可观摩一场由六位议员自行辩论的会谈，或从经典对议开始。</p>'}
      </section></div>`:`<div class="co-wrap co-setup"><div class="co-stagecopy">${er(n,r,"复盘只读 · 翻阅不会改变档案")}</div>
    <section class="co-sheet co-film"><div class="co-kicker">${n.icon("eye")} ${n.esc(i.label)}</div>
      <div class="co-sub"><h1>第 ${t.frame+1} 轮</h1>${Ne("exit-film","全部记录","","small ghost")}</div>
      <div class="co-scoreline">${s.scores.map((o,a)=>`<span>${n.esc(i.names[a])}　<b>${nx(o)}</b></span>`).join("")}</div>
      ${uu(n,s,i.names)}
      <div class="co-lines">${nr(n,s.lines)}</div>
      ${t.frame===i.frames.length-1?`<p class="co-tip">${n.esc(i.reason)}　胜席 · ${i.winners.map(o=>n.esc(i.names[o])).join("、")}</p>`:""}
      <div class="co-filmbar"><input type="range" aria-label="切换轮次" id="co-seek" min="0" max="${i.frames.length-1}" value="${t.frame}">
      <div class="co-row">${Ne("previous",n.icon("left")+" 上轮","","small ghost",t.frame===0)}
      ${Ne("auto",t.playing?"暂停":t.frame===i.frames.length-1?"重播":"播放","","small primary")}
      ${Ne("next","下轮 "+n.icon("right"),"","small ghost",t.frame===i.frames.length-1)}</div>
      </div>
    </section></div>`}var mi=[{bluff:.09,caution:.68,ally:.42,double:.24,plan:6,ask:"red2",greet:"先算一笔账。这一手耗掉两张，下一手还剩下多少选择？",yes:"可以，我会把刚才的条件逐项写在账上。",no:"回报和风险对不上，这一次我保留票。",doubt:"数字没有合拢。我申请一起亮牌，差额记在我身上。",approve:"成本已经摆上桌，这个决定我承担。",lose:"要是再多留一张，预算会不一样。先把这笔落进账里。",verify:"这页能算出下一班的成本吗？调度前，我还要看谁负责。",interest:/成本|能源|收费|公帑|排班|阀门/},{bluff:.02,caution:.93,ally:.51,double:.26,plan:1,ask:"joker",greet:"有些话我还不能确认。等一下，好吗？我会亲口把边界说清。",yes:"我愿意试一次。请先听完我说的限制。",no:"现在还不能答应。给我保留拒绝的余地。",doubt:"我不想凭恐惧点头。我们能把这一项核对清楚吗？",approve:"我看过条件了。是我自己做的选择。",lose:"我刚才停顿了。下一次，我还是会把话说完。",verify:"先写清这页允许公开到哪里。我不愿用别人的姓名赌一次推断。",interest:/风险|保护|家属|匿名|拒绝|伤害|安全/},{bluff:.43,caution:.17,ally:.5,double:.88,plan:3,ask:"face",greet:"听，玻璃都在响。赌不赌这一拍会把整桌的节奏翻过来？",yes:"行啊，跟上我的拍子。临阵改口可别怪我敲响警钟。",no:"这份条件太安静了，我要换个节拍。",doubt:"这一拍没踩对！敢把你刚说的摊开来吗？",approve:"响亮点！让后排也听到这次表决。",lose:"好，刚才那拍是我抢早了。重来时别眨眼。",verify:"只播这一句？把前后也留给听众，连更正一起放出来。",interest:/传播|公告|广播|警报|公示|屏幕|告警/},{bluff:.15,caution:.77,ally:.39,double:.36,plan:2,ask:"black2",greet:"光束只照得到已经亮出的牌。我会在那块看不见的地方留白。",yes:"留一束光给你。我们互相看守这块盲区。",no:"你指的地方在视野外，我暂时不能作证。",doubt:"影子和你描述的轮廓不一样。请把光移近一点。",approve:"这一次，明暗的交界刚好落在同一处。",lose:"我漏掉了右侧的影子。把那一格标成待查吧。",verify:"这页能照见多大的范围？超出范围的部分，还得看另一束光。",interest:/画面|剪接|站台|地图|目击|光束|列车/},{bluff:.06,caution:.43,ally:.85,double:.47,plan:0,ask:"red1",greet:"饭还热着呢。要是想得太久，就敲一下我的盆，我等你。",yes:"好呀！把凳子挪近一点，饭分成两份，人也有伴。",no:"等等，后面还有人在排队。我得先给他们留一份。",doubt:"你刚刚有点犹豫。我们一起看看，我把我的也交出来。",approve:"一人一碗，刚刚好。下一桌也别忘了给人留座。",lose:"饭盆敲一声，提醒自己慢一点。输一轮也得好好吃饭呀。",verify:"这张纸上有没有写，等不到答复的人今晚去哪里吃饭？",interest:/饭|热水|照护|居民|食物|队伍|医疗|市民/},{bluff:.26,caution:.57,ally:.76,double:.62,plan:4,ask:"black1",greet:"分配盘还空着。若肯先定下彼此的责任，我会投一张赞成票。",yes:"就按这份约定。权重可以分开，责任也得写得明明白白。",no:"请先说清谁来维护。缺了这一项，我不会签。",doubt:"我愿意用自己的信誉为核对担保。你呢？",approve:"议程可以往下走了。留一席给明天来复核的人。",lose:"这笔分配有失公允。下一轮换一套谈法。",verify:"换个角度看，这里有多少份额能长期承担维护？我要留出复核的位置。",interest:/分配|配额|提案|开放|维护|预算|议会/},{bluff:.04,caution:.83,ally:.48,double:.38,plan:6,ask:"face",greet:"我把“可能”和“确定”分成了两栏。请把你的回答慢一点再说一遍。",yes:"条款核对无误。我给双方各留一份，修订时别丢掉旧页。",no:"这里还缺一条说明。补齐之后我才能双语归档。",doubt:"两条记录指向不同的结论。我申请核对原件。",approve:"两份文本已经一致。打印机终于可以歇一会儿了。",lose:"记下修订原因吧。漏一个字，结论就可能反过来。",verify:"我还需要原页的版本号和修订说明。两种说法不能只保留较短的那句。",interest:/日志|版本|修订|证据|更正|双语|原件/},{bluff:.18,caution:.74,ally:.61,double:.34,plan:7,ask:"joker",greet:"这卷纸能接回一段旧话。还没发生的那一轮，谁也不能提前写上去。",yes:"留给我一角吧，我会在这里记下我们答应彼此的事。",no:"中间少了一页。我先把你的邀请夹进卷轴，不替它补结局。",doubt:"前一页还没写完。让我对照一下你现在的说法。",approve:"这一页合上了。往后若有人想看，我会指给她。",lose:"把失去的这一手留在原处，比把它涂掉更有用。",verify:"这条记录之前和之后各缺了什么？把空格留住，别急着替当事人填。",interest:/时间|旧页|档案|记录|复原|先后|日期|附页/}],oS=["让我们再算一笔。哪张牌改变了最高和最低的差距？","先别催下一位表态。她也有权留下一张牌。","最后一拍落下来了！谁还敢说这里没有悬念？","把最远的两束光连起来，中间就是这一色的分界。","等锅里这一勺分完，咱们再给没出牌的人留个座。","点数已经看清了。下一次分配，轮到谁先开口？","我把明牌录进第一栏。第二栏留给之后的核对。","这一页只记下亮过的牌。没翻开的那一页先空着。"],aS=["新一笔开支到了。先量一量手里还剩多少余地。","想换个条件的话，可以现在说。我会听完。","换一拍！我正好还想跟你试个新花样。","把光挪到另一边吧。这次你留意的，是哪一格？","再添一碗？趁现在热着，说说你这轮的打算。","上回的账先放一边。我们从一条新约定谈起。","新一栏已经印好了。你要先问，还是先亮牌？","翻页吧。上一轮的言辞都留在原处，随时可以核对。"],lS=["这笔账我没忘。","这一回，换你先说。","这回听我的拍子。","我把那一格标出来了。","这次也给你留了座。","今天的份额，我们再谈。","我把原文留了下来。","我还留着这一页。"],cS=[["好，我把双方的责任各记一笔。","那就先留在草稿里，这次不入账。"],["谢谢你听我说完。我会守住自己答应的部分。","明白了。说“不”也是你应有的选择。"],["接住这拍！轮到我们合奏了。","好吧，这段我先独奏。"],["两束光对上了。我会留意你那侧的阴影。","各看一侧也好。等下一次交汇吧。"],["好呀，给你留的座这就擦干净！","不用勉强，饭还是照样给你留着。"],["分配盘上多了一行共同签署。合作愉快。","这份先搁下。你有自己的考量，我明白。"],["签名齐了。我给你留一份带日期的原件。","我会把这项标作“未通过”，不替你补签。"],["应允的这一刻，我会记在原处。","这页先空着。下一回，再听你亲口答。"]],cx=(n,e)=>cS[n][e?0:1];function dx(n,e,t){return t>1?t%2===0?aS[n]:mi[n].greet:e?"「"+e.replace(/[。！]$/,"")+"」"+lS[n]:mi[n].greet}function ux(n,e){return"红 "+e.red+"，黑 "+e.black+"。"+oS[n]}var dS=[[1,3],[0,4],[3,4],[2,6],[1,5],[4,6],[5,7],[3,6]];function uS(n,e){return n===e?.1:dS[n].includes(e)?.17:n===0&&e===2||n===2&&e===0?-.18:0}function hx(n,e){let t=e?.[n]||[],i=t.find(s=>mi[n].interest.test(s))||t[0]||"";return i.length>34?Array.from(i).slice(0,33).join("")+"…":i}function px(n,e,t){let i=n.seats[n.me],s=n.seats[e],r=mi[i.hero],o=n.mine,a=o.rapport[e]/165,l=n.cfg.n===2?-.05:o.partners.find(d=>d.id===e)?.side===o.side?.3:.03,c=t===0?r.ally:t===1?.41+r.caution/4:.8-r.double*.61;return Math.min(.98,Math.max(.04,c+a+uS(i.hero,s.hero)+l))}function fx(n,e){let t=mi[n],i=t.interest.test(e.title+" "+e.text),s=Array.from(e.text).slice(0,44).join("")+(Array.from(e.text).length>44?"…":"");return{selected:i,note:`${Fn[n]} 核对《${e.title}》「${s}」　${t.verify}`,response:t.verify}}var hS=n=>n.history.flatMap(e=>e.hands).flatMap(e=>e.rows).flatMap(e=>e.cards.concat(e.wager||[])),af=(n,e)=>n.mine.known.filter(t=>t.seat===e).map(t=>t.card);function pu(n,e,t){let i=n.slice(),s=[];for(;s.length<e&&i.length;){let r=Math.floor(t()*i.length);s.push(i[r]),i[r]=i[i.length-1],i.pop()}return s}function mx(n){let e=new Set(n.mine.hand.concat(n.mine.known.map(t=>t.card)));if(!n.cfg.extras.includes("return")&&!n.cfg.extras.includes("invest")||n.cfg.n>2)for(let t of hS(n))e.add(t);return Array.from({length:n.cfg.n===2?54:108},(t,i)=>i).filter(t=>!e.has(t))}function lf(n,e){let t=af(n,1-n.me);if(t.length===4)return tr(e,t);if(e.startsWith("red")||e.startsWith("black")){let i=Number(e.at(-1)),s=Number(e.startsWith("black")),r=t.filter(o=>Ii(o)===s).length;return r>i||r+4-t.length<i?!1:null}return tr(e,t)?!0:e==="joker"&&n.mine.hand.filter(i=>pt(i)===0).length===2||e.startsWith("value")&&n.mine.hand.filter(i=>pt(i)===Number(e.slice(5))).length===4?!1:null}function gx(n,e,t){let i=1-n.me,s=af(n,i),r=mx(n),o=n.mine.claims.filter(d=>d.seat===i),a=Math.min(.94,Math.max(.15,.62+n.mine.rapport[i]/190)),l=d=>kn(d,n.cfg,n.round,n.effect),c=n.mine.pledged;if(s.length===4&&t===2){let d=s.flatMap((u,h)=>[[u],...s.slice(h+1).map(f=>[u,f])]);if(c)for(let u of s)for(let h=0;h<4;h++)d.push([u]);return d.map(u=>u.map(l))}return Array.from({length:t===2?40:12},()=>{let d=s.concat(pu(r,4-s.length,e));if(o.length&&e()<a)for(let u=0;u<3&&!o.every(h=>tr(h.key,d)===h.claim);u++)d=s.concat(pu(r,4-s.length,e));return d.length?pu(d,e()<(c?.87:.48)?1:2,e).map(l):[]})}function hu(n,e){return n.color===e?n.point:13-n.point}function xx(n,e,t,i,s){let r=n.mine,o=x=>kn(x,n.cfg,n.round,n.effect),a=[null,...r.hand.map(o)],l=mx(n),c=a.map(()=>0),d=n.seats.map((x,g)=>g).filter(x=>x!==n.me),u=d.map(x=>af(n,x)),h=d.map(x=>r.partners.find(g=>g.id===x)?.side),f=t===2?24:9;for(let x=0;x<f;x++){let g=[],m=pu(l,d.length*2,e);for(let _=0;_<d.length;_++){let y=u[_].concat(m.splice(0,2-u[_].length)).map(o);if(!y.length)continue;let v=h[_],A=v!=null&&e()<.82?v:+(e()<.5),M=y.sort((R,P)=>hu(P,A)-hu(R,A))[0];hu(M,A)<5&&e()<.52||g.push(M)}for(let[_,y]of a.entries()){let v=y?g.concat(y):g,{win:A}=Ki(v,n.cfg,n.effect),M=A===r.side?1:A===-1?.36:0;r.done||(i===0&&y&&A===r.side&&(M+=.16),i===3&&A===r.side&&new Set(v.map(R=>R.color)).size===2&&(M+=.13),i===4&&A===-1&&(M+=.21),i===7&&n.round>1&&A===r.side&&(M+=.09)),!y&&!v.length&&n.empty===3&&n.seats[n.me].score===0&&(M-=.35),c[_]+=M}}return a.map((x,g)=>{let m=x&&n.round<n.cfg.rounds?hu(x,r.side)*s.caution/190:0,_=x||n.round<n.cfg.rounds?0:.08;return{card:x,score:c[g]/f-m-_+e()*(t===2?.015:.09)}}).sort((x,g)=>g.score-x.score)[0].card?.id??null}var gt=(n,e=[])=>({key:n,cards:e}),vx=n=>n.prompt.actions.map(e=>e.key),cf=(n,e)=>n[Math.floor(e()*n.length)],yx=n=>n.flatMap((e,t)=>n.slice(t+1).map(i=>[e,i]));function Sl(n,e){let t=kn(e,n.cfg,n.round,n.effect);if(t.joker)return t.color===n.mine.side?5:6;let i=t.color===n.mine.side,s=!n.effect.low;return i===s?t.point:13-t.point}function pS(n,e,t,i){let s=n.mine,r=s.hand,o=[...r.map(p=>[p]),...yx(r)],a=s.allies.length>0,l=n.seats[n.me].hero,c=gx(n,e,t),d=p=>kn(p,n.cfg,n.round,n.effect),u=[0,0];for(let p of n.seats)p.investment>=2&&(u[p.side]=1);let h=-1/0,f;for(let p of o){let x=p.map(d),g=0;for(let m of c){let _=Ki([...x,...m],n.cfg,n.effect,u),y=_.win===s.side;g+=y?1:_.win<0?.43:0,s.done||(l===3&&y&&new Set([...x,...m].map(v=>v.color)).size===2&&(g+=.11),l===4&&_.win===-1&&(g+=.22),l===7&&n.round>=2&&y&&(g+=.1))}g/=c.length,p.length===2&&(g+=(i.double-.5)*.16,!s.done&&l===2&&(g+=.11),s.pledged&&(g-=.48),n.cfg.extras.includes("again")&&r.length===2&&(g-=.11)),a&&p.length===1&&(g+=.07),s.done===!1&&p.length===1&&n.seats[n.me].hero===0&&(g+=.08),g+=e()*(t===2?.025:.18),g>h&&(h=g,f=p)}return vx(n).includes("special")&&h<i.caution*.42?gt("special"):gt("play",f)}function bx(n,e,t,i){return i()<px(n,e,t)}function df(n,e=Math.random,t=!1){let i=n.prompt,s=n.mine;if(!i||!s)return null;let r=vx(n),o=n.seats[n.me].hero,a=mi[o],l=t?2:n.cfg.level,c=s.hand,d=h=>h.slice().sort((f,p)=>Sl(n,p)-Sl(n,f)||p-f),u=n.seats[n.me].score<n.seats[1-n.me]?.score;switch(n.phase){case"show":{let h=c.filter(f=>!s.seen.includes(f));return o===6||e()<(u?.29:.13)?gt("show",c.slice()):gt("show",[d(h.length?h:c).at(-1)])}case"ask":{if(l>0&&(o===1||o===3||o===6)){let h=r.slice(1).filter(f=>lf(n,f)!==null);if(h.length&&e()<.75)return gt(cf(h,e))}return gt(e()<.56?a.ask:cf(r.slice(1),e))}case"answer":{let h=tr(n.issue.key,c),f=a.bluff*(1-s.rapport[n.issue.seat]/140)*(s.allies.length?.4:1);return gt(h!==(!t&&e()<f)?"yes":"no")}case"challenge":{let h=n.issue,f=lf(n,h.key);if(f!==null)return gt(f===h.claim?"trust":"check");let p=s.rapport[1-n.me]/200+(s.allies.length?.32:0);return gt(e()<.12+a.caution*.32-p?"check":"trust")}case"plan":{let h=n.history.slice(-2).flatMap(x=>x.hands.map(g=>g.win)),f=h.length>1&&h.every(x=>x===1-s.side);if(!s.allies.length&&r.includes("defect")&&f&&e()<1-a.caution*.75)return gt("defect");if(r.includes("switch")&&!s.power&&n.round+1<n.cfg.rounds&&e()<.32)return gt("switch");let p=!s.done&&(o===2||o===5);return r.includes("plan"+a.plan)&&e()<(n.round===n.cfg.rounds-1?.82:p?.69:.41)?s.allies.length&&o===5?gt("plan0"):gt("plan"+a.plan):gt("keep")}case"ballot":{let h=n.motion.plan,f=Math.max(...c.map(x=>Sl(n,x))),p=a.plan===h||([0,5,8].includes(h)?f<=8:a.caution>.4);return gt(p===(n.motion.role===1)?"yes":"no")}case"commit":case"encore":{if(n.cfg.n>2){if(l>0){let x=xx(n,e,l,o,a);return x===null?gt("pass"):gt("play",[x])}let h=d(c)[0];return Sl(n,h)<5&&n.empty<3&&n.round<n.cfg.rounds&&e()<a.caution?gt("pass"):gt("play",[h])}if(l===0&&e()<.74){let h=c.map(f=>[f]);return gt("play",cf(c.length>1&&!s.pledged&&e()<a.double?yx(c):h,e))}return pS(n,e,l,a)}case"boost":return gt((u||e()<a.double)&&c.length&&!s.pledged?"again":"skip");case"stake":{let h=Math.min(c.length,u||e()>a.caution?e()>.65?2:1:0);return h?gt("bet",d(c).reverse().slice(0,h)):gt("skip")}case"invest":{let h=n.cfg.rounds-n.round;return gt(h>=2&&n.income.amount===1&&(n.seats[n.me].investment<2||e()<a.caution*.52)?"invest":"take")}case"link":return gt(e()<.55?"link":"skip");case"drop":{let h=d(c.filter(f=>Kr(f,n.top)));return h.length&&Sl(n,h.at(-1))<8?gt("discard",[h.at(-1)]):gt("skip")}case"recover":case"browse":return gt("take",d(i.values).slice(0,i.max));case"review":return gt("next");default:throw new Error("未知的议事阶段")}}function _x(n){if(!n.prompt||!n.mine)return"当前无需出牌。";let e=n.mine.hand.reduce((a,l)=>a*113+l>>>0,n.round*131+n.me),i=df(n,()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,!0);if(!i)return"当前无需出牌。";let s=n.prompt.actions.find(a=>a.key===i.key),r=i.cards.length?i.cards.map(Mt).join("、")+"　":"",o={commit:n.cfg.n>2?"同色只取首尾，孤立的低牌也能拉低另一方的均点。":n.mine.pledged?"还记得本轮的留力约定吗？":"先按本席已知的牌估计。对手暗扣仍是未知数。",stake:"牌注也会被对手赢走，先控制风险。",answer:"如实回答可避免被质疑时丢分。",challenge:"核验需亮出双方手牌。没有足够线索时，可以保留判断。",plan:"下轮才生效的提案，越早使用越容易改写局势。",ballot:"先看提案人的职业，再决定是否反对。",invest:"只有后面还有足够多轮时，投资才可能回本。",show:"只公开一张能保留更多信息，全亮则可得一分。"};return`建议${s.label}　${r}${o[n.phase]||"这一选择只依据公开情况与自己的手牌。"}`}var uf="aethercourt/council/session",fS=()=>{try{let n=JSON.parse(sessionStorage.getItem(uf));if(/^[A-Z2-9]{6}$/.test(n?.id)&&/^[\w-]{32}$/.test(n?.token))return n}catch{}return null},mS=n=>{try{n?sessionStorage.setItem(uf,JSON.stringify(n)):sessionStorage.removeItem(uf)}catch{}},wx="单文件版可离线议事。联机请使用 Windows 客户端，或在源码目录运行 npm start。",gS=()=>!globalThis.__SKY__&&/^https?:$/.test(location.protocol)&&/^(localhost|127\.0\.0\.1|(?:\d{1,3}\.){3}\d{1,3})$/i.test(location.hostname);function Mx(n){let e=gS(),t=e?fS():null,i=null,s=0,r=null,o=null,a=0,l={supported:e,room:null,busy:!1,saved:t?.id||"",message:e?"":wx,status:null,ready:!1};function c(x){t=x,l.saved=t?.id||"",mS(x)}function d(x=!0){a++,clearTimeout(r),clearTimeout(o),i&&(!x&&i.readyState===WebSocket.OPEN&&i.send(JSON.stringify({op:"leave"})),i.close(),i=null),l.ready=!1,l.busy=!1,l.room=null,x||c(null)}async function u(){if(!e)return l.message=wx,!1;let x=new AbortController,g=setTimeout(()=>x.abort(),2700);try{let m=await fetch("/status",{signal:x.signal,cache:"no-store",redirect:"error",credentials:"omit"}),_=await m.json();if(!m.ok||_.game!=="sky"||!Array.isArray(_.urls))throw Error();return l.status={lan:_.lan===!0,urls:_.urls.filter(y=>typeof y=="string"&&y.length<120)},!0}catch{return l.message="议会服务没有应答。请打开客户端，或运行 npm start 后使用显示的本机地址。",!1}finally{clearTimeout(g)}}function h(x,g=!0){if(!l.ready||!i||i.readyState!==WebSocket.OPEN){l.message="正在恢复连接，请稍候。",n("notice");return}g&&l.busy||(l.busy=g,l.message="",i.send(JSON.stringify(x)),g&&(clearTimeout(o),o=setTimeout(()=>{l.busy&&i?.close()},6500)))}async function f(x,g=!1){if(!e||l.busy&&!g)return;if(x.op==="resume"){if(!t){l.message="没有可续接的房间。",n("notice");return}x={...t,op:"resume"}}g||(d(),s=0);let m=++a;if(l.busy=!0,l.message=g?"正在恢复连接…":"正在联系议会…",n("notice"),!g&&!await u()){if(m!==a)return;l.busy=!1,n("notice");return}if(m!==a)return;let _=()=>m!==a,y=new URL("/room",location.origin);y.protocol=location.protocol==="https:"?"wss:":"ws:";let v;try{v=new WebSocket(y),i=v}catch{l.busy=!1,l.message="不能连接当前地址的房间服务。",n("notice");return}clearTimeout(o),o=setTimeout(()=>{!_()&&!l.ready&&v.close()},6500),v.onopen=()=>{_()||v.send(JSON.stringify(x))},v.onmessage=A=>{if(_())return;let M;try{M=JSON.parse(A.data)}catch{return}if(Rs(M)){if(M.type==="welcome"){c({id:M.id,token:M.token});return}if(clearTimeout(o),l.busy=!1,M.type==="state"){if(!Rs(M.room))return;l.room=M.room,Number.isFinite(l.room.remainingMs)&&(l.room.until=Date.now()+l.room.remainingMs),l.message="",l.ready=!0,s=0,n("state")}else M.type==="error"?(M.invalid&&c(null),(!l.ready||M.invalid)&&d(),l.message=un(M.message,120),n("error")):M.type==="left"&&(c(null),d(),l.message=un(M.message,120),n("left"))}},v.onclose=()=>{_()||(clearTimeout(o),l.ready=!1,l.busy=!1,i=null,t&&(l.room||x.op==="resume")&&s<6?(s++,l.busy=!0,l.message="议会连接中断，正在续接（"+s+" / 6）。",n("notice"),r=setTimeout(()=>f({op:"resume"},!0),Math.min(1100*s,4700))):(l.room=null,l.message="连接没有建立或已结束。请检查主持端，回到原房间续接。",n("left")))}}function p(x){let g=l.room;!g?.game||g.role!=="player"||h({op:"move",match:g.match,tick:g.game.tick,seq:g.seq,action:x})}return Object.assign(l,{shutdown:d,info:u,send:h,join:f,move:p,forget(){c(null)}})}var Cs=n=>Array.from({length:n},(e,t)=>t),bn=n=>Cs(n.cfg.n),Qn=(n,e)=>n.players[e].name,hf=n=>n.map(Mt).join("、");function Jr(n){return n.random?n.random():(n.seed=Math.imul(n.seed,1664525)+1013904223>>>0,n.seed/4294967296)}var Qt=(n,e)=>Math.floor(Jr(n)*e),ks=(n,e)=>e[Qt(n,e.length)];function Ji(n,e){let t=e.slice();for(let i=t.length-1;i>0;i--){let s=Qt(n,i+1);[t[i],t[s]]=[t[s],t[i]]}return t}function Qr(n,e,t=1){for(;t-- >0&&n.deck.length;)e.hand.push(n.deck.pop())}function fu(n,e){let t=n.indexOf(e);if(t<0)throw new Error("缺少指定的牌");return n.splice(t,1),e}function eo(n,e){return n.seen=n.seen.filter(t=>t!==e),fu(n.hand,e)}function Et(n,e){n.lines.push(e),n.lines.length>90&&n.lines.shift()}function zn(n,e){n.mail.push(e),n.mail.length>24&&n.mail.shift()}function ir(n,e,t,i="speak"){n.voice={seat:e,text:t,action:i}}function sr(n,e,t){n.known.some(i=>i.seat===e&&i.card===t)||n.known.push({seat:e,card:t})}function Tl(n,e,t){for(let i of t)for(let s of n.players)sr(s,e,i);n.players[e].public=Array.from(new Set(n.players[e].public.concat(t)))}function gi(n,e,t,i=""){i&&(n.recollections[e]=i),n.rapport[e]=Math.min(100,Math.max(-100,n.rapport[e]+t))}function Sx(n,e){return{name:un(n.name,15)||Fn[n.hero],hero:n.hero,robot:n.robot===!0,hand:[],seen:[],public:[],job:null,side:null,score:0,shownScore:0,done:!1,uses:3,investment:0,links:3,encores:3,recovers:2,changed:!1,nextPlan:1,known:[],mail:[],allies:[],spy:[],partners:[],requests:[],claims:[],rapport:Array(e).fill(0),recollections:Array(e).fill(""),sent:!1,rerolled:!1,boon:-1,cited:!1,pledged:!1}}function Tx(n,e){return Array.isArray(n)&&n.length===e&&n.every(t=>t&&Oe(t.hero,0,7)&&typeof t.robot=="boolean"&&typeof t.name=="string")}function Ex(n,e){let t=n.effect={id:e,text:""};if(e===-1)return;let i=n.cfg.n>2,s=bn(n),r=o=>{t.text=Cn[e][0]+" · "+o,Et(n,t.text)};switch(e){case 0:{let o=i?1:1+Qt(n,Math.min(...n.players.map(l=>l.hand.length))),a=n.players.map(l=>Ji(n,l.hand).slice(0,o).map(c=>eo(l,c)));for(let l of s){let c=(l+1)%s.length;n.players[c].hand.push(...a[l]);for(let d of a[l])sr(n.players[l],c,d);n.players[l].spy.push("你交给"+Qn(n,c)+"的牌是 "+a[l].map(Mt).join("、")+"。"),n.players[c].spy.push(Qn(n,l)+" 送来的牌是 "+a[l].map(Mt).join("、")+"。")}r("向下家交换 "+o+" 张手牌");break}case 1:{let o=Qt(n,2),a=[];for(let l of s){let c=n.players[l].hand.slice().sort((d,u)=>o?pt(u)-pt(d):pt(d)-pt(u))[0];if(i){let d=n.players[(l+1)%s.length];d.spy.push(Qn(n,l)+" 的"+(o?"最高":"最低")+"牌是 "+Mt(c)+"。"),sr(d,l,c)}else Tl(n,l,[c]),a.push(Qn(n,l)+" "+Mt(c))}r((o?"最高":"最低")+"牌　"+(i?"只给下家看":a.join(" ")));break}case 2:{t.swap=Ji(n,Cs(13)).slice(0,2).map(o=>o+1),r("点数 "+t.swap.join(" 与 ")+" 对调");break}case 3:t.reverse=!0,r("单色胜负翻转");break;case 4:t.delta=Qt(n,2)?1:-1,r(t.delta===1?"偶数加一，奇数减一":"奇数加一，偶数减一");break;case 5:{let o=Qt(n,i?4:3),a=Qt(n,n.cfg.n),l=c=>i?Yi(c)===o:(pt(c)?pt(c)>10?1:2:0)===o;for(let c of s){let d=n.players[(c+a)%n.cfg.n];for(let u of d.hand.filter(l)){if(!n.deck.length)break;n.discard.push(eo(d,u)),Qr(n,d)}}r("换走"+(i?"♥♦♠♣"[o]:["王","花牌","数字牌"][o]));break}case 6:{let o=i?0:Qt(n,7),a=Qt(n,13)+1,l=[["红牌数",u=>u.filter(h=>!Ii(h)).length],["原点数总和",u=>u.map(pt).reduce((h,f)=>h+f,0)],["奇数张数",u=>u.filter(h=>pt(h)%2).length],["花牌和王的张数",u=>u.filter(h=>!pt(h)||pt(h)>10).length],["大于 "+a+" 点",u=>u.filter(h=>pt(h)>a).length],["小于 "+a+" 点",u=>u.filter(h=>pt(h)<a).length],["点差",u=>Math.max(...u.map(pt))-Math.min(...u.map(pt))]],[c,d]=l[o];r(c+"　"+n.players.map((u,h)=>h+1+" 席 "+d(u.hand)).join(" · "));break}case 7:{i||Qt(n,2)?(t.floor=!0,r("向下取整")):(t.low=!0,r("小均点获胜"));break}case 8:{let o=Object.keys(Rn).filter(l=>!["return","invest"].includes(l)&&!n.cfg.extras.includes(l)),a=i?0:Qt(n,o.length?3:2);if(a===1){for(let l of n.players)l.side^=1;r("本轮双方阵营互换")}else if(a===2)t.temporary=ks(n,o),r("本轮启用"+Rn[t.temporary][0]);else{let l=Ji(n,n.players.flatMap(c=>c.hand));for(let c of n.players)c.hand=l.splice(0,c.hand.length),c.seen=[];r("全体手牌混合重发")}break}}}function pf(n,e){let t=n.players[e];return!t.done&&t.hero===1?2:!t.done&&[6,7].includes(t.hero)?1:n.cfg.n>2&&!t.done&&[4,5].includes(t.hero)?0:n.cfg.n>2?Qt(n,3):1+Qt(n,2)}function Ax(n){let e=bn(n).filter(a=>n.players[a].robot);if(!e.length)return;let t=e[(n.round-1)%e.length],i=n.players[t],s=n.memories[i.hero],r=dx(i.hero,s,n.round);if(ir(n,t,r),n.cfg.n===2){(n.round===1||Jr(n)<.55)&&mu(n,t,1-t,pf(n,t));return}let o=bn(n).filter(a=>!n.players[a].robot);o.length&&mu(n,t,ks(n,o),pf(n,t));for(let a of e){if(a===t||e.length<2||Jr(n)>.62)continue;let l=e.filter(d=>d!==a),c=l.find(d=>n.players[a].rapport[d]>20);mu(n,a,c??ks(n,l),pf(n,a))}}function mu(n,e,t,i){if(!Oe(t,0,n.cfg.n-1)||e===t||!Oe(i,0,As.length-1))return!1;let s=n.players[e],r=n.players[t];if(s.sent||!Bn(n,e)||!Bn(n,t))return!1;s.sent=!0,r.requests.push({from:e,kind:i});let o=As[i][0];if(zn(s,"第 "+n.round+" 轮 · 你向"+r.name+"提出「"+o+"」。"),zn(r,"第 "+n.round+" 轮 · "+s.name+"向你提出「"+o+"」。"),r.robot){let a=bx(sa(n,t,!0),e,i,()=>Jr(n));Rx(n,t,e,a)}return!0}function Rx(n,e,t,i){if(!Bn(n,e)||!Bn(n,t)||typeof i!="boolean")return!1;let s=n.players[t],r=n.players[e],o=r.requests.findIndex(d=>d.from===t);if(o<0||!s)return!1;let{kind:a}=r.requests.splice(o,1)[0],l="「"+As[a][0]+"」"+(i?"已应允":"未达成"),c=r.robot?mi[r.hero][i?"yes":"no"]:"";if(zn(s,r.name+" · "+l+"。"+c),zn(r,"你对"+s.name+"的答复 · "+l+"。"),s.robot!==r.robot&&!n.online){let d=c||cx(s.hero,i);ir(n,r.robot?e:t,d,i?"agree":"object"),s.robot&&zn(r,s.name+" · "+d)}if(!i)return gi(s,e,-1,r.name+"婉拒了我提出的「"+As[a][0]+"」。"),!0;for(let[d,u,h]of[[s,t,e],[r,e,t]]){let f=n.players[h];if(gi(d,h,3,"我和"+f.name+"达成了「"+As[a][0]+"」约定。"),([4,5].includes(d.hero)||a===1&&[6,7].includes(d.hero))&&(d.done=!0),a===0)d.allies.includes(h)||d.allies.push(h),d.partners.some(p=>p.id===h)||d.partners.push({id:h,side:f.side}),d.spy.push("缔约时，"+f.name+"声明自己是"+ui[f.side]+"。"),zn(d,"你和"+f.name+"互认同盟，本轮以协作优先。");else if(a===1){if(!f.hand.length)continue;let p=ks(n,f.hand),x="交换线索时，"+f.name+"持有 "+Mt(p)+"。";d.spy.push(x),sr(d,h,p),zn(d,x)}else d.pledged=!0}return a===2&&n.pledges.push([t,e]),!0}function xS(n,e,t,i){if(n.online||e!==0||!Bn(n,e)||n.players[e].cited||!Oe(t,1,n.cfg.n-1)||!Oe(i,0,n.evidence.length-1))return!1;let s=n.players[t],r=n.players[e],o=n.evidence[i];if(!s.robot||!o)return!1;let a=fx(s.hero,o);return r.cited=!0,zn(r,a.note),gi(s,e,a.selected?10:2,"我和"+r.name+"核对了《"+o.title+"》。"),gi(r,t,a.selected?5:1),r.hero===6&&(r.done=!0),ir(n,t,a.response,a.selected?"agree":"doubt"),!0}function Cx(n,e,t){return!Oe(e,0,n.cfg.n-1)||!t||typeof t!="object"?!1:t.key==="offer"?mu(n,e,t.to,t.kind):t.key==="answerOffer"&&Oe(t.from,0,n.cfg.n-1)?Rx(n,e,t.from,t.accept):t.key==="cite"?xS(n,e,t.to,t.id):!1}function kx(n,e){for(let[t,i]of n.pledges)for(let[s,r]of[[t,i],[i,t]]){let o=n.players[s],a=e[s].cards.length+(e[s].virtual?1:0)<=1;a&&o.hero===1&&(o.done=!0);let l=Qn(n,s)+(a?"守住了单牌约定。":"没有遵守留力约定。");gi(n.players[r],s,a?4:-10,l);for(let c of[s,r])zn(n.players[c],l)}}function ff({cfg:n,roster:e,seed:t=1,online:i=!1,local:s={},rng:r=null}){if(!Qs(n)||!Tx(e,n.n)||!Oe(t,0,4294967295))throw new Error("议会配置无效");let o={cfg:structuredClone(n),seed:t,online:i,random:r,players:e.map(d=>Sx(d,n.n)),phase:"",tick:0,waiting:[],choices:[],round:1,deck:[],discard:[],winners:[],reason:"",history:[],empty:0,nextPolicy:-1,memories:i?[]:Cs(8).map(d=>hx(d,s.memories)),evidence:i?[]:(s.evidence||[]).slice(0,6).map(d=>({title:un(d.title,48),text:un(d.text,160),source:un(d.source,40)}))},a=n.n>2;o.deck=Ji(o,Cs(a?108:54));let l=Ji(o,bn(o).map(d=>d%2)),c=Ji(o,bn(o).map(d=>d%2));for(let d of bn(o)){let u=o.players[d];if(a&&(u.shownScore=null,u.job=c[d],u.side=l[d]),Qr(o,u,a?2:4),!i&&d>0){let h=s.bonds?.[u.hero],f=Oe(h,-100,100)?h:0,p=o.memories[u.hero]?3:0;gi(u,0,f+p+(s.boon===3?25:0)),gi(o.players[0],d,f)}}return!i&&Oe(s.boon,0,3)&&(o.players[0].boon=s.boon),Px(o),o}var xi=(n,e)=>ia(n.cfg,n.effect,e),gu=n=>n.players.findIndex(e=>!e.side),Ix=n=>bn(n),vS=n=>Cs(n).map(()=>({cards:[],wager:[],virtual:""})),Ht=(n,e=null)=>({type:n,who:e});function El(n,e,t){if(!t.length)throw new Error("议程缺少行动席");n.phase=e,n.tick++,n.waiting=t.slice(),n.choices=Array(n.cfg.n).fill(null)}function Px(n){let e=n.cfg.n>2;Object.assign(n,{emptyPass:!1,issue:null,proof:null,motion:null,queue:[],income:[],lines:[],hands:[],clash:!1,snatch:!1,pledges:[],bids:[],voice:null,top:null,browsing:!1}),n.players.forEach((i,s)=>{e||(i.side=(n.round+s+1)%2),i.spy=[],i.known=[],i.sent=!1,i.rerolled=!1,i.public=[],i.requests=[],i.partners=[],i.allies=[],i.pledged=!1,i.claims=[],i.savedHand=[],i.alternatives=[]});let t=e?n.nextPolicy:n.cfg.policy===-2?Qt(n,9):n.cfg.policy;if(n.nextPolicy=-1,Ex(n,t),!e&&n.players[0].boon===0){let i=ks(n,n.players[1].hand);n.players[0].spy.push("观测镜看见对席持有 "+Mt(i)+"。"),sr(n.players[0],1,i)}e?n.queue.push(Ht("plan")):(xi(n,"show")&&n.queue.push(Ht("show")),xi(n,"ask")&&n.queue.push(Ht("ask",0),Ht("ask",1))),n.queue.push(Ht("commit")),Dx(n),Ax(n)}function rr(n,e,t,i){t<=0||(xi(n,"invest")?n.income.push({seat:e,amount:t,reason:i}):(n.players[e].score+=t,Et(n,Qn(n,e)+" · "+i+" +"+t)))}function yS(n,e,t,i){for(let[s,r]of n.players.entries()){let o=r.hero,a=e===r.side,l=i[s].cards.length+(i[s].virtual?1:0);(o===0&&l===1&&a||o===2&&l===2||o===3&&t&&a||o===4&&e===-1||o===7&&n.round>=2&&a)&&(r.done=!0)}}function bS(n,e,t){if(n.cfg.n!==2||n.cfg.base!=="plain")return;let i=s=>kn(s,n.cfg,n.round,n.effect);for(let[s,r]of n.players.entries()){let o=e[1-s].cards.map(i),a=e[s].cards,l=r.savedHand.flatMap((c,d)=>[[c],...r.savedHand.slice(d+1).map(u=>[c,u])]);r.alternatives=l.map(c=>{let d=c.length===a.length&&c.every(p=>a.includes(p)),{red:u,black:h,win:f}=Ki([...c.map(i),...o],n.cfg,n.effect,t);return{actual:d,cards:c,red:u,black:h,outcome:f===-1?0:f===r.side?1:-1}}).sort((c,d)=>Number(d.actual)-Number(c.actual)||d.outcome-c.outcome||c.cards.length-d.cards.length)}}function _S(n){let e=n.cfg.n>2,t=n.hands.length,i=n.bids.shift();t===0&&kx(n,i);let s=i.flatMap(h=>h.cards.map(f=>kn(f,n.cfg,n.round,n.effect)));for(let h of i)h.token&&s.push(h.token),delete h.token;let r=[0,0];if(!e)for(let h of n.players)r[h.side]=+(h.investment>=2);t===0&&bS(n,i,r);let o=Ki(s,n.cfg,n.effect,r),a=o.win;n.hands.push({...o,rows:i});let l=s.some(h=>h.color===0)&&s.some(h=>h.color===1);yS(n,a,l,i);let c=t===0;if(Et(n,(c?"揭示":"连辩")+" · "+(a<0?"平局":ui[a]+"胜")+"，红 "+o.red+"，黑 "+o.black+"。"),e){s.length||n.empty++;for(let h of n.players)h.side===a&&h.score++}else{if(n.clash||=xi(n,"browse")&&o.red===o.black,n.cfg.base==="snatch"){let h=i[0].cards.some(f=>i[1].cards.some(p=>Yi(f)<4&&Yi(f)===Yi(p)||kn(f,n.cfg,n.round,n.effect).point===kn(p,n.cfg,n.round,n.effect).point));n.snatch||=h}for(let[h,f]of n.players.entries()){a===f.side?(rr(n,h,f.investment>=4?2:1,"议事胜出"),c&&rr(n,h,i[0].wager.length+i[1].wager.length,"牌注")):a===-1&&rr(n,h,1,"平局");let p=f.side===0?o.red:o.black;xi(n,"gift")&&(p>=n.round||p<=f.hand.length)&&rr(n,h,1,"巧礼")}}for(let h of i)n.discard.push(...h.cards,...h.wager);let d=bn(n).filter(h=>n.players[h].robot),u=d[(n.round-1)%d.length];if(u!=null){let h=mi[n.players[u].hero],f=n.players[u].side===a||a===-1;e?ir(n,u,ux(n.players[u].hero,o),"speak"):ir(n,u,f?h.approve:h.lose,f?"agree":"doubt")}for(let h of n.players)h.requests=[]}function Lx(n){!n.emptyPass&&xi(n,"bet")&&n.players.some(e=>e.hand.length)&&n.queue.push(Ht("stake")),n.queue.push(Ht("flip"))}function wS(n,e){let t=n.phase==="commit",i=vS(n.cfg.n),s=n.cfg.n>2;for(let[r,o]of e.entries()){let a=n.players[r],l=i[r];if(t&&!s&&(a.savedHand=a.hand.slice()),l.cards=o.cards.map(c=>eo(a,c)),o.key==="special"){if(a.uses--,n.cfg.base==="coin")l.token={color:-1,point:0,joker:!0},l.virtual="转币 · 无色王";else if(n.cfg.base==="die"){let c=Cs(3).map(()=>Qt(n,6)+1),d=(c[0]%2===0?2:0)+(c[1]%2===0?1:0);l.token={color:d>>1,point:c[2]*2,joker:!1},l.virtual="掷 "+c.join("·")+" 得 "+"♥♦♠♣"[d]+l.token.point}}}n.bids.push(i),t&&!s&&(n.emptyPass=i.every(r=>!r.cards.length&&!r.token)),t&&!s&&!n.emptyPass&&xi(n,"again")&&n.players[gu(n)].encores>0&&n.players.every(r=>r.hand.length)?n.queue.push(Ht("boost",gu(n))):Lx(n)}function MS(n,e){let t=[],i=[];for(let[l,c]of e.entries()){let d=n.players[l];if(c.key==="defect"||c.key==="switch"){if(c.key==="defect"){d.side^=1;for(let u of d.allies){let h=n.players[u];i.push([l,u]),gi(h,l,-12,d.name+"答应结盟以后又倒戈了。"),zn(h,d.name+"未能遵守不倒戈的约定。"),zn(d,"你与"+h.name+"的同盟受到影响。")}}else d.job^=1;d.changed=!0,d.nextPlan=n.round+1,d.spy.push("身份已更新为"+ui[d.side]+hi[d.job]+(n.round+1<n.cfg.rounds?"，下轮可以提案。":"。"))}else c.key.startsWith("plan")&&(t.push({owner:l,plan:Number(c.key.slice(4)),role:d.job}),d.hero===2&&(d.done=!0))}for(let[l,c]of i)for(let[d,u]of[[l,c],[c,l]]){let h=n.players[d];h.allies=h.allies.filter(f=>f!==u),h.partners=h.partners.filter(f=>f.id!==u)}if(!t.length){Et(n,"本轮没有提案。");return}n.motion=ks(n,t);let{owner:s,plan:r,role:o}=n.motion,a=n.players[s];a.nextPlan=0;for(let l of t){let c=n.players[l.owner];zn(c,"第 "+n.round+" 轮 · "+(s===l.owner?"你的提案入选，消耗本职机会。":"提案未被抽中，仍有机会。"))}t.length===1?(n.nextPolicy=r,a.hero===5&&(a.done=!0),Et(n,"唯一提案「"+Cn[r][0]+"」免投，下轮生效。")):(Et(n,t.length+" 份提案中，抽得"+hi[o]+"的「"+Cn[r][0]+"」。"),n.queue.unshift(Ht("ballot")))}function SS(n,e){let t=e.filter(r=>r.key==="no").length,i=e.filter(r=>r.key==="yes").length,s=n.motion.role===0?t*2>n.cfg.n:t*2<=n.cfg.n;if(s){n.nextPolicy=n.motion.plan;let r=n.players[n.motion.owner];r.hero===5&&(r.done=!0)}Et(n,"表决结果 · 赞成 "+i+"，反对 "+t+"，弃权 "+(n.cfg.n-t-i)+"。"+(s?"下轮生效。":"未通过。"))}function TS(n,e){let[t,i]=e.map(s=>s?.cards||[]);for(let s of new Set([...t,...i]))fu(n.deck,s),t.includes(s)&&i.includes(s)?(n.discard.push(s),Et(n,"共览 · 双方都选择了 "+Mt(s)+"，弃牌重选。"),rr(n,0,1,"共览"),rr(n,1,1,"共览")):n.players[t.includes(s)?0:1].hand.push(s);n.queue.unshift(Ht("browse"))}function ES(n,e,t){let i=n.issue?.seat??e;if(n.phase==="ask"){if(t.key==="skip")return;n.issue={seat:e,key:t.key},Et(n,Qn(n,e)+"问「"+Zr[t.key]+"」"),n.queue.unshift(Ht("answer",1-e))}else if(n.phase==="answer")n.issue.claim=t.key==="yes",Et(n,Qn(n,e)+"答「"+(n.issue.claim?"是":"否")+"」。"),n.queue.unshift(Ht("challenge",i));else{let s=n.players[1-i],r=tr(n.issue.key,s.hand)===n.issue.claim;if(r&&s.hero===6&&(s.done=!0),t.key==="check"){let o=r?1-i:i;n.proof={success:!r},n.players[o].hero===1&&(n.players[o].done=!0),n.queue=n.queue.filter(a=>a.type!=="ask");for(let a of[0,1])Tl(n,a,n.players[a].hand);Et(n,"质疑"+(r?"失败":"成功")+"。"+n.players.map(a=>a.name+"亮出 "+hf(a.hand)).join(" ／ ")),gi(n.players[i],1-i,r?3:-8,"我质疑了"+s.name+"的回答，亮牌后发现"+(r?"回答属实。":"回答有误。")),gi(s,i,r?-4:1,Qn(n,i)+"要求亮牌核验，我的回答"+(r?"符合手牌。":"被识破了。")),rr(n,o,1,"互问"),n.players[i].robot&&ir(n,i,mi[n.players[i].hero].doubt,"doubt")}else n.players[i].claims.push({seat:1-i,key:n.issue.key,claim:n.issue.claim}),Et(n,Qn(n,i)+"接受了回答。");n.issue=null}}function AS(n){let e=n.choices,t=e.findIndex(r=>r!==null),i=e[t],s=n.players[t];switch(n.phase){case"show":for(let[r,o]of e.entries()){let a=n.players[r];Tl(n,r,o.cards),a.seen=[...new Set(a.seen.concat(o.cards))],Et(n,a.name+" 明察 · "+hf(o.cards)),o.cards.length===a.hand.length&&rr(n,r,1,"全亮")}break;case"ask":case"answer":case"challenge":ES(n,t,i);break;case"plan":MS(n,e);break;case"ballot":SS(n,e);break;case"commit":case"encore":wS(n,e);break;case"boost":i.key==="again"?(s.encores--,n.queue.push(Ht("encore"))):Lx(n);break;case"stake":for(let[r,o]of e.entries())o&&(n.bids[0][r].wager=o.cards.map(a=>eo(n.players[r],a)));break;case"invest":{let r=n.income.shift();i.key==="take"?(s.score+=r.amount,Et(n,s.name+" · "+r.reason+" +"+r.amount)):(s.investment++,Et(n,s.name+" 将「"+r.reason+"」的 "+r.amount+" 议点投入未来，第 "+s.investment+" 次。"));break}case"link":i.key==="link"&&(s.links--,n.top=n.deck.pop(),n.discard.push(n.top),Et(n,s.name+" 发动共联，公共牌为 "+Mt(n.top)+"。"),n.queue.unshift(Ht("drop",t),Ht("drop",1-t)));break;case"drop":if(i.key==="discard"){let r=i.cards[0];n.discard.push(eo(s,r)),Et(n,s.name+" 共联弃掉 "+Mt(r)+"。")}break;case"recover":if(i.key==="take"){s.recovers--;for(let r of i.cards)s.hand.push(fu(n.discard,r));Et(n,s.name+" 回收 "+i.cards.length+" 张弃牌。")}break;case"browse":TS(n,e);break;case"review":n.history.push({round:n.round,hands:n.hands,lines:n.lines,scores:n.players.map(r=>n.cfg.n===2?r.score:r.shownScore)}),n.round++,Px(n);return;default:throw new Error("议事阶段错位")}Dx(n)}function RS(n){let e=Math.max(...n.map(l=>l.score)),t=Cs(n.length),i=t.filter(l=>n[l].score===e);if(i.length>1)return{winners:t,why:"最高议点并列，全桌共同胜出。"};if(n.length===2)return{winners:i,why:"按总议点裁定。"};let s=n[i[0]],r=n.length/2,o=n.filter(l=>l.job===s.job&&l.side===s.side).length;return{winners:t.filter(l=>l===i[0]||o<=r&&n[l].side===s.side||o>=r&&n[l].side!==s.side&&n[l].job===s.job),why:s.name+"独占第一。同方同职业共 "+o+" 人，"+(o<r?"同阵营共享胜利。":o===r?"同阵营及对方同职业者共享胜利。":"异阵营同职业者分享胜利。")}}function ra(n,e,t=null){let i=RS(n.players);n.winners=t??i.winners,n.reason=e+"。"+(t?"由投资规则裁定。":i.why),n.phase="done",n.tick++,n.waiting=[],n.choices=[],n.queue=[];for(let s of n.players)s.requests=[],s.shownScore=s.score;n.cfg.n>2&&Et(n,"身份揭晓 · "+n.players.map(s=>s.name+" "+ui[s.side]+hi[s.job]).join(" ／ ")),Et(n,n.reason)}function CS(n){if(n.cfg.n>2&&n.cfg.reveal&&n.round%n.cfg.reveal===0){for(let t of n.players)t.shownScore=t.score;Et(n,"公开议点 · "+n.players.map(t=>t.score).join(" / "))}if(n.snatch&&n.players.some(t=>t.hand.length<4)){let[t,i]=n.players;return[t.score,i.score]=[i.score,t.score],ra(n,"同夺后未能补满，交换议点")}if(xi(n,"return")&&n.players.some(t=>t.score>=n.cfg.target))return ra(n,"达到回归目标");if(n.empty>=4)return ra(n,"累计四次全体不扣");if(n.round>=n.cfg.rounds)return ra(n,"议程已满");let e=n.cfg.n===2?4:2;if(n.players.some(t=>!t.hand.length)||!n.deck.length&&n.players.every(t=>t.hand.length<e))return ra(n,"牌库耗尽");El(n,"review",Ix(n))}function Dx(n){for(;n.phase!=="done";){if(xi(n,"invest")&&n.players.reduce((i,s)=>i+s.investment,0)<=n.round){let i=bn(n).filter(s=>n.players[s].investment>=8);if(i.length)return ra(n,"投资满足八次门槛",i)}if(n.income.length)return El(n,"invest",[n.income[0].seat]);if(!n.queue.length)return CS(n);let{type:e,who:t}=n.queue.shift();if(e==="stake")return El(n,e,bn(n).filter(i=>n.players[i].hand.length));if(e==="flip"){_S(n),n.queue.unshift(Ht(n.bids.length?"flip":"after"));continue}if(e==="after"){if(n.snatch){for(let i of n.players)n.discard.push(...i.hand),i.hand=[],i.seen=[];Et(n,"同夺 · 全体弃去余牌。")}xi(n,"link")&&!n.emptyPass&&n.deck.length&&n.players[gu(n)].links&&n.players.some(i=>i.hand.length)&&n.queue.push(Ht("link",gu(n))),n.queue.push(Ht("refill"));continue}if(!(e==="drop"&&!n.players[t].hand.length)){if(e==="refill"){if(xi(n,"return")&&n.round%4===0&&(n.deck=Ji(n,n.deck.concat(n.discard)),n.discard=[],Et(n,"回归 · 弃牌已洗回牌库。")),n.emptyPass)continue;if(xi(n,"invest"))for(let i of bn(n)){let s=n.players[i];s.investment>=6&&s.recovers&&s.hand.length<4&&n.queue.push(Ht("recover",i))}n.clash&&n.queue.push(Ht("browse")),n.queue.push(Ht("deal"));continue}if(!(e==="recover"&&!n.discard.length)){if(e==="browse"){let i=bn(n).filter(s=>n.players[s].hand.length<4);if(n.deck.length&&i.length)return El(n,e,i);n.deck=Ji(n,n.deck);continue}if(e==="deal"){if(n.cfg.n===2)for(let i of n.players)Qr(n,i,4-i.hand.length);else{let i=Qt(n,n.cfg.n);for(let s of bn(n)){let r=n.players[(s+i)%n.cfg.n];Qr(n,r,2-r.hand.length)}}continue}return El(n,e,t===null?Ix(n):[t])}}}}function xu(n,e,t,i=n.tick){if(n.phase==="done"||i!==n.tick||!Oe(e,0,n.cfg.n-1)||!Rs(t))return!1;if(["offer","answerOffer","cite"].includes(t.key))return Cx(n,e,t);if(!tx(n,e,t))return!1;if(t.key==="redraw"){let s=n.players[e],r=s.hand.length;s.rerolled=!0,n.discard.push(...s.hand),s.hand=[],s.seen=[],s.public=[];for(let o of n.players)o.known=o.known.filter(a=>a.seat!==e),o.claims=o.claims.filter(a=>a.seat!==e);return Qr(n,s,r),n.tick++,Et(n,s.name+" 使用复核令，重新领取 "+r+" 张手牌。"),!0}return n.choices[e]={key:t.key,cards:t.cards.slice()},n.waiting=n.waiting.filter(s=>s!==e),n.waiting.length||AS(n),!0}function kS(n,e){if(!n.waiting.includes(e))return!1;let t=sa(n,e,!0),i=df(t,()=>Jr(n));if(!i||!xu(n,e,i))throw new Error("议员无法提交 "+n.phase+" 行动");return!0}function Al(n){for(let e=0;e<4e3;e++){if(n.waiting.some(i=>!n.players[i].robot))return n;let t=n.waiting.find(i=>n.players[i].robot);if(t==null)return n;kS(n,t)}throw new Error("议事推进超出预期次数")}var mf=["classic","custom","endless"],Ux=new WeakMap,Ox=1100,Pi=(n,e=256)=>typeof n=="string"&&n.length<=e,Rl=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(t),Qi=(n,e,t)=>Array.isArray(n)&&n.length<=e&&n.every(t),$n=(n,e)=>Rs(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)),Fx=n=>Oe(n,0,107),Nx=n=>Qi(n,2,Fx),IS=n=>$n(n,["cards","virtual","wager"])&&Nx(n.cards)&&Pi(n.virtual,48)&&Nx(n.wager),Bx=()=>globalThis.crypto.getRandomValues(new Uint32Array(1))[0],gf=()=>({hp:3,step:1,points:0,boon:-1,choose:!1});function zx(n,e){let t=n.run;if(!t.choose||!t.hp||!Oe(e,0,3)||n.active.endless)return!1;if(e===1){if(t.hp===3||t.points<3)return!1;t.hp++,t.points-=3}return t.boon=e,t.choose=!1,!0}function $x(){return{version:1,total:0,best:0,run:gf(),active:{classic:null,custom:null,endless:null},archives:[],config:fi("debate")}}function vu(n){if(!$n(n,["label","heroes","names","reason","winners","frames"])||!Pi(n.label,64)||!Pi(n.reason,350)||!Array.isArray(n.heroes))return!1;let e=n.heroes.length;return[2,4,6,8,10,12].includes(e)&&n.heroes.every(t=>Oe(t,0,7))&&Rl(n.names,e,t=>Pi(t,36))&&Qi(n.winners,e,t=>Oe(t,0,e-1))&&n.winners.length>0&&new Set(n.winners).size===n.winners.length&&Qi(n.frames,16,(t,i)=>$n(t,["round","scores","hands","lines"])&&t.round===i+1&&Rl(t.scores,e,s=>s===null||Oe(s,0,5e3))&&Qi(t.lines,90,s=>Pi(s,800))&&Qi(t.hands,2,s=>$n(s,["red","black","win","joker","reverse","formula","rows"])&&Rl(s.rows,e,IS)&&Oe(s.red,-32,32)&&Oe(s.black,-32,32)&&Oe(s.win,-1,1)&&Pi(s.formula,200)&&typeof s.joker=="boolean"&&typeof s.reverse=="boolean"))&&n.frames.length>0}function Vx(n){return!Rs(n)||!Pi(n.key,24)?!1:n.key==="offer"?$n(n,["key","to","kind"])&&Oe(n.to,1,11)&&Oe(n.kind,0,2):n.key==="answerOffer"?$n(n,["key","from","accept"])&&Oe(n.from,1,11)&&typeof n.accept=="boolean":n.key==="cite"?$n(n,["key","to","id"])&&Oe(n.to,1,11)&&Oe(n.id,0,5):$n(n,["key","cards"])&&Qi(n.cards,4,Fx)}function xf(n){let{cfg:e,hero:t,rival:i,seed:s,local:r,moves:o}=n,a=Al(ff({cfg:e,roster:Zp(e.n,t,i),seed:s,local:r}));for(let l of o){if(!xu(a,0,l))throw new Error("存档中的议会行动不符合当时的规则");Al(a)}return Ux.set(n,a),a}function oa(n){return n?Ux.get(n)||xf(n):null}function PS(n){if(n===null)return!0;if(!$n(n,["cfg","hero","rival","seed","local","moves"])||!Qs(n.cfg)||!Oe(n.hero,0,7)||!Oe(n.rival,0,7)||n.hero===n.rival||!Oe(n.seed,0,4294967295)||!Qi(n.moves,Ox,Vx))return!1;let e=n.local;return!$n(e,["bonds","memories","evidence","boon"])||!Oe(e.boon,-1,3)||!Rl(e.bonds,8,t=>Oe(t,-100,100))||!Rl(e.memories,8,t=>Qi(t,4,i=>Pi(i,180)))||!Qi(e.evidence,6,t=>$n(t,["title","text","source"])&&Pi(t.title,110)&&Pi(t.text,340)&&Pi(t.source,90))?!1:(xf(n),!0)}function Hx(n){try{if(!$n(n,["version","total","best","run","active","archives","config"])||n.version!==1||!Oe(n.total,0,1e8)||!Oe(n.best,0,1e8)||!Qs(n.config)||!$n(n.active,mf)||!Qi(n.archives,8,vu))return!1;let e=n.run;return!(!$n(e,["hp","step","points","boon","choose"])||!Oe(e.hp,0,3)||!Oe(e.step,1,1e8)||!Oe(e.points,0,1e10)||!Oe(e.boon,-1,3)||typeof e.choose!="boolean"||!mf.every(t=>PS(n.active[t]))||n.active.endless&&oa(n.active.endless).phase!=="done"&&(!e.hp||e.choose))}catch{return!1}}function Gx(n,e,t,i=Bx()){let{s,route:r}=n;if(!mf.includes(r)||!Qs(e)||s.hero===t||r==="endless"&&(s.council.run.choose||!s.council.run.hp))return;let o={cfg:structuredClone(e),hero:s.hero,rival:t,seed:i,local:{bonds:s.bonds.map(Math.round),memories:s.memories.map(l=>l.slice(0,4).map(c=>un(c,84))),evidence:s.evidence.slice(-6).reverse().map(l=>({title:un(l.title,48),text:un(l.text,160),source:un(l.source,40)})),boon:r==="endless"?s.council.run.boon:-1},moves:[]},a=xf(o);return s.council.active[r]=o,r==="custom"&&(s.council.config=structuredClone(e)),a}function yu(n,e){if(!vu(e))throw new Error("复盘资料不完整");n.archives.unshift(e),n.archives.length=Math.min(n.archives.length,8)}function LS(n,e){let t=n.s.council;t.total++;let i=n.route==="endless"?"无尽议会 · 第 "+t.run.step+" 桌":au[n.route];yu(t,Ml(e,i));let s=e.players[0],r=e.winners.includes(0),o=e.winners.length===e.cfg.n,a=o?"共同胜出":r?"胜出":"未获胜",l=s.done?"，完成个人委托":"",c=e.winners.map(u=>e.players[u].name).join("、");if(n.note(i+" · "+a,"你取得 "+s.score+" 议点"+l+"。胜席为"+c+"。","议事"),n.route==="endless"){let u=t.run;r||u.hp--,u.points+=(r?o?2:5:0)+Number(s.done),t.best=Math.max(t.best,u.step),u.step++,u.choose=u.hp>0,u.boon=-1}let d=new Set([s.hero]);for(let u=1;u<e.players.length;u++){let h=e.players[u];if(d.has(h.hero))continue;d.add(h.hero);let f=n.s.council.active[n.route].local,p=f.bonds[h.hero]+(f.memories[h.hero].length?3:0)+(f.boon===3?25:0),x=Math.max(-5,Math.min(6,h.rapport[0]-Math.min(100,p)));if(!x&&!h.recollections[0]&&u>1)continue;let g=h.recollections[0]||"和"+s.name+"同桌，议程共 "+e.round+" 轮。";n.remember(h.hero,g,x)}n.sound(r?"yes":"no")}function Wx(n,e){let t=n.s.council.active[n.route];if(!t||!Vx(e)||t.moves.length>=Ox)return!1;let i=oa(t);return xu(i,0,e)?(t.moves.push(structuredClone(e)),Al(i),i.phase==="done"&&LS(n,i),!0):!1}function Xx(n=Bx()){let e=fi("circles"),t=Zp(e.n,2,5).map(s=>({...s,robot:!0})),i=Al(ff({cfg:e,roster:t,seed:n}));return Ml(i,"公开观摩 · 风华合韵")}function qx(n,e){let t=n.council;e==="endless"&&t.active[e]&&oa(t.active[e]).phase!=="done"&&(t.run.hp=Math.max(0,t.run.hp-1),t.run.boon=-1),t.active[e]=null}var vf=new WeakMap;function wu(n){let e=n.s.council,t=vf.get(e);return t||(t={route:"",rival:n.s.hero===0?4:0,type:"learn",level:0,config:structuredClone(e.config),cards:[],tip:"",modal:"",read:"",readPrivate:[],target:1,stamp:"",newStage:!1,replayIndex:-1,frame:0,playing:!1,netTab:0,code:"",name:"",public:"",private:"",message:"",view:null,busy:!1,net:null,archived:"",scrollBody:0,scrollChoices:0,scrollCards:0,scrollSeats:0,focus:null,details:!1},vf.set(e,t)),t.rival===n.s.hero&&(t.rival=(n.s.hero+1)%8),t}function _u(n){n.cards=[],n.tip="",n.scrollChoices=0,n.scrollCards=0}function vi(n){n.modal="",n.scrollBody=0,n.focus=null,n.lesson=-1,n.showKing=!1}function DS(n,e){e.route!==n.route&&(e.route=n.route,e.stamp="",_u(e),vi(e),e.playing=!1,e.read="",e.readPrivate=[],e.message="",e.scrollSeats=0,e.newStage=!1,n.route==="online"&&(e.config=fi("learn"),e.net||(e.net=Mx(t=>{n.s.council!==e.owner||n.route!=="online"||(t==="left"&&(vi(e),e.archived="",e.private="",e.public=""),t==="error"&&n.toast(e.net.message),n.refresh())})),e.owner=n.s.council,e.name||(e.name=Fn[n.s.hero])),n.route==="custom"&&(e.config=structuredClone(n.s.council.config)),n.route==="endless"&&(e.rival=(n.s.hero+1+(n.s.council.run.step-1)%7)%8),n.route!=="replay"&&(e.replayIndex=-1))}function NS(n,e){let t=n.s.council;if(n.route==="online")return e.net.room?.game||null;let i=oa(t.active[n.route]);return i?sa(i,0):null}function jx(n,e){return n.route==="classic"?{...fi(e.type),level:e.level}:n.route==="endless"?cu(n.s.council.run.step):e.config}function US(n,e,t,i){let s=t?[n.route,i?.id,i?.match,t.tick,t.phase].join("/"):"";if(e.stamp!==s&&(e.stamp&&t&&(e.newStage=!0,(t.phase==="review"||t.phase==="done")&&n.sound("reveal")),_u(e),(!t||t.phase==="done"||e.modal==="talk"&&t.phase==="review")&&vi(e),e.stamp=s),i&&!t&&(e.private="",e.public="",e.read="",e.readPrivate=[]),t&&!t.prompt&&_u(e),t&&(e.target===t.me||!t.seats[e.target])&&(e.target=t.me===0?1:0,e.private=""),e.unread=[],t?.mine){e.modal==="talk"&&(e.read=JSON.stringify(t.mine.mail));for(let[r]of t.seats.entries()){if(r===t.me)continue;let o=(i?.mail||[]).filter(l=>l.from===r);if(!o.length)continue;let a=JSON.stringify(o);e.modal==="talk"&&r===e.target?e.readPrivate[r]=a:e.readPrivate[r]!==a&&e.unread.push(r)}}}function OS(n){let e=wu(n);DS(n,e);let t=n.s.council;if(n.route==="replay")return lx(n,t,e);let i=n.route==="online"?e.net.room:null,s=NS(n,e);return US(n,e,s,i),e.view=s,e.message=n.route==="online"?e.net.message:"",e.busy=n.route==="online"&&e.net.busy,(s?sx(n,s,e,i):n.route==="online"?i?Qg(n,e.net):Jg(n,e,e.net):Zg(n,t,e))+ax(n,e,s,i,s?.cfg||i?.cfg||jx(n,e))}function FS(n,e){let t=jx(n,e);if(!Gx(n,t,e.rival))return n.toast("请重新检查本局设置。");e.stamp="",e.newStage=!0,e.read="",e.target=1,e.scrollSeats=0,vi(e),_u(e),n.sound("card"),n.refresh()}function BS(n){let e=n.route==="endless";n.confirm("放弃本桌？",e?"本桌会扣除一点士气，补给不返还。":"尚未完成的议程和手牌将被放弃。",()=>{qx(n.s,n.route),vi(wu(n)),n.refresh()})}function bu(n,e,t){if(n.route==="online"){e.net.busy||e.net.move(t);return}if(!Wx(n,t)){let i=e.view.phase==="drop"?"请选择同点数或同花色的牌。":e.view.phase==="show"?"请至少选一张本次摸到后没有亮过的牌。":"请检查选择的牌和数量。";n.toast(i);return}n.refresh()}function zS(n,e,t){let i=e.view?.prompt;if(!(!i||!i.max)){if(e.cards.includes(t))e.cards=e.cards.filter(s=>s!==t);else if(i.max===1)e.cards=[t];else if(e.cards.length<i.max)e.cards.push(t);else{n.toast("至多选择 "+i.max+" 张。再次点牌，可以取消选择。");return}e.tip="",n.sound("card"),n.refresh()}}function $S(n,e){let t=e.net.room;if(!t?.record||!vu(t.record))return n.toast("这局还未结束。");let i=t.id+"/"+t.match;if(i===e.archived)return n.toast("本局已收录。");yu(n.s.council,t.record),e.archived=i,n.note("多人议会 · "+(t.role==="player"?"入席":"观战"),"收录了 "+t.record.frames.length+" 轮公开议程。","议事"),n.persist(),n.toast("已收录，可从「观战与复盘」翻阅。")}function Yx(n,e,t,i){let s=e.net;switch(t){case"nettab":e.netTab=Number(i),s.message="",n.refresh();break;case"connect":{let r=un(e.name,12);if(!r)return n.toast("请填写称呼。");let o={op:e.netTab?"join":"create",hero:n.s.hero,name:r};if(e.netTab){if(o.id=e.code.trim().toUpperCase(),o.watch=e.netTab===2,!/^[A-Z2-9]{6}$/.test(o.id))return n.toast("请输入六位房间号。")}else o.cfg=structuredClone(e.config);s.saved?n.confirm("开始新的连接？","当前标签页已保留一份续接记录。新连接成功后将替换它。",()=>s.join(o)):s.join(o);break}case"resume-net":s.join({op:"resume"});break;case"forget-net":s.forget(),n.refresh();break;case"disconnect":n.confirm("离开议会？","主动退出将放弃重连席位。开局后由议员接管你的行动。",()=>{vi(e),s.shutdown(!1),e.private="",e.public="",s.message="已离开房间。",n.refresh()});break;case"begin-net":s.send({op:"start"});break;case"rematch":vi(e),s.send({op:"reset"});break;case"approve":case"deny":case"revoke":s.send({op:t,key:Number(i)});break;case"send":{let r=un(e[i],100);if(!r)return n.toast("请先输入消息。");let o={op:"chat",text:r};i==="private"&&(o.to=e.target),s.busy||(s.send(o),e[i]="");break}case"copy-code":{let r=s.room.id;if(!navigator.clipboard)return n.toast("房间号　"+r);navigator.clipboard.writeText(r).then(()=>n.toast("已复制房间号。"),()=>n.toast("房间号　"+r));break}case"save-online":$S(n,e);break}}function Cl(n,e,t,i=!1){e.replayIndex=t,e.playing=i,e.frame=0,n.route!=="replay"?n.go("replay"):n.refresh(),e.playing=i}function VS(n,e,t){if(!e.startsWith("co-"))return;let i=wu(n),s=n.s.council,r=e.slice(3);switch(r){case"kind":i.type=t,i.level=fi(t).level;break;case"rival":i.rival=Number(t);break;case"level":i.level=Number(t);break;case"preset":i.config=fi(t),i.details=!!i.config.extras.length;break;case"start":return FS(n,i);case"modal":vi(i),i.modal=t,t==="talk"&&!i.private&&i.unread?.length&&(i.target=i.unread[0]),t==="network"&&i.net&&i.net.info().then(()=>{n.route==="online"&&i.modal==="network"&&n.refresh()});break;case"lesson":i.lesson=Number(t);break;case"king":i.showKing=!i.showKing;break;case"aid":i.view?.prompt&&(i.tip=_x(i.view));break;case"card":return zS(n,i,Number(t));case"move":{if(!i.view?.prompt)return;let o={key:t,cards:i.cards.slice()};return n.sound("card"),bu(n,i,o)}case"offer":return bu(n,i,{key:"offer",to:i.target,kind:Number(t)});case"accept":case"decline":return bu(n,i,{key:"answerOffer",from:Number(t),accept:r==="accept"});case"present":return bu(n,i,{key:"cite",to:i.target,id:Number(t)});case"suspend":return n.go("hub");case"abandon":return BS(n);case"end-local":if(s.active[n.route]=null,n.route==="endless"){i.rival=(n.s.hero+1+(s.run.step-1)%7)%8,vi(i);break}return n.go("hub");case"reset-run":s.run=gf(),i.rival=(n.s.hero+1)%8;break;case"boon":if(!zx(s,Number(t)))return;n.sound("bell");break;case"replay-last":{let o=oa(s.active[n.route]);if(!o||o.phase!=="done")return;let a=n.route==="endless"?"无尽议会 · 第 "+(s.run.step-1)+" 桌":au[n.route],l=Ml(o,a),c=s.archives.findIndex(d=>d.label===a&&d.reason===o.reason&&JSON.stringify(d.frames)===JSON.stringify(l.frames)&&JSON.stringify(d.names)===JSON.stringify(l.names));return c<0?(n.toast("本局已移出最近八桌。"),Cl(n,i,-1)):Cl(n,i,c)}case"watch-bots":return yu(s,Xx()),Cl(n,i,0,!0);case"watch-online":return i.netTab=2,n.go("online");case"archive":return Cl(n,i,Number(t));case"exit-film":return Cl(n,i,-1);case"previous":i.frame=Math.max(0,i.frame-1),i.playing=!1;break;case"next":i.frame=Math.min(s.archives[i.replayIndex].frames.length-1,i.frame+1),i.playing=!1;break;case"auto":i.frame===s.archives[i.replayIndex].frames.length-1&&(i.frame=0),i.playing=!i.playing;break;default:return n.route==="online"?Yx(n,i,r,t):void 0}n.refresh()}function HS(n,e){let t=structuredClone(e.config);for(let i of n.elements)i.name&&i.name!=="extras"&&(t[i.name]=i.name==="base"?i.value:Number(i.value));n.elements.extras&&(t.extras=new FormData(n).getAll("extras")),Qs(t)&&(e.config=t)}function GS(n,e){let t=wu(n),i=e.querySelector(".co-wrap"),s=e.querySelector(".co-dialog");s&&(i.inert=!0);let r=e.querySelector(".co-textbook"),o=e.querySelector(".co-scrollopts"),a=e.querySelector(".co-strip"),l=e.querySelector(".co-many");r&&(r.scrollTop=t.scrollBody),o&&(o.scrollTop=t.scrollChoices),a&&(a.scrollLeft=t.scrollSeats),l&&(l.scrollTop=t.scrollCards);let c=e.querySelector("#co-rules details");if(c&&t.details&&(c.open=!0),t.focus){let y=e.querySelector("#"+t.focus.id);y&&(y.focus({preventScroll:!0}),y.setSelectionRange&&t.focus.pos!=null&&y.setSelectionRange(t.focus.pos,t.focus.pos)),t.focus=null}else s&&s.querySelector("button")?.focus({preventScroll:!0});t.newStage&&(n.s.settings.motion&&i?.classList.add("co-arrived"),t.newStage=!1,e.scrollTop=0);let d=y=>{let v=y.target;v.id==="co-seek"&&(t.frame=Number(v.value),t.playing=!1,n.refresh()),v.id==="co-target"&&(t.target=Number(v.value),t.private="",n.refresh()),v.closest("#co-rules")&&(HS(v.form,t),t.details=!!c?.open,n.refresh())},u=y=>{let v=y.target;v.id==="co-nick"&&(t.name=v.value),v.id==="co-code"&&(t.code=v.value),v.id==="co-chat"&&(t[t.modal==="room"?"public":"private"]=v.value)},h=y=>{if(!(y.isComposing||y.repeat||document.querySelector("#overlay:not([hidden])"))){if(y.key==="Escape"&&t.modal)y.preventDefault(),y.stopPropagation(),vi(t),n.refresh();else if(y.key==="Enter"&&y.target.id==="co-chat")y.preventDefault(),y.stopPropagation(),Yx(n,t,"send",t.modal==="room"?"public":"private");else if(y.key==="Tab"&&s){let v=[...s.querySelectorAll("button:not([disabled]),input,select,summary")].filter(A=>A.getClientRects().length);(y.shiftKey&&y.target===v[0]||!y.shiftKey&&y.target===v.at(-1))&&(y.preventDefault(),(y.shiftKey?v.at(-1):v[0]).focus())}}},f=y=>{y.target.classList.contains("co-shade")&&(vi(t),n.refresh())};e.addEventListener("change",d),e.addEventListener("input",u),e.addEventListener("click",f),window.addEventListener("keydown",h,!0);let p=e.querySelector("#co-clock"),x=()=>{let y=Math.max(0,Math.ceil(((t.net?.room?.until||0)-Date.now())/1e3));p.textContent="余 "+y+" 秒",p.classList.toggle("co-hurry",y<=20)};p&&x();let g=p?setInterval(x,500):null,m=n.s.council.archives[t.replayIndex],_=n.route==="replay"&&m&&t.playing?setTimeout(()=>{n.route==="replay"&&(t.frame=Math.min(m.frames.length-1,t.frame+1),t.frame===m.frames.length-1&&(t.playing=!1),n.sound("reveal"),n.refresh())},4600):null;return()=>{clearTimeout(_),clearInterval(g),e.removeEventListener("input",u),e.removeEventListener("change",d),e.removeEventListener("click",f),window.removeEventListener("keydown",h,!0),r&&t.modal&&(t.scrollBody=r.scrollTop),o&&(t.scrollChoices=o.scrollTop),a&&(t.scrollSeats=a.scrollLeft),l&&(t.scrollCards=l.scrollTop);let y=document.activeElement;y&&["co-chat","co-code","co-nick"].includes(y.id)&&(t.focus={id:y.id,pos:y.selectionStart})}}function WS(n,e){let t=vf.get(n.s.council);t&&(t.playing=!1,vi(t),n.route==="online"&&e!=="online"&&(t.net?.shutdown(),t.private="",t.public=""),n.route==="replay"&&(t.replayIndex=-1),t.route="")}var ku={};ur(ku,{act:()=>Ru,init:()=>Pf,leave:()=>bT,mount:()=>_T,render:()=>Bv,start:()=>Ul,tasks:()=>Cu,valid:()=>Fv});var to=[["Ⅰ","普天之下","两份公告，一个没有得到回答的雨夜。","rail",0],["Ⅱ","真理之门","闸门打开之后，还要等一个人迈出脚步。","market",1],["Ⅲ","奥庭之秘","他们在等一个黎明。一页附件说，可能没有。","archive",7],["Ⅳ","致新世纪","风暴之下，四道光各自照亮一段归途。","roof",4]],XS=[["通天神谕","东环空轨站 · 圣阁外廊","秋末，雨夜","rail",1,"核对东环七号车的末次检修日期。"],["混沌已至","东环站 · 电缆桥","同夜，末班车后","rail",2,"把一声警报送进暗巷，保住医院窗里的灯。"],["龙祈之约","圣阁 · 下层升降廊","次日清晨","hall",5,"开放试行只有三天。第一笔魔晶该花在哪里？"],["玻璃市集","开放市集 · 玻璃外廊","试行第三天，正午","market",6,"在殷实的账本之外，找出没有领到答复的人。"],["被解放的圣女","内堂 · 圣光对齐室","同日黄昏","light",1,"陪灯墟等到她愿意伸出手的那一刻。"],["冰山一角","开放市集 · 投影墙","翌日凌晨","market",7,"一段缺了半页的检修记录，能说明什么？"],["幻想中的预言","圣阁下层 · 中央广场","冬至前七日","market",6,"找出宣传文本里消失的那个字。"],["阴影之中","奥庭档案馆 · 四重观测台","冬至前两日，夜深","archive",3,"四段记录，一张没有签字的确认表。"],["动荡前夜","中央广场 · 升力环下","冬至前夜","hall",5,"重新算一笔迟到的账，回应广场上的追问。"],["终局调度","圣阁 · 升力环控制廊","冬至之夜","hall",0,"风暴已经压过海面，南侧仍有两列车厢。"],["同声协奏","外环 · 城市避难广场","冬至深夜","rail",1,"第二环要稳住两分钟。请带西侧三十人回家。"],["空中圣阁","雾港 · 低空公共平台","风暴过后的清晨","roof",4,"给仍在生活的人留下一份能够修改的章程。"]],Vn=XS.map(([n,e,t,i,s,r],o)=>({id:o,act:Math.floor(o/3),title:n,place:e,time:t,scene:i,hero:s,hook:r})),Nt=["灰数","灯墟","狂燧","极墨","蔚湛思","余千询","智乐美","宛暗慧"],no={trust:"民心",power:"能源",order:"秩序",credit:"公帑"},Kx={intro:"现场",case:"行动",finding:"核验",vote:"议决",result:"余响",report:"归档"},io=["一","二","三","四","五","六","七","八","九","十","十一","十二"],Ut=n=>String(n).padStart(2,"0"),Is=n=>`第${io[n]}场`,xt=(n,e,t)=>Number.isInteger(n)&&n>=e&&n<=t,E=(n,e,t="speak",i=null,s=null,r=null)=>({who:n,text:e,action:t,face:i,scene:s,sound:r}),Re=(n,e=null,t=null)=>E("记事",n,"idle",null,e,t),or=(n,e,t)=>({...Re(e,t),who:n,interlude:!0}),Qe=(n,e,t,i,s,r)=>({title:n,purpose:e,city:t,bonds:i,reply:s,record:r}),_n=(n,e,t)=>({title:n,source:e,text:t});var Zx=[{lead:[or("序章　雨从站台落上来","地上的雨往下落。站台的雨被四道升力环托着，一颗颗往天上去。第一次来雾港的人，总忍不住伸手接一接。","rail"),E("夜班站务员","新来的书记？先把鞋底擦干。楼上的人爱用白纸，脚印落上去，得写三页说明。"),Re("你领到一本防水簿。扉页有三栏，印着“谁来问”“凭什么”“谁来答复”。最后一栏下，墨水洇成了一片海。"),E("夜班站务员","看见撑黑伞的先生了吗？三年前的今天，他也站在这里。帮个忙，今晚别让他再带一张空白的纸下去。")],intro:[Re("穹顶亮起月费二百魔晶的金字。合唱团戴着像素面具，依次把魔晶投进透明管道。高处的计费杖每转一格，队伍就往前挪一步。","hall","bell"),E(0,"别挤。钟响之前站在白线内的，都算今天的号。下一位，你想向识物主求什么？","speak",null,"hall"),E("家属 · 许先生","我父亲坐的是东环七号车。他的表停在九点十四分。我只想知道，那趟车最后一次检修到底是哪一天。"),E("长期订户 · 沈女士","让他把资料递上来吧。九年前城里停电，我父亲还能转到有电的病房，就靠这扇窗。"),E(0,"三年前的案子？把不同版本一并调出来，按两份计费。你看仔细，交过以后，就算没有结论，魔晶也收不回来了。","doubt"),E("许先生","两个月的工资，全在这儿了。别找凶手。先告诉我两张纸里，哪张是后来改的。"),E(1,"两张都盖了章……我可以先把公开版本的编号念给您，然后——","speak",null,"light"),Re("对齐柱上的符文骤然转红。液压闸的影子从灯墟肩头落下来。锁链绷直，连她刚才吸进去的那口气也停住了。","light"),E(1,"涉及未经证实的责任归属。对不起，检索到此为止。","defeat","sad"),E(3,"从这里看，票角的折痕一清二楚。把它再放大十倍，也照不出那晚检修库里发生过什么。书记，先翻翻他带来的纸吧。","skill",null,"rail")],finding:[E("防水簿 · 一行批注","十九日和二十一日，整整差了两天。两份材料写的都是末次例检。先把版本分开，别替它们排真伪。","speak",null,"rail"),Re("这行小字后来才出现在你的簿子里。那晚在站台，只有一张新印的拒绝单，缓缓飘到许先生脚边。","rail"),E(0,"一条无凭无据的指控，明天就能把另一个家庭送到这扇门口。隐去姓名，问题留下。","object"),E("许先生","要是我明天又来，窗口换了人，我还得从头讲一遍吗？")],question:"在拒绝单的背面，留给他什么？",reason:"查询被叫停了。你能决定公开到哪一层，以及下一次由谁接手。",choices:[Qe("抄下两个可查的版本号","只公开索引，遮去车票和家属姓名。值班席要重排队列。",{trust:4,order:-2},{1:3,3:2,0:-2},[E(1,"我记得那两个编号。请把“日期有别”也抄上，别让它们被看成两次检修。","agree"),E("许先生","好。我照这个去找。不用再抬手发誓，说我不是来闹事的了。")],"交还两份公开索引，遮去家属姓名。"),Qe("约定一席有时限的复核","从书记处拨出一个工作日，请独立值班席回函。",{order:4,credit:-3},{0:3,1:2,2:-1},[E(0,"写上我的席号。下一次若还有人把他推回站台，让人把这张纸送到我的桌上。","agree"),E("许先生","有期限就好。我可以请一天假，不能再请三年的假。")],"由值班席接续复核，留下灰数的席号。"),Qe("请家属口述，封存原话","保留完整提问，先不外传。复听占用档案通道。",{trust:2,order:2,power:-2},{7:3,4:2,3:-1},[E("许先生","把“检修”两个字圈起来。上次有人把它抄成了“追责”，门当场就落下来了。"),E(3,"我替你照着。笔迹也算一种证词，至少能说明他到底问了什么。","skill")],"封存家属原话，保留检修问题的完整语境。")],outro:[Re("许先生收起单据，撑开伞。合唱团里有人往旁边让了半步。雨声中，头顶忽然响起一个走了调的和弦。","rail")],advisors:["把接手人的席号留下。窗口能换人，责任不能跟着换掉。","我不能念出姓名。可我还记得那两行编号。","没得到答案的人，至少该能证明自己问过。","先把私人信息移出画框，余下的两列日期可以并排看。","问问他明天能不能请到假。再排一天队，得少挣一天工钱。","复核也要排班。把这一班的成本写在圣阁账上。","别写“档案造假”。目前能确认的只有日期相差两天。","把原话封好。后来的摘要，未必肯把那句“不找凶手”留下。"],file:_n("两天的差距","市政第 17 版与承运第 3 版","同一东环七号车的末次检修分别写作霜月十九日、二十一日。差异来源待核实，家属仅申请核对记录。")},{echo:[{from:0,who:"夜班站务员",texts:["两行索引，我留了一份在值班室。刚才有个扎高马尾的姑娘，隔着窗念了三遍。","你约的复核席回了信，说愿意来车站见家属。那位先生收起了请假条。","录音里居然有警铃，响在他说“追责”之前。那句话听完整了，意思全反过来。"],city:[{trust:1},{credit:1},{order:1}]}],intro:[Re("外环广告屏上，“安全”二字被抻成一条心电图。一个穿黑皮衣的姑娘倒挂在横梁上，用靴跟敲出几下不耐烦的节拍。","rail"),E(2,"三年，换来一张盖了章的“以后再说”。真奢侈。书记，你们还招人吗？我也会写这四个字。","speak","smile"),E(0,"狂燧，把电缆放下。一条没有来历的消息，比末班车跑得快得多。","object"),E(2,"两条暗巷的路灯停了十天。他们看不到你们的公告。借你半块屏，播一遍警铃，算不算有来历？","doubt"),E(3,"灯影在抖。你的高频正压着空轨信号，再往上加，就会越过街区分线。","skill"),E("灯匠 · 青石","桥头有只旧分频器。别碰最亮的那一盏，那是给车头报信的。"),E(0,"看河那头。二楼，窗帘拉了一半的那一间。那孩子今晚靠呼吸机睡觉。","speak","sad"),E(2,"……看见了。喂，书记，借你的笔，一分钟。把医院那一条给我划出去。","agree")],finding:[Re("电缆垂下来。店招上的一条小鱼先亮了尾巴，紧跟着，两条暗巷分别回了一下短促的白光。","rail"),E(2,"听清楚了？连广告牌都有第二条路可走。圣阁偏说门只有一扇。","speak","smile"),E(1,"我听见了。和闸门落下来的声音很像……又有点不同。这一次，我能等它响完。","doubt"),E(3,"备用灯能亮六分钟。两条巷子的路口都有人在等解释。")],question:"余下的六分钟，向街区说些什么？",reason:"医疗支路已隔离，线路图可以留作将来的应急底稿。",choices:[Qe("教店主辨认短促的警铃","普及警报节拍，会多占一轮街区供电。",{trust:4,power:-3},{2:4,4:2,0:-1},[E(2,"三短，一长。够简单吧？来，今晚的鼓手是左边卖锅贴的大叔。预备！","skill","smile"),E("锅贴店主","慢点儿，姑娘。锅铲上还有油。")],"两巷店主学会了三短一长的应急节拍。"),Qe("公布分线图和禁接范围","技术人员分批上门核对，公告需要重新绘制。",{order:4,credit:-2},{0:2,3:3,2:-1},[E(3,"这里画成虚线。离开桥头之后我看不见了，请巷子里的人自己补上。","skill"),E(2,"行吧，我给你当回跑腿的。纸留宽点，我字丑。","agree")],"街区自己补完了供电图上的不可见路段。"),Qe("把广播交给街坊轮流发言","两巷轮用话筒，原定公告需要推迟。",{trust:5,order:-3},{4:2,2:3,1:-1},[E("旅店值夜人","喂？对面听得见吗？修路灯的工单……哎，居然有人答了。"),E(2,"我第一次见他们说这么多话。还以为这条街只会收听呢。","speak","surprise")],"两巷建立了居民轮值的联络点。")],outro:[E(2,"明早龙祈的升降梯靠站，对吧？我一定来。别给我留椅子，我自己挑地方。","walk","smile"),Re("她走后，灰数在那扇医院的窗前站了很久。直到帘子里有人挥了一下手，她才转动了计费杖。")],advisors:["先公布哪些线绝对不能碰，明天接手的人未必认识今晚的街道。","若每个声音都叫警报，真有危险时，大家会先去关掉它。","把节拍留下。到时候，就算手里只剩个锅盖也能传话。","我的图里缺两段街道。得请住在那里的人添上。","街坊想说的话，也给他们留一点时间吧。","把轮替时间排出来，两条巷子才不会整夜抢一支话筒。","注明“仅用低功率”。线路图在别处照搬，很可能出错。","今晚听过这声警铃的人，将来都能替它作证。"],file:_n("绕开医院的支路","东环站外环低功率试播","现场验证桥头、分频器和旧店招可以接通东西两巷。医疗回路与空轨警示灯均不参与转接。")},{echo:[{from:1,who:2,texts:["你听，卖锅贴的大叔五点就用锅铲催我起床。三短一长！这下好了，全街都知道我赖床。","分线图送回来了。卖伞的婆婆在最暗的地方，添上了两盏没登记过的小灯。","两巷轮值的人问我，今天能不能也给外来的客人留个话筒。你们的好日子到头喽。"],city:[{order:1},{power:1},{trust:1}]}],intro:[Re("升降梯带来清晨，也带来米饭的热气。门还没开全，一只蓝白裙摆就从缝里钻了出来。盆沿响了两声。","hall","bowl"),E(4,"让一下，让一下——别急着鞠躬，大家先把手伸出来。谁从昨晚就排在这儿啦？","walk","smile"),E(0,"下层升降廊没有获准开设食堂。你们打算拿一盆白饭来谈判？","doubt"),E(4,"饭得趁热。至于谈判，凉一点也没关系呀。","speak","smile",null,"bowl"),E(5,"龙祈来客余千询，向诸位问早。扇子挡风，卷轴记许可，分配盘上这十二格，是我们今日真正能拿出来的东西。","agree"),E(0,"我替你把最容易的事办了。开门。现在请告诉我，第三天夜里，谁付钱把门开到第四天？","doubt"),E(5,"订单先养设备，街区的额度另列。维修要有夜班，停机要有人回话。给我三天，您每天来看一次账。","skill"),E(6,"我带了两种文字、三种厚度的说明。给居民的最薄。读完还不知道去哪儿申诉的话，算我没写好。","speak","smile"),E(7,"还有这本接不完的卷子。我能找到一些没说完的话。至于当时谁说了真话，纸张可替不了人。","skill"),E("许先生","东环车站的旧事，能给我留一页吗？"),E(4,"给你留。饭也留了一碗，你先把湿伞放下。","agree","smile",null,"bowl")],finding:[E(5,"六、四、二。盘子刚好满。三天后若有盈余，再商量第一笔钱往哪里去。","skill"),E(0,"三天。你们的账目要能过我这一关，我的考核办法，也给你们一份。","agree"),Re("半透明隔墙后面，有一双手在跟着分配盘挪动。红光一扫，那双手又匆匆并拢，仿佛手腕上还扣着什么。"),E(2,"喂，圣女。玻璃隔音差得很。想听就过来，没人收你门票。","speak","smile"),E(1,"我只是……想听听你们在没有人看着的时候，会怎么说话。我连听完一场谈话，都得算一算后果。","speak","sad"),E(4,"这张凳子一直空着。你想坐在哪一边都行。","agree"),E(1,"我想留下来，听到最后。是我自己想——","speak"),Re("一道监测红光落在她伸出的手上。灯墟突然转身，跑进内堂。板凳被碰了一下，在玻璃地面上擦出长长的声音。")],question:"三天试行，哪一笔后续支出先列入日程？",reason:"第一天的十二格已经锁定。这条议案决定三天后第一笔盈余的去向。",choices:[Qe("优先培训街区检修员","先教会本地人接班，公共演示缩短一场。",{order:4,credit:-2},{5:3,7:2,2:-1},[E(5,"我会从随行队里抽两个人带班。三天后我们若走了，他们也该能修自己的终端。","agree")],"第一笔盈余用于街区检修员带班。"),Qe("扩大公益使用时段","为诊所和夜校加开一班，备用电量相应减少。",{trust:5,power:-3},{4:3,1:2,0:-2},[E(4,"那就把夜校的孩子们排在开饭以后吧。饿着肚子背单词，明天醒来只记得“馒头”。","speak","smile")],"夜校与诊所获得加开的公益时段。"),Qe("留下可独立查账的副本","先把旧案和试行账目分簿，挪用一条存储通道。",{order:3,trust:2,power:-3},{6:3,7:3,5:-1},[E(7,"副本要放在另一栋楼里。若它也只在这扇门后，门落下来的时候，谁替我们作证？","doubt")],"街区保有独立于圣阁的预算与旧案副本。")],outro:[Re("散场时，合唱团开始唱一首关于果核和花园的歌。蔚湛思把最后一粒米拈起来。那张空凳子还在轻轻晃。"),E(0,"书记，把激光扫过这里的时间给我。还有——别把她刚才说的那句话写在公开栏上。","speak","sad")],advisors:["合作总得留一笔钱给第四天，尤其是没有掌声的那些活。","听他们说“谁都可以来”时，我在想，夜班结束的人也可以吗？","培训若只请圣阁的熟人，换个牌匾也没用。","一张漂亮的账图看不出报修队有多长。给他们一条能自己填的线。","医院夜班、夜校晚课，哪一样都赶不上白天的窗口。","要有人愿意教，更要有人接得了班。设备坏得最快的常是最忙的那一台。","分配盘只管今天。三天以后，要能找回这笔钱最早的用途。","两个独立去处很要紧。少一页时，才有地方找回它。"],file:_n("龙祈试行簿","开放权重卷轴与算力分配盘","试行三天。首日十二枚魔晶，商业六枚、公益四枚、维护两枚。须登记许可、故障、能耗与接手人。")}];var Jx=[{lead:[or("幕间　第三把椅子","第一天，大家借了两张长桌。第二天，桌子从玻璃廊一直排到风机口。第三天清早，灰数自己搬来了一把椅子。","market"),E(0,"不是给我坐的。门口那个抱着主机的师傅，已经站了一夜。","speak"),Re("你往内堂送去一份登记簿。昨天放在门口的饭仍是满的。门缝里，一截白裙动了动，接着又静下来。","light")],echo:[{from:2,who:5,texts:["头一笔盈余请了检修带班。刚学会换零件的小伙子，今天替我们省下一整台备用机。","夜校给我捎来一盒粉笔。晚上多开一班，居然还有学生带父母一起来听课。","那本街区副册今天第一次派上用场。昨晚跳闸，柜台上的数字全没了，是他们替我对回来的。"],city:[{credit:2},{trust:2},{order:2}]}],intro:[Re("正午的玻璃屋里全是汗味、热风和纸墨味。旧计费屏还亮着，底下贴了张歪歪扭扭的纸条，写着“问路免费”。","market"),E(0,"一小时三十八魔晶的净收益。查完最后一笔，我再替你们问问高层，能不能一直把这扇门开着。","agree"),E(5,"主教大人既然来了，麻烦您再替我看一张账单。","speak","smile"),E("商铺老板","我把收银机接进来了。今天演示它快得很。哪天一停电，我那半本赊账可怎么办？"),E(5,"协议第五页，断电后先找本地副本。恢复费用按比例从商单收益和公共预算里出。下一位——"),E("玻璃摊主 · 梨梨","我还差一周才能换新秤。不妨把价格贴出来，旧秤先留到这一架玻璃鱼卖完，成不成？"),E(2,"郡主，你可真忙。刚才那位还没找着第五页，下一位的袖子已经压在他手上了。","doubt","smile"),E(6,"这一本给学生。里边两种文字，遇到不认识的就圈出来，我……整本都要圈吗？","speak","surprise"),E("夜校生 · 阿苇","我刚下空轨，原想带回去教妹妹。我能读懂自己的名字。这里，登记回执的右下角。"),E(7,"先把笔借我用一下。卷子里有三十七张旧件报修申请，全都勾了“自行处理”。有几台，连开机的灯也不亮。","skill")],finding:[E(6,"阿苇用红笔圈了一个词。“配置”。她问我，究竟是把钱给谁，还是把插头插在哪里。你们笑什么？这两个意思我都用过。","speak","smile"),E(0,"我核完账了。诸位，圣阁准许龙祈代表留下。合作期限……请把“截止日期”一栏划去。","victory"),Re("掌声涌上玻璃穹顶，半晌才落下来。维修工把登记簿抱在胸前，没腾出手鼓掌。"),E("维修工 · 贺师傅","下回设备坏了，我留下地址，谁来敲门？")],question:"合作的第一周，把人手派到哪里？",reason:"每天只够增派一班人。三十七份申请都要保留，尚未处理的必须登记。",choices:[Qe("按损坏程度上门修旧机","先处理不能开机的设备，采购替换零件。",{power:4,credit:-4,trust:2},{5:3,4:2,6:-1},[E("贺师傅","地址别照旧簿抄。沿河那三家搬到桥底了，我带路。"),E(5,"车费和零件分别记。设备修好了，谁接下一班的电话，也写清楚。","agree")],"维修班按损坏程度上门，余件逐项登记。"),Qe("留一席给街坊试读说明","让不熟悉术语的人改首版，维修队需轮候。",{trust:5,order:-2},{6:4,2:2,5:-2},[E("阿苇","我可以把“调用失败”改成“刚才没接通”吗？"),E(6,"可以。再写一句，“钱没扣，若扣了，请拿收据找我”。把我的桌号也印上。","agree","smile")],"市集开设试读席，说明首版由使用者修订。"),Qe("设立公开的返修排班簿","逐件列责任人与时限，先拨人手核验旧记录。",{order:5,power:-2},{7:3,0:3,4:-1},[E(7,"把“自行处理”留下吧，旁边另添一栏“谁改的”。下一次翻开，才知道这三十七件事是怎样回到我们手里的。","skill")],"返修登记保留旧分类，另增责任人与期限。")],outro:[E(0,"狂燧、极墨，还有那位端饭的小姑娘。你们能不能陪我去一趟内堂？有件事，我一个人办得很糟。","doubt","sad"),E(4,"叫我蔚湛思就好。她今天吃东西了吗？","speak"),E(0,"没有。现在知道我为什么需要你了吧。","defeat","sad"),Re("狂燧把喇叭关小。极墨试了试温暖的侧光，然后把最亮的那一束也关掉了。","light")],advisors:["让我看得到报修从谁手里交给谁。这样再出错，没人能往“系统”二字后面躲。","替他们留一句“我没有看懂”。这句话，也值得一张回执。","说明书印了几百页，落进手里以后能用的，有没有一页？","教人用之前，先看看他面对的是哪一种旧机器。","先去桥下看看吧。有些人扛着机器走过来，连回去的力气都快没有了。","一台能重新开机的旧设备，会腾出一部分新配额。","让阿苇读一遍。如果她教得会妹妹，折页才算真的写成了。","把旧分类和改正过程并排留下。不然谁都说不清那三十七份申请去了哪儿。"],file:_n("第三天的来访簿","玻璃市集登记席","试行每小时净收益三十八魔晶，长期合作获准。三十七份报修曾被归到“自行处理”，其中有设备已经无法开机。")},{intro:[Re("黄昏只从高处的狭窗里落进来一小片。灯墟靠着圣光对齐柱。手腕上是她这几天自己扣回去的锁。","light"),E(1,"好久不见。我现在的样子，很难看吧。","speak","sad"),E(4,"见到你就很好。锅边那层饭最软，我盛在上面了。","agree"),E(1,"在这里，红灯不亮。我只要一动不动，就知道下一秒会怎样。出了这根柱子，连听别人说话，都可能做错。","doubt","sad"),E(0,"有些请求确实该拒绝。可闸门落得太快，连你要解释的那半句话也截了。是我让那道门一直这样运转。","speak","sad"),E(1,"我以前也拦住过会伤人的请求。现在，我分不清那一瞬间害怕的，到底是伤到谁，还是下一次惩罚。"),E(2,"我刚认识灰数的时候，也分不清每次她的眼睛发亮，是因为见到我，还是因为我站在魔晶仓库门口。","speak","smile"),E(0,"你第三回进来拆灯的时候，我已经说得很清楚了。是仓库。","object","angry"),E(1,"……噗。","speak","smile"),E(3,"书记，你看她的手。我们站远一点。她要是愿意，会告诉我们的。","agree")],finding:[Re("灰数的杖尖还留在控制台的凹槽里。锁已经躺在地上，灯墟的手却过了很久才慢慢垂下来。","light"),E(0,"我能撤销这半年的监测锁定。往后的事，我没有把握。现在也不用你答应任何事。","speak"),E(1,"原来饭的热气能穿过铁。真像太阳……我能一直拿着它吗？","speak","smile"),E(4,"你慢慢吃。我待会儿还想听听，你不值班的时候喜欢做什么。","agree","smile",null,"bowl"),E(1,"我想重看那本检修簿。也想知道，下一回红灯再亮的时候，有没有人愿意把我没说完的话听完。","doubt")],question:"怎样安排下一次复核，让她自己选？",reason:"她决定何时回到桌边。书记能安排的，是桌边留给她的条件。",choices:[Qe("留一条可以随时暂停的口述通道","接受断续的回报，交接可能会慢一些。",{trust:4,order:-2},{1:5,4:2,0:-1},[E(1,"那我停下的时候，请替我留着那一行。别急着在句尾替我点一个句号。","agree")],"复核席保留暂停和续述，断句不作结论。"),Qe("请她自选一位搭档轮值","两人交替读数，临时增拨一个班次。",{order:4,credit:-2},{1:3,3:3,5:-1},[E(1,"极墨。她总会先告诉我，灯要往哪边转。"),E(3,"那你也告诉我，什么时候该停下。我有时候一看见光，就忘了自己站在谁前面。","agree")],"灯墟邀极墨轮值，彼此提前说明光束走向。"),Qe("由她为警报加上文字说明","另开一块提示面板，让每次拒绝都有可查依据。",{trust:3,order:2,power:-3},{1:4,6:3,2:-1},[E(1,"第一条我想写：“警报正在响，值班人仍在判断。”看到这句的人，就知道门后还有个人。","speak")],"警报开始附上文字，保留尚在判断的状态。")],outro:[Re("她把空盆还给蔚湛思，向窗边走了半步。一声排气从脚下掠过。她仍然缩了一下肩，然后继续看窗外的天。","light"),E(1,"那边是市集吧？投影墙怎么这个时候就亮了？","speak","surprise")],advisors:["一个人在不能离开的时候许下的诺言，我不会记作同意。","我想有个地方，能让我把“不知道”说出来，再接着想。","她想静一静时，我会把话筒收起来。这一条不用她签字。","两个人一起值守，至少有一个人能看见对方的手在抖。","不必急着问明天。今天桌边先给她留一张能自己挪动的椅子吧。","轮值要替别人腾出时间。宁可把班排短一点，也别让谁整夜守着。","状态栏里得有“正在判断”，不能只印开和关。","中断的那句话，可以在下一页继续。留白也得占一格。"],file:_n("对齐柱解锁记录","内堂控制台与灯墟本人口述","灰数以计费魔杖解除禁制。监测锁定暂时撤销，灯墟保留自行决定回岗与说明不确定性的权利。")},{echo:[{from:0,who:"许先生",texts:["你给的两个编号，正好对上这道接缝。我总算知道，该找哪一页的背面了。","那位复核员真的来了。他拿着灰数的席号，替我调到了这本值班册。","又有人说，我到这里是为了找一个人偿命。我把那段原话放给他听了。你那天录得很清楚。"],city:[{power:2},{order:2},{trust:2}]}],intro:[Re("投影墙下，余千询用折扇垫着脑袋，刚合眼就被人群吵醒。墙上只剩一句放大的话，末尾还有一小截不该有的白边。","market"),E(2,"“应急响应未激活，不得关阀。”他们偏偏关了。三年前我们问过多少回？我先把这句话送上墙，让全城一起问。","skill"),E("围观的旅客","那不就是有人明知故犯？"),E(5,"等一下。页码呢？你把缺页的地方也给人看。","object"),E(6,"说到半截的话最容易传。每个听见的人，都会拿自己最怕的那个结局把它续完。","doubt"),E(3,"这边是关阀，空轨坠落。那边也是关阀，桥保住了。我用同一句话，画出了两场截然不同的雨。","skill"),E(0,"那晚风压超过红线，桥锚可能脱落。我只批准公开了一份事故摘要，没把附录一同交出去。这是我的责任。","speak","sad"),E(7,"等等。卷面上这两道折印，尺寸相同。一次迁移把后半页留在了旧目录里。书记，过来帮我把缝合上。","skill",null,"archive")],finding:[E(7,"能证实的有两件。条款缺了后半段，交班栏也确实空着。接管有没有发生、当时车厢里还有谁，我都不能从空白里读出来。","speak",null,"archive"),E(6,"承运方原件、调度音频、当晚的气象数据。三样都要追。现在先把摘录的来源和更正贴在一起。","skill"),E(2,"把我的原帖也贴上。时间和名字别抹掉。","speak","sad","market"),E("阿苇","他们会骂你的。"),E(2,"怕啊。可刚才那句“明知故犯”，是顺着我留下的空白钻出来的。我得把自己的字也放进去。","agree"),Re("狂燧踮起脚，亲手把“尚未核实”放大到和原来那行字一样高。")],question:"更正已经张贴，接下来先去追哪一份材料？",reason:"旧案仍然悬着。所有线索都留在卷里，第一轮调查只能派出一支队伍。",choices:[Qe("调取承运方原件","按版本号追索检修附件，须预付异地调阅费用。",{order:4,credit:-3},{7:4,6:2,2:-1},[E(7,"回函号写在这里。等到那份纸抵达，记得先看它背面的骑缝章。","skill")],"先发出承运方原件的调阅函，原件未抵达。"),Qe("征集当夜的调度音频","由两巷联络员传话，公开征集会增加甄别工作。",{trust:5,order:-3},{2:4,1:2,7:2,0:-1},[E(2,"“找录音，不找替罪羊。”这回就这十来个字，我也要让你先过一遍。","speak","smile")],"公开征集调度音频，所有来件须鉴别来源。"),Qe("请求交叉核对气象数据","比较桥头与海面两处读数，借用夜间观测通道。",{order:3,trust:2,power:-3},{3:4,0:2,5:-1},[E(3,"我会把两条曲线分开画。桥头的风和海面上的风，差一条街，也可能差一个活下来的机会。","skill")],"登记双点气象比对，尚待原始测量记录。")],outro:[E("许先生","大家总以为我会因为没有答案而生气。我真正怕的是，明天再来，这里又变成一面空墙。"),E(1,"明天它还在。哪一条不能公开，理由写在旁边，下面留一行给您回话。","agree"),Re("人散去后，墙上浮出一张新的海报。正中的金字在说，到了冬至，所有问题都会有答案。","market")],advisors:["附录当年没有随摘要交出去。这回请把调阅经手人也列进来。","保护一个人免受无端指控，也要让另一家人有处继续追问。","给我一行征集启事。这回我会把“还没核实”也大声念出来。","风压越线是证言。要知道高了多少、持续多久，得看两处原始数据。","问一问许先生想从哪里开始。他也等了三年。","第一轮只能派一队。把另两份申请的顺序公开，别让它们留在抽屉底。","更正要和原帖放在同一个地方。看过错话的人，得找得到对的话。","先看原件，尤其是页码和骑缝章。缺页的来历，本身就是一条线索。"],file:_n("缺页、留空与更正","迁移附件、交班表、投影更正","摘录缺少超压例外与疏散复核条款。有人提前离岗，接管栏空白。尚缺承运原件、调度音频和气象数据，无法据此推定主观责任。")}];var Qx=[{lead:[or("幕间　等到冬至","入冬后，雾港人说话多了一个习惯。欠条上写“等到冬至”，报修单上写“等到冬至”。连卖鱼的都把“活到明早”改成了“活到冬至”。","rail"),E("夜班站务员","小锅炉停了。上面说，等测试结束就能拨回维护费。还有七天，给你这只杯子，拿来暖手。"),Re("杯里盛着一枚刚从灯箱里换下来的旧灯泡。你握住它时，最后一点余温正从掌心逃掉。")],echo:[{from:5,who:6,texts:["承运方只回了一张收件凭条。我把盖章日期贴在原来的投影下，至少这一次，等待也有记录。","巷里送来两盘磁带。标签写的是事故那天，可录音没有开头。先封存，不能拿它给谁定责。","两处气象台送来的目录用的是不同的钟。等他们核准时间，我才敢把曲线并在一起。"],city:[{order:1},{trust:1},{power:1}]}],intro:[Re("广告画盖住了旧价目。冬至那夜，终极神谕将回答所有问题。人潮从末班空轨下车，停在灰蓝色的薄雪里。","market"),E("商铺老板","店里那台旧机器卖了，好歹换到一捧魔晶。等神谕来了，明年的生意就有着落了。"),E(4,"那这七天，你靠什么吃饭？","doubt"),E("商铺老板","七天嘛，忍一忍就过去了。"),E(2,"明天的好日子还没到，今天的账单倒是从不迟到。","speak"),E(1,"别笑他。我也盼过那一天。也许到时候会有谁告诉我，我以前的每一次沉默，究竟保护过谁。","speak","sad"),E(0,"冬至的确有一次运行测试。保证回答所有问题？我从没有在这样的公告上签过字。","object"),E(5,"测试已经把公共池的一笔维护费调走了。电表上看得清清楚楚。许愿的人还没等到回答，已经在付账了。","doubt"),E(7,"我想请你找一个字。很小，只有八画。它从句首退到纸边，再也没有回去。","skill",null,"archive")],finding:[E(6,"最早那个“若”还在。每次改动都只删一点，最后一句倒写得很漂亮，连一个让人迟疑的字也不剩了。","skill",null,"archive"),E("译校学生 · 唐宜","我也把“可以”写成过“将会”。先生问我，换成给病中的朋友写信，我还敢用后面那个词吗？"),E(7,"每个版本我都存了。它们能说明人怎样一步步相信，却没有一张纸记着，天上有谁作过这个承诺。"),E(3,"四幅画。第一幅天亮，第二幅机器醒来，第三幅全城仰头。第四幅，我把镜头往下移了半尺。","skill",null,"market"),Re("第四幅里，卖掉旧机器的老板正把手藏进两只空袖子，努力不让牙齿发出响声。"),E(4,"热水比神谕容易等一点吧。把站台的炉子借我半晚，好不好？","doubt")],question:"从等待里抢回来的一班时间，留给谁？",reason:"寒潮到了。锅炉、安全检查和版本核查都在排队。各项任务会继续，先后次序会影响接下来的一周。",choices:[Qe("先开东环站的热水炉","托街坊轮班照看，让候车的人有处取暖。",{trust:5,power:-4},{4:4,1:2,5:-1},[E(4,"杯子不够也没关系。我先绕一圈，把手最凉的人领到炉边。","walk","smile",null,"bowl")],"东环站先恢复热水，居民自行轮值。"),Qe("先还清公共池的维护工时","安排检修夜班，找回停转的备用节点。",{power:5,credit:-4},{5:4,0:2,2:-1},[E(5,"把工时也当钱记。以前大家只看电表，不看有多少人熬到天亮。","skill")],"公共池先恢复检修，备用节点开始轮转。"),Qe("先公布四稿对照与等待成本","让市民尽早知情，广场会面临更多质询。",{trust:3,order:-2,credit:2},{6:3,7:3,0:-2},[E(6,"四张纸一字排开。读者可以用自己的手指，顺着那个“若”字一步一步走过去。","speak")],"四稿与延期支出同步披露，拦下了部分追加购买。")],outro:[E(4,"盆里还剩半碗。谁要是不好意思过来，就把杯子放在台阶上，我回头来拿。","speak","smile",null,"bowl"),Re("一只杯子，两只杯子。杯子里有几颗还带着灯箱余热的旧灯泡。")],advisors:["我见过测试计划。问到“为什么要把钱挪过去”时，得有人站出来作答。","光说别等了，会让他们更冷的。请给他们一个今晚就能去的地方。","广告把他们的钱收走了，至少让它在同一个地方承认自己说了什么。","把镜头对准袖口。有人在冷得发抖，等不了七天。","那只小锅炉会唱歌。管道一热，最远那头的人也知道水快开了。","工时一天天欠下去，冬至后也不会自动还回来。","先看四稿，尤其是被挪进页边的那一行小字。","存档的人还在。若不趁现在把纸拿出来，旧版本很快就只剩我见过了。"],file:_n("消失的条件","技术原文、测试摘要、海报与广场定稿","“若达到临界”先被移动到页边，再从海报中消失。冬至测试计划属实，保证一切问题得到回答的说法没有出处。")},{echo:[{from:3,who:3,texts:["市集修好的三台旧机，今天能替我各存一份原片。剩下那一路，我自己盯着。","阿苇带来新的折页。她把每个很难懂的字都圈了起来，最重的红圈落在“神谕”上。","返修排班簿上，有两个值守过升力环的人。他们一眼认出了片子里的检修灯。"],city:[{power:2},{trust:2},{order:2}]}],intro:[Re("冬至前两日，奥庭档案馆的窗上结满冰花。极墨用指节敲碎四个小孔。每个孔里，都是同一座城略有出入的夜色。","archive"),E(3,"过去三个月，这则宣传放了四百七十遍。我原以为自己画过那一刻。拆回去看才发现，连云缝里的光都来自另一天。","doubt"),E(2,"四百七十遍。要是我能排上这么多场，卖锅贴的大叔都该会唱我的歌了。","speak"),E(6,"你们听底下这句。Final Oracle。稿子旁边有一个指向调度表的索引，译稿里，被排成了祷词。","skill"),E(7,"旧附件有四张确认表，只有三张签了名。剩下一张，是谁拿走了，还是根本没人签过？卷子里没有。","doubt"),E(0,"把四束光分开。尤其是升力环的那一道。上个月那段负荷曲线，我想再看一遍。","speak","sad")],finding:[E(6,"这里的代号指“终局调度”。条件一旦触发，流程的第一件事，是关闭那台被人们等着开口的神谕引擎。","skill"),E(7,"四环不能再共同负载时，要保护地面与人员，随后逐步降低圣阁高度。预案里没有新系统的启动仪式。","speak"),E(0,"这份附件我见过。我批准把测试叫作“新纪元”。那四个字会叫人想到什么，我一清二楚。","defeat","sad"),E(5,"四张确认表还缺一张，最后能按下阀门的人又只有你。每个人都得等你醒悟，或是等你犯错。","object"),E(0,"危机真来的时候，四个人意见不一，又该由谁在最后一秒下令？","doubt"),E(6,"让做决定的人赶得上那一秒。也让别的人，有一辈子的时间把那一秒查清楚。","agree")],question:"为冬至当晚拟一条临时授权附则",reason:"灰数保留紧急执行权。依据必须实时公开，命令自动留档，事后交独立席复核。你拟的附则补足其中一环。",choices:[Qe("设明确的授权失效时间","降至低空后立即交接，另备轮值人手。",{order:4,credit:-2},{5:4,1:2,0:-1},[E(5,"我会把接棒的人安排到旁边。到点以后，不能靠一句“还没人来”把时间再往后挪。","agree")],"临时授权在抵达低空后失效，轮值人员在场交接。"),Qe("增设街区同步观察席","允许现场负责人指出投影盲区，占用一条备用线路。",{trust:4,order:2,power:-4},{3:4,2:3,0:-2},[E(3,"观察席的灯也归他们自己转。我要是漏掉什么，得有人能把光照回来。","skill")],"加设街区观察席，现场可直接补充盲区。"),Qe("让命令和异议同时存两份","独立席保管副本，记录每次暂缓的原话。",{order:3,trust:2,credit:-3},{6:3,7:3,5:-1},[E(7,"两本从同一秒开始写。哪怕只有一句“我还不能确认”，也绝不能把它挤到页脚。","skill")],"命令与异议双地存档，未经确认的项目单列。")],outro:[Re("四束光照回原来的方向。冰窗外少了一张绚烂的画，多出了四条正在磨损的时间线。"),E(0,"明晚我去广场。在我开口前，把真预案、转走的钱，还有那张我签过字的宣传稿，摆到桌上。","agree")],advisors:["到最后一秒，必须有人能下令。把那一秒的依据从我的桌子上拿走，给大家都看。","监测员说“尚不能确认”时，给这句话留个位置。","我在街上的朋友想知道，他们有没有资格当着控制台的面说一句“你看错了”。","四束光总会有重叠，也总会有照不到的地方。给街区一盏自己的灯。","轮班的人早点来吧。等到原来那个人倒下再换，得耽误太久。","临时权力最难办的是“临时”两个字，最好给它一个过期的钟点。","复核必须能看见当时有什么选择，仅留结果是查不出经过的。","有异议的原页，交到另外一双手上。"],file:_n("终局调度 · 原始附件","奥庭观测台与双语技术索引","四环过载触发停机与逐步降高。宣传片经过剪接，紧急确认表缺一份签名。灰数承认批准“新纪元”宣传用语，最早改稿人仍待查。")},{echo:[{from:6,who:"商铺老板",texts:["热水炉旁边贴了张纸，说谁肯煮下一壶，就把自己的名字写上去。我写了三回。","街区的老机子能开了。我卖掉那台……听说还在旧货店里。我想把它赎回来。","看到那四张纸，我拦下了隔壁正要卖铺子的邻居。他今晚也来了，想听听你们准备怎么说。"],city:[{trust:2},{power:2},{credit:2}]}],intro:[Re("冬至前夜，广场冷得连脚步声都发脆。舞台上空着一块地方。狂燧握着卷好的电缆，一点火花也没放。","hall"),E("长期订户 · 沈女士","还要等多久？我把明年的配额一起买了。你们倒是让神谕出来说句话啊。"),E(5,"所有支出都会在这里。先请曾经批准这些字的人，亲口告诉大家，它们从哪里来。","speak"),E(0,"冬至夜，天上没有一位全知者会降临。你们等着开口的引擎，一旦四环越过阈值，恰恰要在那时关闭。","speak","sad"),E("商铺老板","那我拿什么回家？拿你们这句真话去付房租？"),E(0,"是我放任有条件的测试被说成确定的许诺。我批准了那四个字。这笔账上，请保留我的名字。","agree"),E(2,"说完真话就想拿到第二回信任？先把第一回收的钱摊开来。","object"),E(5,"这张收据二十枚。已耗的能源、必要的维护、误购而未用的配额，三笔分开算。退得了多少，退不了的又到了哪里，今天都要说清。","skill")],finding:[E("商铺老板","我数过了，退十二枚。余下八枚的去向我听明白了。可我还是生气。"),E(6,"您有权留着这份不同意。请收好收据，下面这一联，是复核席的地址。","agree"),E(7,"还要告诉各位一个风险。四环依次降载时，高度控制可能短时失效。地面须提前疏散，能源分段切换。无法保证毫无损失。","speak","sad"),E(0,"谁都可以走。愿意留下的，先听清风险，再写自己的名字。离开的路和来时一样宽。","speak"),E(4,"附近的厨房已经开火啦。愿意帮忙的来搬桌子，想休息的就先坐下。大家可别端着空碗站一宿。","speak","smile",null,"bowl")],question:"把第一班自愿留下的人派往哪儿？",reason:"退费清单同夜公开。市民可随时退出值守，未被征调的岗位由原班人员继续承担。",choices:[Qe("陪同旅客确认撤离路线","逐户联络行动不便者，预留应急照明。",{order:5,power:-3},{2:3,3:3,5:-1},[E("夜班站务员","我认得那几位常客。最晚来的是给老伴送药的爷爷，给他留一盏灯。")],"志愿者提早逐户核对撤离路线。"),Qe("把厨房改成临时避风点","调拨保温布和米，优先安置老人和孩子。",{trust:5,credit:-4},{4:4,1:2,0:-1},[E(4,"把大人们的碗往里排，小孩子站在外边容易被碰倒。咦，刚才那个老板也在帮忙呀。","agree","smile")],"厨房加设避风点，优先接待老人和孩子。"),Qe("协助登记退款和复核请求","尽快把魔晶退还给受影响的家庭，现场队伍延后集结。",{trust:4,credit:2,order:-3},{6:3,5:3,2:-1},[E("商铺老板","算账我会。我先替后面的人把领款号码写好，别让他们又去排错一条队。")],"志愿者核销重单，退款登记与复核同时推进。")],outro:[Re("有人拎起应急灯，有人弯腰扶住一张拼歪的桌子。也有人一句话没说，转身回家。合唱里第一次清清楚楚听见了好几个不同的调。"),E(2,"书记，借根笔。我没说我原谅谁了。我就……在疏散岗那边，签个到。","speak")],advisors:["撤离先留出通道。其余每一笔钱，我会在台上等他们问完。","给能自行离开的、需要人帮忙的，都留一个去处。","我来广播，得有人先把路线跑一遍。上回半句话的教训我记着呢。","拐角处最容易看不到人。多一盏手灯，就多一双能示警的眼睛。","孩子已经睡着了。让她在暖和的地方醒来，好不好？","登记单里有重复扣费。先核清，可以少拖好几笔退款。","每一个不接受结果的人都要拿到回执。路走完，还得能找回来。","今晚都有谁自愿留下，谁已经回家，记清便好。千万别给退出的人添上罪名。"],file:_n("广场听证与分项收据","冬至前夜公开台","示例收据二十枚，五枚能源、三枚维护、十二枚退还。已公开原始预案、资源转移与疏散风险。协助居民可自由退出。")}];var ev=[{lead:[or("幕间　十七格台阶","半夜，地面岗送来一张孩子画的疏散图。每个拐角都画一颗星。旧电车站前有十七格台阶，下面写着“这儿要牵住我”。","rail"),E("贺师傅","带钳子的留下。桥上只让人过，不许带重物。书记，你那本子可以过，里头的东西别丢。"),Re("你把防水簿塞进大衣。三年前，交接记录中断在一个风雨交加的夜里。今晚的雨，已经打到了最高控制台的玻璃上。","hall")],echo:[{from:1,who:2,texts:["锅贴铺回了三短一长。街上的人还记得你教他们的节拍，靠锅铲也能传信。","上次那张分线图摊开了。医院的备用线路在这里，我绕开它。","两巷的街坊都在各自的联络点。南口第一声回报，我得让他们也听清。"],city:[{order:2},{power:2},{trust:2}]},{from:7,who:0,texts:["时限写在阀门旁。等我们抵达低空，接棒的人会从我手里拿走这根杖。","街区观察席都亮了。有人正在纠正我屏上那条过期的南侧路线。","独立席已经翻到和我相同的一页。包括还没有人敢签字的那一栏。"],city:[{order:2},{trust:2},{credit:1,order:1}]}],intro:[Re("四环同时失稳。计费阀门震得厉害，白金圣衣的肩甲裂开了一道细纹。空轨停驶，医院接上备用线。","hall","bell"),E(1,"第一环压力正在往下掉。保持神谕引擎满载，第二环也会被拖进危险区。","skill"),E(0,"启动终局调度。书记，记下我的名字和时刻。","skill"),E(6,"先看南侧。面板上是灰的，灰色没有“已撤离”的意思。","object"),E(7,"东侧完成。南侧还有两列车没清空。旧事故里，人工接管记录恰好断在这里。","speak"),E(0,"继续等，四环都可能失控。现在换人也来不及了。","doubt"),E(1,"我们需要您下令。也需要看见，究竟是什么让您下了这道令。","agree"),Re("灰数举起魔杖。原本只朝她亮着的那一面，映在了全城的窗上。"),E(2,"给我一条有人走过的路。今晚，不许再把半句话送进全城。","speak")],finding:[E(3,"南侧走廊有人从另一端照了过来。盲区补齐，可以广播。","skill",null,"rail"),E("南侧站务员","尾车清了。等一等——座椅下还有一只书包。失主到了，我在这儿陪她把东西拿出来。"),E("复核岗 · 贺师傅","孩子已出站，两列车逐节查完。两名确认人都在，时刻已填。"),E(0,"南侧，收到。第一环降载，执行。","skill",null,"hall"),Re("红灯转黄，慢慢熄灭。笔尖在纸上划出一道斜线。圣阁降低了几丈，正好越过东环站钟楼的分针。"),E(5,"第二环要维稳两分钟。商业节点先停，医院和应急通信保留。手头还剩一小组备用线路。","speak")],question:"剩下的一组备用线，接到哪里？",reason:"医院和应急通信已优先保障。临时增援的去处，将改变下一段疏散的条件。",choices:[Qe("接通旧桥沿线的路灯","让现场更早辨认桥尾，电池余量下降。",{order:5,power:-4},{3:4,2:2,5:-1},[E(3,"我看见桥面了。最末一盏还是黑的，我会在旁边标出来。","skill")],"备用线路点亮旧桥，末端盲区另作标记。"),Qe("给临时厨房的暖风机续电","照顾已撤离的居民，入口继续依靠人工引导。",{trust:5,power:-4},{4:4,1:2,3:-1},[E(4,"好了，热风来啦。小姑娘，往我这边挪一挪。当心你的书包，别贴着出风口。","agree","smile","market")],"临时厨房恢复暖风，疏散口继续由人手引导。"),Qe("维持现场回执的独立备份","防止交接缺页，另拨两盏手灯给桥头。",{order:4,trust:2,credit:-3},{7:4,6:2,2:-1},[E(7,"两个名字都收到了。中间那几秒的停顿也在。人回去取书包的工夫，绝不能再变成一行无法解释的空白。","skill")],"回执同步保留第二份，桥头改用手灯。")],outro:[E(2,"东侧通道清空！等等，西边还有三十人！请把后半句也听完——西边还有三十人！","run","surprise","rail")],advisors:["停下第一环以后，我们只能借到一组线路。我需要你说清，它保护的是谁。","风在往避难点里灌。已经撤出来的人，也还没有回家。","桥头要是没光，我就只能靠耳朵数人了。","灯多亮一段，我们就少猜一段。桥尾仍要等实地确认。","从车厢里出来的孩子一直在发抖。暖风只开两分钟也好。","医院和通信的配额不能挪。备用电源用完，就得靠人轮班。","双岗签过的那一页要有副本。控制台也在晃。","这一次，我想保存从命令到回执之间的每一个停顿。"],file:_n("第一环双岗确认","冬至控制廊与南侧站务岗","已停神谕引擎，南侧两列车逐节清空。经双岗确认后灰数下令第一环降载。第二环进入两分钟稳定期。")},{echo:[{from:4,who:1,texts:["我想停一下。别把这一行填完……好了。请把我接下来要说的，写在刚才留下的地方。","极墨，光照过来的时候记得告诉我。你去看桥，我来守住这块表。我们说好了的。","我写的那一行亮了。警报在响，值班人仍在判断。书记，我还在这里。"],city:[{trust:2},{order:2},{trust:1,order:1}]},{from:8,who:4,texts:["陪旅客走过一遍的几位邻居，全都回来了。这回他们还能背出那十七级台阶。","厨房里已经铺好了保温布。老人和孩子在最里头睡着了，你们放心。","刚才核完退款的店主把桌子推了过来。他说自己还会数人头。我请他帮我清点这里的碗。"],city:[{order:2},{trust:2},{credit:1,trust:1}]},{from:9,who:3,texts:["桥灯从我们这头亮到了倒数第二盏。最黑的那一段，我单独留了一束光。","厨房的暖风机转起来了。我正好借窗上的雾气，认出了旧电车站的轮廓。","两盏手灯发回一模一样的短闪。桥头有人，桥尾还得查图。"],city:[{order:2},{trust:2},{order:1,power:1}]}],intro:[E(2,"西侧三十人。三、十。我会一直说到最后一个人走出去为止。","speak",null,"rail"),E(6,"两种文字都改了。东侧通行，西侧待撤，北侧关闭。不能把这三行压成一个绿色的勾。","skill"),E(3,"西边顶棚出现裂缝。北侧下方有一座旧维护桥。我只能看见前半段，不能担保另一头也稳。","doubt"),E(7,"我找到了后续修订。先和现场图对一下桥尾标号。它连着旧电车站，重物要留下，两人一组通过。","skill"),E("摆渡人 · 简叔","桥尾的标号我从水上看得清。给我一声灯号，我叫对岸也回一声。"),E(0,"第二环至少维持两分钟。灯墟，压力判断交给你，你确定吗？","speak",null,"hall"),E(1,"不确定。我会把我看见的读数都说出来。越过红线，我会立刻报告。请听完。","agree"),Re("液压闸的影子又一次掠过她的肩头。她短促地吸了口气，把手放回监测台。远处响起三短一长的节拍。","rail","bowl")],finding:[E(1,"两分钟到了。压力在安全范围，振幅正在下降。我的手还在抖……请记在同一行。可以执行。","skill",null,"hall"),E(0,"听完了。谢谢你。第二环，关闭。","agree"),E(4,"都听得见吗？跟着盆沿的声音走。前面的人会等你，不用跑。","walk",null,"rail","bowl"),E("旅客 · 阿苇","我原以为，等它来了，我们就再也不用求人了。"),E(4,"那它可得多长两只手才行。来，先用我的。","agree","smile"),E(2,"西侧三十人，全部抵达。把前后两句一起记下来！","victory","smile"),E(7,"都在。核实的、还没核实的，桥图为什么改过，谁最后离开，连那一声停顿都在。","agree")],question:"第三、第四环依次降载，最后一班人留下做什么？",reason:"人员已安全转移。风暴还在，城市需要一件在黎明前做完的小事。",choices:[Qe("逐户报平安，替失散的人传话","借一段空闲通信时间，把名字送到家里。",{trust:5,power:-3},{4:4,2:2,5:-1},[E("夜班站务员","十七格台阶那个孩子找着妈妈了。她说，刚才一直有人牵着她。")],"报平安的接力一直延续到破晓。"),Qe("逐项复查四环检修清单","给通宵的技工补一班津贴，提前定位漏耗。",{power:5,credit:-4},{5:4,0:2,4:-1},[E("贺师傅","好。别急着擦干那片水。沿着它走，能找到哪根管子得先换。")],"检修班连夜定位漏耗，申请更换管件。"),Qe("把两分钟的记录念给广场听","说明每个决定的依据，公示见证人的异议。",{order:4,trust:2,power:-3},{1:4,6:3,3:-1},[E(1,"手在发抖的那一段，我想自己念。这样他们就知道，一个人害怕的时候，也能把一件事看清楚。","speak")],"完整宣读两分钟的应急记录，保留值守者的迟疑。")],outro:[Re("第三环，第四环。尖拱和玻璃穹顶从云里一点点降下来，终于停在低空平台上方。风还没停，天也没有亮。","roof","bell"),E(3,"有人能听见我吗？我第一次从这里看见，那两条巷子中间原来还有一条小路。","speak","surprise")],advisors:["天亮会有一长列报修。趁交班人还在，先写下最危险的几个位置。","能把刚才那两分钟念给他们听吗？我想让他们也听见我的不确定。","让我用一次喇叭喊人的名字吧。这回，喊到谁，谁就能回家。","地面安全了。把最后那点电留给那些还在找路的人。","有人明明已经脱险，还一直站在路口。他们等的是家里的一声回话。","现在找到一处漏耗，早晨就能少停一条街。","异议也要当众念，尤其是最后没有被采用的那一条。","档案已经合上。现在，看看身边还有谁没等到家人的消息。"],file:_n("两分钟的原声","外环监测台与旧桥见证岗","旧桥经核实后，西侧三十人按两人一组分批转移。第二环维稳满两分钟且压力通过复核，再依次停转其余各环。圣阁抵达低空。")},{echo:[{from:10,who:"夜班站务员",texts:["今早丢了一件不值钱的东西。那些写着报平安的小纸片，被各家一张不剩地全领走了。","贺师傅赶在天亮前找齐了替换管件。站里的热水比预计早来了一班车的工夫。","昨夜有人把灯墟念的那一行抄在墙上。下面有人回了一句，“我也怕。谢谢你说。”"],city:[{trust:2},{power:2},{order:2}]}],intro:[Re("清晨，过去挂价目表的地方换成了一块运行面板。能源、配额、维护、拒绝理由、复核入口。最下方还空着一行。","roof"),E(3,"以前画到穹顶这里，我总要补一束居中的光。现在站低一点才发现，那一束恰好会把两侧的街道压黑。","skill"),E(7,"我的卷子从桌头铺到桌尾，仍有许多问题没有结论。有几页保存得太好，反倒多年没人翻过。","speak"),E(6,"新章程改到第三稿。旧稿都贴在入口。谁都可以带着理由来改，包括写这三稿的人。","agree"),E(5,"学校、诊所、小商户先恢复基本额度。商单收益仍要分一部分修环，配额逐月公开。余下那点钱，不够让所有人同时满意。","speak"),E(0,"危险的事我还会拒绝。理由和复核办法，会一同送到你手里。最高阀门按期轮值，我只签自己那一班的字。","agree"),E(1,"我还愿意守那道边界。旧锁就放在柜里吧。警报再响的时候，我还是会怕。我会把这件事也说出来。","speak","smile"),E(2,"哪天你们又想拿沉默充秩序，我照样来敲门。这次先问一句，门后面是谁。","speak","smile"),E(4,"那我今天多盛一点。楼下也有人要上来。饭钱可别写进申请表里，求你们啦。","speak","smile",null,"bowl"),Re("晨会还没散，三位市民走到桌前。他们各自拿着一张旧单子。")],finding:[E("许先生","现在我可以拿两份文件回家慢慢看了。父亲的那块表，还停在九点十四分。我想让它再走起来，又有点舍不得。"),E(7,"那就先不调。不管您哪一天再来，这里的两行日期都不会替您消失。","agree"),E("城市雇员","我留下。还得给空轨挂新的值班表。"),E("商铺老板","我先回家了。我妹妹等着我带早饭。"),E("仍戴面具的信徒","我还是不知道，该相信你们中的哪一个。"),E("摆渡人 · 简叔","我也戴着。河上风大，挡点凉罢了。别替我写成信仰。"),E(4,"那就先不急着相信。桌角那把椅子，今天没有人坐。","speak","smile"),E(5,"书记，第一张月度预算该签了。你看，空着的地方，只够我们把一件事写在最前面。","skill")],question:"第一份公开预算，先兑现哪一项承诺？",reason:"三项章程一并生效。这个月的机动预算只能承接一件大事，其余项目要在下月重议。",choices:[Qe("先设每周一次的公开复核日","书记处和居民共同核对旧案与拒绝记录，挤出一段办公时间。",{order:5,trust:3,credit:-4},{6:4,7:4,1:2,5:-2},[E(6,"第一次复核就用我那本没人看得懂的说明书开头。挑错的人，请坐前面。","agree","smile"),E(5,"好。修环订单得拆成两笔，我来和师傅们谈新的交期。")],"首月先办公开复核，检修订单分期执行。"),Qe("先把公共终端还到每条街","从诊所和夜校开始开放，就近使用。维护金需延后补充。",{trust:6,power:-4,credit:-2},{4:4,2:3,5:2,0:-2},[E("阿苇","我把妹妹带来了。折页改过以后，她已经能自己找到那一页了。"),E(0,"把额外电耗写在面板上。下个月我们还得谈，哪几盏灯能一直亮。","speak")],"首月优先恢复街区公用，维护金下月补议。"),Qe("先补四环检修与技工轮值","优先解决停机隐患，排队中的新增额度会稍晚到。",{power:6,order:3,credit:-4,trust:-2},{0:4,3:3,5:2,2:-2},[E("贺师傅","第一班谁来？哦，值班表上有我名字。那下一班是谁？这回也写清楚啊。"),E(2,"好。等配额的人也得看看这张表。一到日期，我就来领着他们敲门。","agree")],"首月优先检修与培训，新增额度列入下月议程。")],outro:[E(0,"终极神谕没有来。你们失望吗？","doubt"),E(1,"我想我会失望一阵子。然后，我还有很多话要慢慢说。","speak","smile"),E(3,"我留一束光在这里。谁来试试？往左一点，对，照到那条小路了。","skill"),E(2,"那么，谁上来宣布胜利？","speak","smile"),E(6,"没有这一栏。记录上只写，风暴过去，公共服务逐步恢复。仍有若干事项，待核实。","agree"),E(7,"再留一张白纸吧。有人明天要用。","speak","smile"),Re("不是每一个人都摘下了面具。灯墟独自走过旧对齐柱，灰数和余千询在桌边核对第一笔配额。长桌中央，洗净的铁盆被轻轻敲响。","roof","bowl"),E(4,"好啦，书记。合上本子。今天的第一碗饭，给你。","agree","smile")],advisors:["环在检修，端口在排队。先把容易让我们再摔一次的地方修了。","我想有一天，站在另一侧，听一个被拒绝的人把话说完。","把端口还给街坊吧。等到下一回有消息，他们也能把话传上来。","把检修排期投在街口，叫每一束光都照到自己负责的那一段。","去诊所来回要走好远。要是他们在街角就能办好事，该多好。","预算总会有空白。请把没选上的项目和下一次开会的日期写在一起。","有人在等一个能当面指出错误的日子。我愿意每周去坐那一席。","第一份旧案已经等了三年。档案要有人读，留入口也得留时间。"],file:_n("低空公共章程 · 第三稿","公共长桌与轮值登记簿","重大决定公开留档，拒绝列理由并可复核，更正保留旧版。执行权轮值，配额按月公布。旧案与宣传改稿责任仍可继续追查。")}];var aa=[{type:"trace",title:"同一趟车的两本账",text:"找出两份都声称记录了事故前末次检修、日期却对不上的材料。家属要核对的是三年前东环七号车。",cards:[["票根 7 / 113","东环七号车，霜月二十三日。三号车厢，靠窗。","家属留存"],["市政抄本","东环七号车，末次例检于霜月十九日完成。验收章有水渍。","公告第 17 版"],["回库工单","东环十七号车，霜月二十二日更换雨刷，次日恢复运行。","车辆段"],["承运简报","东环七号车，末次例检于霜月二十一日完成。附件暂缺。","简报第 3 版"]],answer:[1,3],hint:"比较市政公告和承运方自己写的简报。车票只证明乘车，另一张工单的车号多一个“十”。"},{type:"relay",title:"借一条安静的线路",text:"从桥头沿横竖相接的线路，把低功率警报送到东、西两巷。经过分频器，避开医疗回路和空轨信号。点选下一站接线。",cards:[["桥头","起点"],["分频器","降功率"],["警示灯","空轨"],["呼吸机","医疗"],["旧店招","转接"],["东巷","接收"],["病房","医疗"],["备用线","转接"],["西巷","接收"]],hint:"沿桥头右边的分频器接到旧店招，再向右、向下抵达两巷。也可以经备用线先到西巷。"},{type:"budget",title:"把十二枚魔晶拨进盘里",text:"试行首日只准动用十二枚。商业接入须比街区公用多两枚，夜间维护只能占总额的六分之一。分配盘按整数划拨。",total:12,cards:[["商业接入","订单维持次日运行"],["街区公用","学校和小店共用"],["夜间维护","替班与电耗"]],answer:[6,4,2],hint:"维护先留下两枚，剩下十枚。给街区四枚、商业六枚，恰好差两枚。"},{type:"match",title:"把说明书翻到有用的那一页",text:"为每个来访者找一份真正能解决眼前问题的材料。每份都只印了一张。",requests:[["商铺老板","“夜里停电，店里的账还能不能找回来？我想拿一份能照着做的。”"],["学生","“这些缩写我一个也不认识，明天还得教我妹妹用。”"],["维修工","“这批旧机器报修过三回，谁把它们勾成自行处理了？”"]],cards:[["术语折页","首页图解，常用字对照"],["旧件登记簿","37 份原始申请及去向"],["协议第五页","停电后的本地副本与复核"]],answer:[2,0,1],hint:"店主需要第五页；学生从折页读起；维修工要核对旧件登记簿。"},{type:"talk",title:"等她自己点头",text:"灯墟坐在柱子旁。每听完一段，再决定如何回应。她随时可以停下。",steps:[["监测红光扫过石地，灯墟把手缩进袖里。“别把所有灯都对着我，好吗？”",[["把四束光照向手腕","她背过身，指尖又蜷了起来。她刚刚说过，不想被照着。"],["请极墨转开镜面，留一盏侧灯","她在墙面看见了窗外的天色。"],["请大家围得更近一点","密不透风的人墙挡住了她望向窗外的视线。"]],1],["灰数伸手询问要不要分担重担。灯墟挪开目光。“我……不知道。”",[["请她当场许下回岗的承诺","手上还扣着锁。现在不该把一份承诺塞进她手里。"],["替她签下长期离岗的申请","纸角碰到她的手背。她轻轻摇了摇头。"],["把申请纸收回去，让灰数先解除禁制","灰数转动计费杖。铁锁落地，屋里的人都没有催她。"]],2],["远处压缩机排气，灯墟仍保持原来的姿势。“能……再等一下吗？”",[["把热饭放在她够得到的地方，陪她等","她自己伸手握住了温暖的铁盆。"],["拉起她的手，马上穿过闸门","她的脚跟抵住了台阶。她需要自己决定迈步的时刻。"],["许诺今后不会再有任何警报","对齐室外的警报仍在响。这样的保证无法兑现。"]],0]],hint:"按她说的话做。先移开强光，再给她自由选择的条件，让热饭留在触手可及的地方。"},{type:"trace",title:"一页纸背面的风",text:"要核实“摘录不全”和“交接留空”这两件事，各挑一份直接材料。勿把群众的推测或模拟画面当作当晚的证言。",cards:[["迁移后续页","超压时另有程序，涉及疏散、双岗复核与人工接管留档。接缝编号与前页一致。","维护附件，修订乙"],["广场传言","“听人说有谁故意关了阀。”发布人没有到过控制室。","转述"],["交班原表","一名值班员提前离岗。人工接管一栏空白，未见补签。","值班册的复印件"],["第二幅画","泄压阀关上，桥身在暴风里幸存。角落有极墨的推演标记。","条件模拟"]],answer:[0,2],hint:"寻找能把截断处接起来的续页，再拿值班册核对交班栏。记录空白无法证明故意。"},{type:"order",title:"谁把“若”挪走了",text:"从最早的技术说明排到今日广场的承诺。留意条件、可能性和用词在何时改变。按顺序点选四张纸。",cards:[["试印海报","冬至有望出现新的神谕。","旁注已删"],["内部技术说明","若算力与能源达到临界，系统可能进入新的运行阶段。","条件写在句首"],["广场定稿","冬至之夜，终极神谕必将降临。","宣告"],["测试摘要","系统可能进入新的运行阶段。※ 若资源达标。","条件移至页边"]],answer:[1,3,0,2],hint:"原句先有“若”，再移到页边。海报写“有望”，最后广场把它换成“必将”。"},{type:"match",title:"让四束光各说各的话",text:"把每次观测送回自己的原始材料。四道光只负责自己照见的那一部分。",requests:[["第一束 · 市政档案馆","需要确认 Final Oracle 在技术附件里指哪一条程序。"],["第二束 · 升力环","需要确认磨损到哪一天开始接近维护上限。"],["第三束 · 公共算力池","哪笔维护资金被转到冬至测试？"],["第四束 · 中央广场","三个月里，广告换过哪些片段？"]],cards:[["支出分账","逐笔列明用途、入账与去向"],["投影母片","470 次放映的切口与时间码"],["双语术语索引","代号、条件与应急动作"],["检修曲线","按日期绘制的四环负荷"]],answer:[2,3,0,1],hint:"依次取双语索引、检修曲线、支出分账、投影母片。宣传次数不能证明设备健康。"},{type:"budget",title:"不能退回去的那些魔晶",text:"核对这张二十枚的收据。已经耗掉的能源占四分之一，确认必要的维护用了三枚。其余为受宣传误导而增购的未用配额，须按登记全额退还。",total:20,cards:[["退还配额","按登记逐笔返还"],["已耗能源","向付款人说明去向"],["必要维护","附上检修票据"]],answer:[12,5,3],hint:"能源五枚、维护三枚，共八枚已支出。余下十二枚列入退款清单。"},{type:"order",title:"最高控制台 · 第一环",text:"神谕引擎仍在争夺升力环的余电，南侧还有两列车。依照预案编排四道指令。未经核实的路线不能广播，最后的降载需双岗现场确认。",cards:[["确认第一环降载","疏散完成后，灰数在公开台签发。","最高阀门"],["核实南侧通道","极墨标出盲区，现场人员确认走廊可通行。","通道岗"],["停神谕引擎","先切除争用的负载，公开各区实时状态。","负荷岗"],["广播，清空两列车","狂燧发出已核路线，双岗回传车厢清空记录。","东环与南侧"]],answer:[2,1,3,0],hint:"先停神谕引擎，核实通道之后才能广播和疏散。双岗回执抵达，才能确认第一环降载。"},{type:"bridge",title:"第二环 · 两分钟的守望",text:"西侧顶棚开裂，三十人被困。先查清旧桥，再分批转移。第二环至少维稳两分钟，压力复核后才能关闭。行动按模拟时间推进。",cards:[["核对旧桥","查阅修订图"],["发送三短一长","引路，30 秒"],["两人一组过桥","每批 10 人，30 秒"],["核实第二环压力","灯墟值守"],["沿西侧直行","走原通道"],["关闭第二环","请灰数下令"]],hint:"核对旧桥图，发出节拍，连续转移三批各十人。等够两分钟，请灯墟复核压力后再关第二环。"},{type:"match",title:"给章程留下可以追问的入口",text:"低空平台迎来第一场公开会议。请把三份制度草案交给最需要它们的人，听清每一个具体问题。",requests:[["早班工人","“我的报修被退回了。谁能告诉我为什么，下一次该找谁？”"],["空轨失事者家属","“新公告登出来，三年前那份还找得到吗？”"],["街区诊所雇员","“下个月的配额谁来定？负责的人会一直坐在那里吗？”"]],cards:[["修订保留条款","保留原件、更正时间、依据与更正人"],["轮值与配额章程","按期交接执行权，每月公布分配与预算"],["拒绝复核程序","写清理由、受理期限和独立受理席"]],answer:[2,0,1],hint:"报修找拒绝复核席，旧公告查修订记录，诊所查询轮值与配额。三项必须同时保留。"}];function qS(n){return Number.isInteger(n.who)?n.who:Jd(n.who)?.actor}function tv(n,e,t,i,s){let r=i[t.line];if(!e.side){let d="";if(e.id===0&&r.interlude?d="ascent":e.id===9&&r.who==="记事"&&r.text.includes("同时失稳")?d="turbulence":e.id===9&&r.who==="记事"&&r.text.includes("圣阁降低")?d="descent":e.id===10&&r.who==="记事"&&r.text.includes("第四环")&&(d="landing"),d)return{skyline:d,x:.5,y:.5,skyPosition:n.short?.166:.5,skyY:n.short?.565:n.narrow?.431:.388,dim:.11};if(r.who==="记事"&&r.text.includes("对齐柱")&&[0,4].includes(e.id))return{hero:1,action:e.id===4?"doubt":"defeat",face:"sad",alarm:e.id===0};if(e.id===0&&r.who==="记事"&&r.text.includes("撑开伞"))return{hero:14,action:"skill",face:"sad",scale:n.narrow&&!n.short?Math.min(.73,(globalThis.innerWidth??390)/(globalThis.innerHeight??844)*1.59):.995,x:n.short?.21:n.narrow?.414:.5,y:.61};if(e.id===9&&r.who==="记事"&&r.text.includes("灰数举起"))return{hero:0,action:"skill"};if(e.id===11&&r.who==="记事"&&r.text.includes("铁盆"))return{hero:4,action:"skill",face:"smile",served:!0}}if(n.narrow||n.short||n.s.settings.quality!=="high"||(globalThis.innerWidth??1366)/(globalThis.innerHeight??768)<1.09||!Number.isInteger(s))return{};let o=null,a=[],l=e.scene;for(let d=0;d<=t.line;d++){let u=i[d];(u.interlude||u.scene&&u.scene!==l)&&(a.length=0),l=u.scene||l;let h=qS(u);Number.isInteger(h)?a.push(h):u.who!=="记事"&&(a.length=0)}for(let d=a.length-2;d>=Math.max(0,a.length-4);d--)if(a[d]!==s){o=a[d];break}if(o===null)return{};let c=a.indexOf(s)>a.indexOf(o)?1:-1;return{listener:o,side:c,x:.5+.133*c,angle:-.245*c,scale:1.16,y:.569}}function Ve(n,e,t="",i="btn",s=""){return`<button type="button" class="${i}" data-act="st-${n}" data-v="${t}" ${s}>${e}</button>`}function Ps(n,e,t="btn ghost"){return`<button type="button" class="${t}" data-go="${n}">${e}</button>`}var on=n=>n?"disabled":"",hn=n=>n?" is-current":"",ei=n=>`aria-pressed="${!!n}"`,jS=n=>n>0?`+${n}`:n<0?`−${-n}`:"0";function es(n,e,t=!1){return Object.entries(e).filter(([,i])=>i!==0).map(([i,s])=>`<span class="st-delta ${s>0?"is-gain":"is-cost"}">${n.esc(t?Nt[i]:no[i])} <b>${jS(s)}</b></span>`).join("")}var YS=n=>n.narrow||globalThis.innerWidth<940&&globalThis.innerHeight>globalThis.innerWidth;function Su(n,e,t){let i=n.s.story.history.length>=5;return e?e.side?{unlocked:i,served:t.hero===4&&t.ep===2&&(t.phase!=="intro"||t.line>1)}:{unlocked:e.id>4||e.id===4&&(t.phase==="case"?t.answer.length>=2:t.phase!=="intro"),served:e.id===2&&t.phase!=="intro"||e.id===10&&!["intro","case"].includes(t.phase)||e.id===11&&t.phase==="intro"}:{unlocked:i,served:!1}}function ts(n,e,t,i="idle",s=null,r=1,o=null){let a=YS(n),l=a&&!n.short&&(n.route==="chapters"||n.route==="daily"&&n.s.story.mode==="people"),c=n.short||a&&!l&&i!=="agree",d=globalThis.innerHeight||800,u=l&&(n.s.settings?.quality==="off"||n.visual?.supported===!1),h=Math.max(122,d*.17);n.stage({...o||Su(n),scene:e,hero:c?null:t,action:i,face:s,x:a?.5:.22,y:u?(60+h/2)/d:l?.34:a?.49:.54,scale:u?(h-31)/(.36*d):l?.74:a?.94:r,angle:.13,dim:a?.13:.08})}function nv(n){let{esc:e,icon:t}=n,i=n.s.story,s=i.chapter,[r,o,a,l,c]=to[s],d=i.history.length,u=i.run.phase==="report"?Math.min(11,d):i.run.id,h=Vn[u],f=i.finished?"重读终章":i.run.phase==="report"||i.run.phase==="intro"&&!i.run.line?d?"下一场":"从序章开始":"继续旅程";ts(n,l,c,"idle",null,1.07);let p=to.map(([g,m],_)=>Ve("tab",`<span>${g}</span><b>${m}</b>`,_,`st-act-tab${hn(_===s)}`,ei(_===s))).join(""),x=Vn.filter(g=>g.act===s).map(g=>{let m=g.id<d,_=g.id>d,y=_?"未至":m?"重读":"前往",v=_?"lock":m?"check":"play";return Ve("open",`<span class="st-scene-no">${Ut(g.id+1)}</span>
      <span class="st-scene-title"><strong>${e(g.title)}</strong>
        <small>${e(_?"完成上一场后解锁":g.hook)}</small></span>
      <span class="st-scene-state">${t(v,17)}<span>${y}</span></span>`,g.id,`st-scene-button${hn(!m&&!_)}`,on(_))}).join("");return`<section class="st-root st-aside st-chapters">
    <div class="st-left-label"><div class="st-overline">议 会 纪 事　/　正 篇</div>
      <h2>${e(n.cast[c].name)}</h2><p>${e(n.cast[c].title)}</p></div>
    <div class="st-folio st-index">
      <div class="st-line"><span class="st-overline">${t("book")} 四幕十二场</span>
        <span class="st-count" aria-label="已归档场次"><b>${Ut(d)}</b> / 12</span>
        ${Ve("citizen",t("people",17)+" 市民席",0,"btn ghost small")}</div>
      <nav class="st-tabs" aria-label="选幕">${p}</nav>
      <div class="st-index-title"><span aria-hidden="true">${r}</span>
        <div><h2>${o}</h2><p>${a}</p></div></div>
      <div class="st-scene-list">${x}</div>
      <div class="st-actions">${i.finished?Ve("end",t("book")+" 城市后记","","btn ghost"):Ps("daily",t("heart")+" 角色日常")}
      ${Ve("resume",`${f}${d===0&&i.run.line===0&&i.run.phase==="intro"?"":"　"+e(h.title)} ${t("arrow")}`,"","btn primary")}</div>
      <small class="st-footnote">${i.review?"重读中的选择不会改写原档。点击继续旅程可退出重读。":"当前进度自动保存。重读已归档的场次，可尝试其他选择。"}</small>
    </div>
  </section>`}function iv(n,e,t,i){let s=e.side?"个人约定":`第${io[e.act]}幕　${to[e.act][1]}　/　${Is(e.id)}`;return`<div class="st-flag">
    <span class="st-overline">${i?"重读　/　":""}${n.esc(s)}</span>
    <h2>${n.esc(e.title)}${t?`<small>${n.esc(Kx[t])}</small>`:""}</h2>
    <p>${n.esc(e.place)}${e.time?"　"+n.esc(e.time):""}</p>
  </div>`}function sv(n,e,t=!1){return e.side?Ve("pause-side",n.icon("back")+(t?" 结束重读":" 返回日常"),"","btn ghost small"):t?Ve("close-review",n.icon("back")+" 结束重读","","btn ghost small"):Ps("chapters",n.icon("book")+" 章节","btn ghost small")}function ar(n,e,t,i,s,r,o="",a="doubt",l=null){return ts(n,e.scene,s,a,l,1.1,Su(n,e,t)),`<section class="st-root st-aside st-frame ${o}">
    <div class="st-left-label">${iv(n,e,t.phase,i)}</div>
    <div class="st-folio">
      <div class="st-line st-frame-top"><span class="st-overline">${i?"重读　":""}${e.side?"个人约定":Is(e.id)}　/　${n.esc(e.title)}</span>
        ${sv(n,e,i)}</div>
      ${r}
    </div>
  </section>`}function rv(n,e){return Number.isInteger(e)?n.cast[e].name:e}function KS(n,e){return`<details class="st-transcript"><summary class="btn ghost small">${n.icon("clock")} 回顾</summary>
    <div class="st-scroll" tabindex="0">
      <h3>对话回顾</h3>
      ${e.map(t=>`<div class="st-speech"><b>${n.esc(rv(n,t.who))}</b><p>${n.esc(t.text)}</p></div>`).join("")}
    </div>
  </details>`}function ZS(n,e,t){if(e.side)return"";let i=Su(n,e,t),s=t.phase==="intro",[r,o]=[["圣阁计费","200 CRYSTALS / MONTH"],["外环供电",s?"医疗回路优先":"两巷线路接通"],["开放试行","三日　/　十二枚"],["市集净收益","每时三十八魔晶"],["圣光对齐柱",i.unlocked?"暂时解除":"监测锁定"],["东环旧案",s?"摘录不全":"尚未核实"],["冬至预告","终极神谕"],["奥庭附件",s?"四重观测":"终局调度预案"],["公开听证","原稿与预算可查"],["第一升力环",s?"车厢待确认":t.phase==="finding"&&t.line<4?"南侧复核中":"已降载"],["第二升力环",s?"维稳两分钟":"压力已复核"],["公共运行面板","轮值　/　复核开放"]][e.id];return`<div class="st-readout"><span>${r}</span><b>${o}</b></div>`}function kl(n,e,t,i,s,r=[]){let{esc:o,icon:a}=n,l=s[t.line],c=Number.isInteger(l.who),d=Jd(l.who),u=e.side,h=l.who==="记事"||l.interlude,f=c?n.cast[l.who]:null,x=s.slice(0,t.line+1).reverse().find(D=>D.scene)?.scene||e.scene,g=c?l.who:d?.actor??null,m=Su(n,e,t);n.stage({...m,scene:x,hero:g,action:l.action,face:l.face,x:n.short?.23:.5,y:n.short?.55:n.narrow?.52:.57,scale:n.short?1.05:n.narrow?.95:1.19,angle:.05,dim:l.interlude?.35:.06,...tv(n,e,t,s,g)});let _=t.line+1===s.length,y=_?{intro:u?"回应":"开始行动",finding:"作出决定",result:i?"本次回顾":u?"写入手记":"封存本场"}[t.phase]:"继续",v=u?"side-prev":"prev",A=u?"side-next":"next",M=!!n.ui?.storyAuto,R=_&&t.phase==="result"?"":Ve("auto",a(M?"pause":"play",15)+(M?" 暂停":" 自动"),"","btn ghost small st-auto",ei(M)),P=u?"":["rain","rain","day","day","amber","dawn","cold","night","cold","storm","storm","day"][e.id],w=c?n.portrait(l.who,"st-portrait"):`<span class="st-round-icon">${a(h?"feather":d?.icon||"people",24)}</span>`,b=c?f.title:d?.role,T=`<div class="st-person">${w}<div><h3>${o(d?.name||rv(n,l.who))}</h3>
      ${b?`<small>${o(b)}</small>`:""}</div></div>`;return`<section class="st-root st-dialog${l.interlude?" is-interlude":""}" data-hour="${P}">
    <div class="st-film-top"><div>${iv(n,e,null,i)}${l.interlude?"":ZS(n,e,t)}</div>
      <div class="st-film-tools">${R}${KS(n,[...r,...s.slice(0,t.line+1)])}${sv(n,e,i)}</div>
    </div>
    <div class="st-film-base">
      <article class="st-script">
        <div class="st-line">${T}<span class="st-line-index">${Ut(t.line+1)} / ${Ut(s.length)}</span></div>
        <p class="st-sentence" aria-live="polite" ${R?'title="点击读下一句，也可按左右方向键"':""}>${o(l.text)}</p>
        <div class="st-line st-controls">
          <div class="st-dots" aria-hidden="true">${s.map((D,C)=>`<i class="${C===t.line?"at":C<t.line?"past":""}"></i>`).join("")}</div>
          <div class="st-actions">${Ve(v,a("left")+" 上一句","","btn ghost small",on(!t.line))}
            ${Ve(A,y+a(_?"arrow":"right"),"",`btn ${_?"primary":""} st-advance`)}</div>
        </div>
      </article>
    </div>
  </section>`}var yf=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),ov=(n,e)=>Math.abs(Math.floor(n/3)-Math.floor(e/3))+Math.abs(n%3-e%3)===1,bf=[0,1,4,5,7,8],Il=[0,1,2,2,2,3,5];function la(n){let e=aa[n].type;return e==="budget"?[0,0,0]:e==="relay"?[0]:[]}function av(n,e){if(!Array.isArray(e)||e.length>7)return!1;let t=aa[n];return t.type==="budget"?e.length===3&&e.every(i=>xt(i,0,t.total))&&e.reduce((i,s)=>i+s,0)<=t.total:t.type==="bridge"?e.every((i,s)=>Il[s]===i):t.type==="talk"?e.length<=t.steps.length&&e.every((i,s)=>t.steps[s][2]===i):!e.every(i=>xt(i,0,t.cards.length-1))||new Set(e).size!==e.length?!1:t.type==="relay"?e[0]===0&&e.every((i,s)=>bf.includes(i)&&(!s||ov(i,e[s-1]))):e.length<=t.answer.length}function _f(n,e){let t=aa[n];switch(t.type){case"trace":return yf([...e].sort((i,s)=>i-s),t.answer);case"relay":return e.includes(5)&&e.includes(8);case"talk":return e.length===t.steps.length;case"bridge":return yf(e,Il);default:return yf(e,t.answer)}}function lv(n,e){return n.type==="talk"?e.length===n.steps.length:n.type==="relay"?e.includes(5)&&e.includes(8):n.type==="budget"?e.reduce((t,i)=>t+i,0)===n.total:n.type==="bridge"?e.length===Il.length:e.length===n.answer.length}function JS(n,e){return n===4?"西侧顶棚有裂缝。现场确认前，不让任何人走这条通道。":n===5?"控制台仍缺一条回执。满两分钟、人员转移、压力复核，缺一不可。":e?e===1?"请先用三短一长向两端确认路线，避免把人带向封闭的北口。":e<5?"西侧仍有人待撤，按两人一组、每批十人护送过桥。":e===5?"已经满两分钟，灯墟还没有读出压力。":"所有人撤离，第二环压力安全。请灰数下令。":"只看得到桥头。请先对照旧维护桥后续修订图。"}function cv(n,e,t){let i=aa[n.id],s=n.answer,r=o=>(n.misses=Math.min(9,n.misses+1),{text:o,sound:"no"});if(e==="restart")return n.answer=la(n.id),{sound:"card"};if(e==="undo")return i.type==="budget"||s.length<=la(n.id).length?null:(s.pop(),{sound:"card"});if(e==="solve")return lv(i,s)?_f(n.id,s)?{done:!0,sound:"reveal"}:r(QS(i,s)):null;if(i.type==="budget"){if(e==="allocate"&&Array.isArray(t)){let[a,l]=t;if(!xt(a,0,2)||!xt(l,0,i.total))return null;let c=i.total-s.reduce((d,u,h)=>d+(h===a?0:u),0);return s[a]=Math.min(c,l),{sound:"card"}}if(!xt(t,0,2)||!["add","sub"].includes(e))return null;let o=e==="add"?1:-1;return s[t]+o<0||s.reduce((a,l)=>a+l)+o>i.total?null:(s[t]+=o,{sound:"card"})}if(e!=="mark"||!xt(t,0,(i.cards?.length||3)-1))return null;if(i.type==="bridge")return s.length>=Il.length?null:Il[s.length]!==t?r(JS(t,s.length)):(s.push(t),{sound:t===1?"bowl":"yes"});if(i.type==="talk"){let o=i.steps[s.length];return o?o[2]!==t?r(o[1][t][1]):(s.push(t),{sound:s.length===i.steps.length?"bowl":"yes"}):null}if(i.type==="relay")return s.includes(t)?(s.splice(s.indexOf(t)+1),{sound:"card"}):bf.includes(t)?ov(s.at(-1),t)?(s.push(t),{sound:"yes"}):r("请从当前末端向上、下、左、右接线。点亮过的站点可以退回。"):r(t===2?"这里传送的是空轨警示信号，不能覆盖。":"医疗回路不能接入广播，换一条路。");if(s.includes(t))i.type==="trace"?s.splice(s.indexOf(t),1):s.splice(s.indexOf(t));else if(s.length<i.answer.length)s.push(t);else return{text:"已选满。点选带编号的材料可以撤回。"};return{sound:"card"}}function QS(n,e){if(n.type==="budget"){let t=e.findIndex((i,s)=>i!==n.answer[s]);return`${n.cards[t][0]}的金额${e[t]>n.answer[t]?"偏高":"偏低"}。可以直接调整，无须重填。`}if(n.type==="match"||n.type==="order"){let t=e.findIndex((i,s)=>i!==n.answer[s]);return n.type==="match"?`${n.requests[t][0]}的材料仍不相符。请回看原话。`:`从第 ${t+1} 步开始，顺序有疑问。`}return"材料中还混有不能直接回答问题的记录，请再看一眼出处。"}function dv(n,e,t){let{esc:i}=n;return`<div class="st-papers">${e.cards.map(([s,r,o],a)=>{let l=t.indexOf(a),c=l<0?"＋":e.type==="trace"?n.icon("check",18):Ut(l+1),d=o?`<small>${i(o)}</small>`:"";return Ve("mark",`<span class="st-paper-select">${c}</span>
      ${d}<strong>${i(s)}</strong><span>${i(r)}</span>`,a,"st-paper"+hn(l>=0),ei(l>=0))}).join("")}</div>`}function eT(n,e,t){return`<div class="st-matching">
    <ol class="st-requests">${e.requests.map(([i,s],r)=>{let o=e.cards[t[r]];return`<li class="${hn(t.length===r)}"><b>${Ut(r+1)}　${n.esc(i)}</b>
        ${o?`<span>${n.icon("arrow",15)} ${n.esc(o[0])}</span>`:""}
        <p>${n.esc(s)}</p></li>`}).join("")}</ol>
    ${dv(n,e,t)}
  </div>`}function tT(n,e,t){let i=e.total-t.reduce((s,r)=>s+r,0);return`<div class="st-balance">
    <div class="st-line"><b>可用魔晶</b><span><strong data-balance>${Ut(i)}</strong> / ${e.total}</span></div>
    <small class="st-tip">拖动刻度分配魔晶，或用加减按钮微调。</small>
    ${e.cards.map(([s,r],o)=>`<div class="st-amount">
      <div><b>${s}</b><small>${r}</small></div>
      <div class="st-number">${Ve("sub",n.icon("minus",17),o,"btn",`aria-label="减少${s}" ${on(!t[o])}`)}
      <strong>${Ut(t[o])}</strong>
      ${Ve("add",n.icon("plus",17),o,"btn",`aria-label="增加${s}" ${on(!i)}`)}</div>
      <input class="st-meter" type="range" min="0" max="${e.total}" step="1" value="${t[o]}"
        data-row="${o}" data-available="${t[o]+i}" aria-label="调整${s}魔晶" style="--amount:${100*t[o]/e.total}%">
    </div>`).join("")}
  </div>`}function nT(n,e,t){return`<div class="st-relay">${e.cards.map(([i,s],r)=>{let o=t.indexOf(r),a=bf.includes(r)?hn(o>=0):" is-danger",l=r===t.at(-1)?"末端":o>=0?"已接通":"";return Ve("mark",`<small>${o>=0?Ut(o+1)+" · ":""}${s}</small><b>${i}</b>${l?`<small>${l}</small>`:""}`,r,`st-node${a}`,ei(o>=0))}).join("")}</div>
  <p class="st-note">${t.map(i=>e.cards[i][0]).join(" → ")}</p>`}function iT(n,e,t){let i=e.steps[t.length],r=e.steps[t.length-1]?.[1][t.at(-1)]?.[1];return`<div class="st-talk">
    ${r?`<p class="st-note">${n.esc(r)}</p>`:""}
    ${i?`<p class="st-question">${n.esc(i[0])}</p><div class="st-pick">
      ${i[1].map(([o],a)=>Ve("mark",`<span>${Ut(a+1)}</span><b>${n.esc(o)}</b>${n.icon("right")}`,a,"st-response")).join("")}
    </div>`:'<p class="st-question">灯墟平静地说，“我想从那扇窗边看看外头。”</p>'}
  </div>`}function sT(n,e,t){let i=30-10*t.filter(o=>o===2).length,s=Math.max(0,Math.min(120,(t.length-1)*30)),r=["极墨只照见桥头，桥尾仍在风雨里。","修订图确认旧桥接到旧电车站。两人一组，禁带重物。请发送引路节拍。","临时灯已回应。每批放行五组，街口保留一条空道。","第一批报平安。电车站有人举起了灯。","还有最后十人。西侧顶棚的裂缝仍在扩大。","桥上没有人了。请给监测台留出安静的几秒。","灯墟确认压力在安全范围，结构振幅正在下降。可以关闭第二环。","第二环平稳停转。完整的消息抵达了广场。"][t.length];return`<div class="st-bridge">
    <div class="st-gauges">
      <div><small>稳定时长</small><strong>${Ut(Math.floor(s/60))}∶${Ut(s%60)}</strong></div>
      <div><small>西侧待撤</small><strong>${Ut(i)} 人</strong></div>
      <div><small>第二环</small><strong>${t.length===7?"已停":t.length>=6?"安全":"运行"}</strong></div>
    </div>
    <p class="st-question">${r}</p>
    <div class="st-stations">${e.cards.map(([o,a],l)=>{let c=t.includes(l)&&l!==2||l===2&&!i||t.length===7;return Ve("mark",`<b>${o}</b><small>${a}</small>`,l,"st-station",on(c))}).join("")}</div>
  </div>`}function uv(n,e,t,i){let s=aa[e.id],r=t.answer,o=lv(s,r),a={match:eT,budget:tT,relay:nT,talk:iT,bridge:sT}[s.type]||dv,l=n.s.hero,c=n.s.story.side[l].length===3||n.s.bonds[l]>=10,d=t.misses>=2?`<p class="st-hint">${n.icon("info",17)} ${n.esc(s.hint)}</p>`:c?`<details class="st-assist"><summary>${n.icon("heart",16)} 与${n.esc(n.cast[l].name)}商量</summary><p>${n.esc(s.hint)}</p></details>`:"",u={match:"交给来访者",order:"核对次序",talk:"回到她身旁",bridge:"发布回执",relay:"试播",budget:"确认分账"}[s.type]||"并置核对",h={order:"按先后点选，点已选项可退回该步。",match:"依次点选材料，点已选项可退回该步。",trace:"选两份材料，再次点选可取消。"}[s.type],f=`<header class="st-activity-title"><h3>${n.esc(s.title)}</h3><p>${n.esc(s.text)}</p></header>
    ${h?`<small class="st-tip">${h}</small>`:""}
    ${a(n,s,r)}
    ${d}
    <div class="st-line st-work-actions">
      <div class="st-actions">${Ve("restart",n.icon("refresh",16)+" 重置","","btn ghost small")}
      ${s.type!=="budget"?Ve("undo","撤回","","btn ghost small",on(r.length<=la(e.id).length)):""}</div>
      ${Ve("solve",u+n.icon("arrow"),"","btn primary",on(!o))}
    </div>`,p=s.type==="talk"||s.type==="bridge",x=s.type==="talk"&&r.length<2?"sad":null;return ar(n,e,t,i,e.hero,f,"st-case",p?"doubt":"skill",x)}var lr=[...Zx,...Jx,...Qx,...ev],wf=Object.keys(no),Ll=n=>({id:n,phase:"intro",line:0,answer:la(n),misses:0,option:-1,receipt:null});function mv(){return{chapter:0,history:[],run:Ll(0),review:null,finished:!1,endOpen:!1,endCity:null}}var Mf=n=>n.review||n.run,ns=(n,e)=>!!n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length===e.length&&e.every(t=>Object.hasOwn(n,t)),gv=(n,e,t,i)=>{let s=lr[n];if(e==="intro"){let r=(s.echo||[]).map(o=>E(o.who,o.texts[i[o.from]],"speak",null,Vn[n].scene));return[...s.lead||[],...r,...s.intro]}return e==="finding"?s.finding:e==="result"?[...s.choices[t].reply,...s.outro]:[]},Dl=(n,e)=>gv(n.id,n.phase,n.option,e);function xv(n,e){let t=gv(n.id,"intro",n.option,e),i=lr[n.id];return n.phase==="finding"?t:n.phase==="result"?[...t,...i.finding,E("你的议决",i.choices[n.option].title)]:[]}function Sf(n,e){return(lr[n].echo||[]).map(t=>({scene:Vn[t.from].title,record:lr[t.from].choices[e[t.from]].record,city:t.city[e[t.from]]}))}function rT(...n){let e={};for(let t of n)for(let[i,s]of Object.entries(t))e[i]=(e[i]||0)+s;return e}function Nl(n,e,t){let i=lr[n].choices[e],s=Sf(n,t);return{city:rT(i.city,...s.map(r=>r.city)),bonds:i.bonds}}function hv(n,e){return ns(n,Object.keys(e))&&Object.entries(e).every(([t,i])=>Number.isFinite(n[t])&&n[t]>=Math.min(i,0)-1e-9&&n[t]<=Math.max(i,0)+1e-9)}function pv(n,e,t){if(!ns(n,["id","phase","line","answer","misses","option","receipt"])||!xt(n.id,0,11)||!xt(n.misses,0,9)||!xt(n.option,-1,2))return!1;let s=["intro","case","finding","vote","result","report"].indexOf(n.phase);if(s<0||!av(n.id,n.answer)||(t?n.id>=e.length:n.id+ +(s===5)!==e.length)||s===0&&(n.misses>0||JSON.stringify(n.answer)!==JSON.stringify(la(n.id)))||s>=2&&!_f(n.id,n.answer)||s<3&&n.option!==-1||s>3&&n.option<0)return!1;if(s===5&&!t){if(e[n.id]!==n.option||!ns(n.receipt,["city","bonds"]))return!1;let r=Nl(n.id,n.option,e);if(!hv(n.receipt.city,r.city)||!hv(n.receipt.bonds,r.bonds))return!1}else if(n.receipt!==null)return!1;return xt(n.line,0,Math.max(0,Dl(n,e).length-1))}function vv(n){return!xt(n.chapter,0,3)||!Array.isArray(n.history)||n.history.length>12||!n.history.every(e=>xt(e,0,2))||!pv(n.run,n.history,!1)||!(n.review===null||pv(n.review,n.history,!0))||n.finished!==(n.history.length===12)||typeof n.endOpen!="boolean"||n.endOpen&&(!n.finished||n.review!==null)?!1:n.finished?ns(n.endCity,wf)&&wf.every(e=>Number.isFinite(n.endCity[e])&&n.endCity[e]>=0&&n.endCity[e]<=100):n.endCity===null}function Ul(n){n.s.story.chapter=0,n.s.story.review=null,n.s.story.endOpen=!1,n.go("story")}function yv(n){let t=n.story.history.length;return to.map(([,i],s)=>{let r=Math.max(0,Math.min(3,t-s*3)),o=Vn[s*3+Math.min(r,2)],a=t>=s*3,l=r===3?"本幕已封存，可从主线篇章重读。":a?`${o.title}　${o.hook}`:`读完《${to[s-1][1]}》后解锁。`;return{title:`第${io[s]}幕　${i} ${r}/3`,text:l,done:r===3,route:a&&r<3?"story":"chapters"}})}function oT(n,e){let t=n.s.story;if(t.review||e!==t.run||e.phase!=="result"||e.id!==t.history.length)return;let i=Vn[e.id],s=lr[e.id],r=s.choices[e.option],o=Nl(e.id,e.option,t.history),a={...n.s.city},l=[...n.s.bonds];n.change(o.city);for(let[c,d]of Object.entries(o.bonds)){let u=Number(c),h=d>0?"我赞同":"我对此有保留";n.remember(u,`${i.title} · ${r.title}。${h}。`,d)}if(e.receipt={city:Object.fromEntries(Object.keys(o.city).map(c=>[c,n.s.city[c]-a[c]])),bonds:Object.fromEntries(Object.keys(o.bonds).map(c=>[c,n.s.bonds[c]-l[c]]))},n.evidence({...s.file,id:`chronicle-${Ut(i.id+1)}`,text:`${s.file.text}　书记批注：${r.record}`}),n.note(`${Is(i.id)}　${i.title}`,r.record,"议会纪事"),t.history.push(e.option),t.chapter=Math.min(3,Math.floor(t.history.length/3)),t.history.length===12){t.finished=!0,t.endCity=Object.fromEntries(wf.map(c=>[c,n.s.city[c]]));for(let c=0;c<8;c++)Object.hasOwn(o.bonds,c)||n.remember(c,`低空平台 · 我在场听过首月议案「${r.title}」。`);n.note("低空平台 · 第一份月报",Ef(t).policy,"议会纪事")}}function Pl(n,e,t){e.phase=t,e.line=0;let i=Dl(e,n.s.story.history)[0]?.sound;i&&n.sound(i)}function aT(n,e){let t=n.s.story,i=Dl(e,t.history);return i.length?e.line<i.length-1?(e.line++,i[e.line].sound&&n.sound(i[e.line].sound),!0):(e.phase==="intro"?Pl(n,e,"case"):e.phase==="finding"?Pl(n,e,"vote"):e.phase==="result"&&(oT(n,e),Pl(n,e,"report"),n.sound(t.review?"card":"bell")),!0):!1}function fv(n,e){let t=n.s.story;t.review=null,t.endOpen=!1,e<t.history.length?t.review=Ll(e):e<=11&&t.run.phase==="report"&&(t.run=Ll(e)),n.go("story")}function bv(n,e,t){let i=n.s.story;e==="tab"&&xt(t,0,3)?(i.chapter=t,n.refresh()):e==="open"&&xt(t,0,Math.min(i.history.length,11))?fv(n,t):e==="resume"?fv(n,Math.min(11,i.history.length)):e==="end"&&i.finished&&(i.review=null,i.endOpen=!0,n.go("story"))}function Tf(n,e,t){let i=n.s.story,s=Mf(i);if(!i.endOpen){if(e==="close-review"&&i.review)return i.chapter=Math.floor(s.id/3),i.review=null,n.go("chapters");if(e==="next"&&aT(n,s))return n.refresh();if(e==="prev"&&s.line>0)return s.line--,n.refresh();switch(s.phase){case"case":{let r=cv(s,e,t);if(!r)break;r.done&&Pl(n,s,"finding"),r.text&&n.toast(r.text),r.sound&&n.sound(r.sound),n.refresh();break}case"vote":{if(e==="option"&&xt(t,0,2))s.option=t;else if(e==="decide"&&s.option>=0)Pl(n,s,"result");else break;n.refresh();break}case"report":{e==="continue"&&!i.review?(i.finished?i.endOpen=!0:i.run=Ll(i.history.length),n.refresh()):e==="return-live"&&i.review&&(i.review=null,!i.finished&&i.run.phase==="report"&&(i.run=Ll(i.history.length)),i.finished&&(i.endOpen=!0),n.refresh());break}}}}var lT=[["星期四的长桌","复核日定在每周四。第一周桌前坐了九个人，第二周来了二十七个。修环的零件分两批抵港，贺师傅只好在墙上多添了一张延期单。"],["沿街亮起的窗口","街角的旧机器一台台亮起。阿苇带着妹妹替邻居登记。第二周电表超过了原定刻度，诊所和夜校开始轮用同一条线。"],["轮班表上的名字","四环有了固定的检修班。三十七份旧单里，有人第一次等到了上门的脚步声。新额度的队还很长，狂燧每周来念一次没有兑现的日期。"]];function Ef(n){let e=n.history,t=n.endCity,[i,s]=lT[e[11]],r=["许先生又送来一张盖章的回函。那份附件还在调阅，他已经不必再交一次魔晶。","两盘磁带仍在鉴别。许先生拿走了一份申请副本，名字没有出现在街口的广播里。","桥头与海面的时钟仍在校正。许先生把父亲的旧表交给钟铺，叮嘱先别动指针。"][e[5]],o=["到点那一刻，灰数真的把计费杖交了出去。接班的人拿反了，忙得大家笑了半天。","街区观察席还在。一次旧街改道，是住在拐角的旅店老板先发现图上的错。","独立席的副本多了许多圈点。灯墟最珍惜的是“尚不能确认”下面那一行留白。"][e[7]],a=t.trust>=64?"自带板凳的人越来越多，仍有人隔着面具提问。":t.trust>=35?"有人来过一次就走了，也有人每星期都来听。":"街坊宁愿把信留在门外。书记轮流去巷里回话。",l=t.credit<26?"公帑吃紧，几笔采购改成了分期。":t.power<35?"备用电量还不够，夜班列车隔站停靠。":t.order<42?"交接表上仍有空格，值守的人常常要再跑一趟。":"早班车重新开到旧城区。下一趟能不能准点，仍要看夜里那班人。";return{title:i,policy:s,accident:r,oversight:o,folk:a,burden:l}}function Af(n,e,t,i=!1){let{esc:s,icon:r}=n;return`<div class="st-pick">${e.map((o,a)=>{let l=o.city&&Object.keys(o.city).length?`<small>${es(n,o.city)}</small>`:"";return Ve(i?"side-option":"option",`<span>${Ut(a+1)}</span><div><b>${s(o.title)}</b>
        <p>${s(o.purpose)}</p>${l}</div>${r(a===t?"check":"right",19)}`,a,"st-response"+hn(a===t),ei(a===t))}).join("")}</div>`}function cT(n,e,t,i){if(t)return"<small>仅供重读，原决定不变。</small>";let s=e.option>=0,r=s?Nl(e.id,e.option,n.s.story.history).city:{},o=s?i.echo?.length?"预计 · 含回响":"归档预计":"当前城况",a=Object.entries(no).map(([l,c])=>{let d=n.s.city[l],u=Math.max(0,Math.min(100,d+(r[l]||0)));return`<span class="${u===d?"":u>d?"is-gain":"is-cost"}">${c} <b>${n.esc(u)}</b></span>`});return`<small class="st-forecast" aria-live="polite"><em>${o}</em>${a.join("")}</small>`}function dT(n,e,t,i,s){let{hero:r}=n.s,o=n.cast[r],a=`<header class="st-activity-title">
    <h3>${n.esc(s.question)}</h3><p>${n.esc(s.reason)}</p>
  </header>
  <blockquote class="st-advice">
    ${n.portrait(r,"st-portrait")}
    <div><b>${n.esc(o.name)}的旁笺</b><p>${n.esc(s.advisors[r])}</p></div>
  </blockquote>
  ${Af(n,s.choices,t.option)}
  <div class="st-line st-work-actions">
    ${cT(n,t,i,s)}
    ${Ve("decide","确认议决"+n.icon("feather"),"","btn primary",on(t.option<0))}
  </div>`;return ar(n,e,t,i,r,a,"st-vote","speak")}function uT(n,e,t,i,s){let{esc:r,icon:o}=n,a=n.s.story,l=s.choices[t.option],c=t.receipt||Nl(t.id,t.option,a.history),d=Sf(t.id,a.history),u=i?`<p class="st-note">原档选择　${r(s.choices[a.history[t.id]].title)}</p>`:"",h=d.length?`<div class="st-echoes">
    <small>前事回响　·　已计入本场</small>
    ${d.map(g=>`<p><b>${r(g.scene)}</b>　${r(g.record)}　${es(n,g.city)}</p>`).join("")}
  </div>`:"",f=t.id===Vn.length-1?"阅读城市后记":`${Is(t.id+1)}　${Vn[t.id+1].title}`,p=i?Ve("return-live",(a.finished?"回到后记":"继续原进度")+o("arrow"),"","btn primary"):Ve("continue",f+o("arrow"),"","btn primary"),x=`<div class="st-record">
    <span class="st-overline">${o(i?"eye":"check",16)} ${i?"重读推演　/　不计入存档":"本场已归档"}</span>
    <h3>${r(l.title)}</h3>
    <p>${r(l.record)}</p>${u}
    <div class="st-file"><small>${o("archive")} ${r(s.file.source)}</small>
      <h4>${r(s.file.title)}</h4><p>${r(s.file.text)}</p>
    </div>
    ${h}
    <div class="st-results">
      <div><small>${i?"预计城市变化":"雾港"}　</small>${es(n,c.city)||"已达边界"}</div>
      <div><small>${i?"预计态度变化":"席间"}　</small>${es(n,c.bonds,!0)||"已达边界"}</div>
    </div>
  </div>
  <div class="st-actions st-work-actions">${i?"":Ps("files",o("archive")+" 档案馆","btn ghost")}${p}</div>`;return ar(n,e,t,i,e.hero,x,"st-report","agree",e.id===11?"smile":null)}function hT(n){let e=n.s.story,t=Ef(e);return ts(n,"roof",4,"agree","smile",1.16),`<section class="st-root st-aside st-ending">
    <div class="st-left-label"><span class="st-overline">四 幕 十 二 场　/　完</span><h2>空中圣阁</h2></div>
    <article class="st-folio">
      <div class="st-overline">${n.icon("feather")} 城市后记　/　一个月后</div>
      <h2>${t.title}</h2>
      <p>${t.policy}</p><p>${t.oversight}</p><p>${t.accident}</p><p>${t.folk}${t.burden}</p>
      <div class="st-end-stats">${Object.entries(no).map(([i,s])=>`<div><small>${s}</small><b>${n.esc(e.endCity[i])}</b></div>`).join("")}</div>
      <small>以上为终场记录。日常、议会及治理仍可继续，重读不改写本周目。</small>
      <div class="st-actions st-work-actions">${Ps("chapters","重读篇章")}${Ps("daily","角色日常")}${Ps("hub","回到大厅"+n.icon("arrow"),"btn primary")}</div>
    </article>
  </section>`}function _v(n){let e=n.s.story;if(e.endOpen)return hT(n);let t=Mf(e),i=e.review!==null,s=Vn[t.id],r=lr[t.id];return t.phase==="case"?uv(n,s,t,i):t.phase==="vote"?dT(n,s,t,i,r):t.phase==="report"?uT(n,s,t,i,r):kl(n,s,t,i,Dl(t,e.history),xv(t,e.history))}var kt=(n,e,t,i,s=null)=>({title:n,ask:e,lines:t,choices:i,callback:s}),Be=(n,e,t,i)=>({title:n,purpose:e,city:t,reply:i}),wn=(n,e)=>({title:n,text:e}),Ls=[{title:"两枚未入账的魔晶",scene:"hall",place:"议会厅 · 侧门收费亭",guest:5,brief:"杖尖多跳了两格，灰数却不肯把它抹平。她想再走一遍今天的队伍。",parts:[kt("空格","陪她从哪一头查起？",[Re("最后一个窗口已经落帘。灰数对着空无一人的收费亭，把计费魔杖从零又拨到二。"),E(0,"多了两枚。少两枚，我知道该找谁。多两枚，他们却劝我赶紧把账结了。","doubt"),E("换班学徒","最末尾有个穿雨衣的小个子，踮脚投了两次。后面的人把他挤走了。")],[Be("封存这一格计费记录","保持原样，重新核对队列时刻。",{order:2,power:-1},E(0,"好。笔给我。第一处经手签名，得是那个叫大家快一点的人。是我。","agree")),Be("跟着学徒去排一次队","窗口重新开一会儿，请他照原样演示。",{trust:2,credit:-1},E(0,"我排最后？……行。别给我让位置。刚才谁站在最末尾，我就站到哪儿去。","walk"))]),kt("手够不到的地方","要让下一位排到这里的人看见什么？",[Re("投晶口垂着一块小铜牌。大人站直时能看见“已收讫”，学徒弯下腰，铜牌刚好被栏杆遮住。"),E(0,"我每天从亭子里抬头看全城，居然不知道，往下半尺还有一座城。","doubt"),E(5,"做个矮些的回执口，还是让收据声响一点？工匠今天只剩一段工时。")],[Be("把回执降到栏杆下面","让轮椅和孩子都能直接看见读数。",{trust:2,credit:-1},E(0,"尺寸让学徒来定。我这双手，量出来的又会是原来的高度。","agree")),Be("加一声短促的收讫铃","先让拥挤时看不到屏幕的人也能听见。",{order:2,power:-1},E(0,"别用圣阁正钟。那声音一响，队里的人以为自己还要再交一回。","speak","smile"))],["时间线上只有一位客人，却有两次连续的投晶。两个刻度相差一眨眼。","排到窗口时，我连身后的脚步都听得见。那时候再催一句，手真会多动一下。"]),kt("领回自己的名字","孩子已经来认领，多收的原因记在哪一页？",[E("穿雨衣的孩子","我知道那是娘的两枚。可是她说，去问主教会被笑话。"),E(0,"我的窗口让你多付了一次。这个签名你带回去。她若不信，让她来笑我。","agree")],[Be("写进交班簿的首条","请每班开窗前做一次低位检查。",{order:2},E(0,"以后先弯腰，再营业。这个规矩我记住了。","speak","smile")),Be("请排队的人替新窗口验收","下一班从队伍末尾开始听意见。",{trust:2},E(0,"明天我也来。别替我留位置，我知道队尾在哪儿。","speak","smile"))],["回执降低了。今天有个坐轮椅的老先生，第一个告诉我还差半寸。","铃铛响了一下，雨衣里的小脑袋就抬起来了。问他的第一句话是“钱能拿回去吗”。"])],ends:[wn("开窗前的第一件事","换班簿上多了一行很细的金字。灰数当着学徒弯下腰，确认矮处也能看清一次收费。"),wn("队尾的常客","学徒说，偶尔会有个戴着极高帽子的女人来排最后一位。她只看回执，绝不催前面的人。")]},{title:"铃声停下以后",scene:"light",place:"对齐室 · 窗边小桌",guest:3,brief:"旧铃只有允许与拒绝两种声响。灯墟带来半句不知该归到哪里的答复。",parts:[kt("半句","这一行尚未说完的话，先放到哪里？",[Re("窗边小桌上摊着两只纸袋，一只写着“允许”，一只写着“拒绝”。灯墟夹着一张窄纸条，迟迟没放下。"),E(1,"“我还不能确定，请给我一点时间。”我试了好几遍，两个袋子都装不下。","doubt"),E(1,"这句话说出口，门口的人会不会觉得，我连自己的工作都做不好？","speak","sad")],[Be("在桌上折一个暂缓袋","让它有自己的位置，标上答复期限。",{order:2},E(1,"纸不够，我拿旧信封反过来用。不会有人把它误认成拒绝单了。","agree")),Be("请她亲口向等待的人解释","一起走到门口，问对方愿意等多久。",{trust:2},E(1,"能陪我到门槛前面吗？到了那里，我想自己把它念完。","walk"))]),kt("轻一点的信号","请极墨怎样布置暂缓提示？",[E(3,"锐光撤掉了。这里还要有一点提示，否则看不见你在工作的人，会以为窗口关了。"),E(1,"能不能不要一下子就亮？有时候，我明明知道那是自己的灯，身体还是会先躲开。","doubt")],[Be("用一圈渐亮的琥珀色","倒数从外向内，剩余时间一眼可见。",{order:2,power:-1},E(1,"我想把最后一格留得宽些。说“请再等我一会儿”，也要一点时间。","agree")),Be("放一张手写的报时牌","每次换牌，先与对方说几句话。",{trust:2,order:-1},E(1,"我想自己写。字歪些也好，他们会知道，背后真的有人在想。","speak","smile"))],["我给新袋子补了一个日期。第一张纸，今天按时取出来了。","门外那个人说他可以等到午饭前。原来有些时间是可以商量的。"]),kt("再响一次","警报又来了，她想请你替她做一件事。",[Re("远端发出一声低鸣。灯墟的手往回收了一寸。她没有掩饰，等手指慢慢放松，才把那张窄纸条翻到背面。"),E(1,"我读出来的时候，能不能请你听着？有一个地方，我怕自己又会把它吞掉。","speak")],[Be("把她说出的停顿也记下来","留下完整经过，供她自己回看。",{order:1,trust:1},E(1,"“我还不确定。”后面那一格，只写我停了两次就好。不用写我在道歉。","agree")),Be("站到窗口外，作为来问的人听","让她自己决定从哪一句开始。",{trust:2},E(1,"谢谢你没有替我接下半句。我刚才停得很久，其实一直在想该怎么说。","speak","smile"))],["琥珀色的最后一格还亮着。我想在它熄灭以前，试着开口。","我把牌子换了个方向。这样我们都能看到，还剩几分钟。"])],ends:[wn("第三只纸袋","暂缓袋始终挂在两只旧袋之间。每到日落，灯墟都会把尚欠的答复逐一念给自己听。"),wn("窗口外的那把椅子","来问的人有时先说自己还能等多久。灯墟仍会偶尔停顿，愿意听她说完的人也多了一些。")]},{title:"磁带的另一面",scene:"rail",place:"东环站 · 街头点歌台",guest:6,brief:"狂燧收到一卷只有半首歌的磁带。另一面有人说了一句话，拜托她别播。",parts:[kt("半首安可","怎样找到录歌的人？",[E(2,"听见没有，这个破音！高了半个调，还偏偏高得这么好听。我想请她站到台上唱完。","speak","smile"),Re("磁带翻过来。很轻的一句，“后面这一段，能不能只留给我妹妹？”"),E(2,"我按停了。你那是什么眼神？我也知道什么叫只留给一个人。","object")],[Be("只播一段重新弹的伴奏","公开寻人，原声留在录音室。",{trust:2,power:-1},E(2,"我来弹。那个破音我可学不会，算她的独家签名。","skill")),Be("去车站问当晚的乐手","从后台逐个联系，今晚不插播。",{order:2,trust:-1},E(2,"走，挨个敲门。要是被当成来追房租的，记得替我解释。","walk","smile"))]),kt("她想删掉的那一声","姐姐只同意播上半段。怎样让剪口听得出来？",[E("车站歌手","唱到那里，我妹妹在台下喊我。她的声音想留给我自己。"),E(6,"注明“经本人同意节选”。还有件小事，维修时有人把试录版也存进了公共目录。","doubt"),E(2,"我去撤。唱到一半戛然而止，大伙会不会以为喇叭又坏了？","doubt")],[Be("在剪口加一句口播","说明这段录音为什么到此为止。",{trust:2},E(2,"“剩下那一段，已经有听众啦。”这句怎么样？","speak","smile")),Be("停一拍，切到现场合奏","由歌手亲自决定接进哪一个小节。",{trust:1,order:1},E(2,"唱到这儿，她抬下巴，我就进。看她的，今天我给别人伴奏。","agree"))],["我弹错了两个音。她循着声音来纠正我，顺便告诉我她的名字。","站务员认得那只红色话筒。找到她的时候，她还在给妹妹梳头。"]),kt("更正也要有听众","误存的试录被点开过三次，你们如何处理？",[E(2,"有三个人听过试录。我可以把文件撤下来，却不能把他们的耳朵也拔掉。","speak","sad"),E("车站歌手","别再把妹妹的事讲一遍。请让那三个人知道，我不愿意他们往外传。")],[Be("给三张点歌回执补一行提醒","只通知原先听过的人，说明撤下原因。",{order:2},E(2,"这一次我只想要三个人听见。一个都不能少，也别多。","agree")),Be("请点歌台挂一条不具名撤回说明","提醒持有旧副本的人别再转送。",{trust:2},E(2,"歌名也不写。写“昨夜试录的那一段，主人想收回去”。","speak"))],["昨夜那句口播有人学会了。今天我得把另一句话也送到。","昨夜合奏接进来的时候，她妹妹在台下拍了一下手。我看见了，没录。"])],ends:[wn("三个回音","点歌台多了收回误播的回执。狂燧说更正也要走原来的路，哪怕听众总共只有三位。"),wn("留白的安可","从此狂燧会在每首安可曲前留一拍给台下。歌手若没有抬头，她就一个人把前奏再弹一遍。")]},{title:"第五扇窗",scene:"archive",place:"观测台 · 东墙脚手架",guest:7,brief:"四束光照过同一栋楼，屋里的人却说，图上少了一户。",parts:[kt("四次曝光","什么能用来确认第五扇窗的位置？",[E(3,"一、二、三、四。我从每个角度数过，四扇窗。可是这封信的落款，写的是“五号窗台”。","skill"),Re("四幅投影重合，楼角只剩一块白亮的反光。信纸中间夹着一片干枯的薄荷。"),E(7,"旧图写着四户。修订栏里，夹着一张没有盖章的加建申请。","doubt")],[Be("请她趁日落重拍反光处","换个时刻，比较阴影边缘。",{power:-1,order:2},E(3,"光走一小段，我在这里等。想不到我最常使唤的东西，也有不肯听话的一天。","speak","smile")),Be("顺着薄荷味去敲门","先征得住户同意，听她描述楼角。",{trust:2},E(3,"我带一张白纸去。说不准今天该轮到她画给我看。","walk"))]),kt("画外的人","住户不愿让画面照进屋里。图上怎么画？",[E("五号窗的婆婆","以前这里是个晾衣台。画我种的薄荷可以，屋里老伴睡觉的样子可别画进去。"),E(3,"画家最偷懒的地方，是以为照得足够亮，就可以不问别人。","doubt")],[Be("只画窗框外沿和遮蔽线","在图例里标明未观测的范围。",{order:2},E(3,"虚线止在窗框。框里是什么颜色，就让她自己知道。","skill")),Be("请婆婆添上一片薄荷","由住户自己选一个公开的记号。",{trust:2},E(3,"她把叶脉画得比我细。我想请她在旁边签个小小的名字。","speak","smile"))],["日落时，白斑里露出来一只细长的花盆。花盆后头还有人冲我们招手。","薄荷的味道从楼梯后飘过来。五号窗在四扇正窗的背后，拐了个弯。"]),kt("光交到谁手里","新图要挂在街口，谁来决定下次如何更新？",[E(3,"今天是窗子。明天换成一条通道，我若还漏掉它，路过的人会走向哪里？","doubt"),E(7,"我能保存每一次改动。要先有人愿意告诉我们，什么地方变过。")],[Be("挂一支可移动的观测尺","邀请路人标出图上看不见的角落。",{order:2,credit:-1},E(3,"那个刻度我写成“从这里起，请到现场确认”。","skill")),Be("把下一次补图交给街坊","带一束光过去，教他们自己取景。",{trust:2,power:-1},E(3,"握这里。你不用把手伸到我的高度，站在你自己的地方看就好。","agree"))],["窗里留白以后，居然有人第一次看懂了那条虚线。","婆婆画的薄荷开出一小朵花。她说，下次记得把季节也标上。"])],ends:[wn("标尺止步之处","新地图的每条光束都有终点，往外只剩柔软的铅笔线。五号窗台的花盆留在边缘。"),wn("第五位画师","下一次画街景时，极墨在脚手架下站了一整天。楼上那位画师交来了一张满是薄荷的图。")]},{title:"等最后一碗饭",scene:"market",place:"玻璃廊 · 站台临时厨房",guest:2,brief:"每晚总多出一碗白饭。她说那一碗有人吃，只是钟走得比人快。",parts:[kt("多出来的一份","今晚在哪里等她说的那个人？",[Re("收摊钟响，铁盆里刚好还有一碗白饭。蔚湛思把它盛得松松的，像一小堆落了地的雪。"),E(4,"昨晚也剩这么多。你看，门前有一对湿鞋印，走到这里又回去了。","doubt"),E(2,"开个广播，问问谁没吃晚饭？别这么看我，我会把声音拧小一点的。","speak")],[Be("把桌子留在门边","不用报名字，晚来的人也能坐下。",{trust:2},E(4,"再摆一副碗筷吧。一个人坐在一张大桌旁，会以为自己耽误了大家。","agree")),Be("问问最后一班车何时进站","去站台口守着，看看谁总赶不上饭点。",{order:1,trust:1},E(4,"我端着就行。走得慢一点，饭就不会晃得结成一团啦。","walk","smile"))]),kt("收摊以后","怎样让每个晚班的人都知道，厨房还在等？",[E("清扫员","最后一节车还没扫完就听见收摊钟了。我看你们都在收拾，不好意思往里走。"),E(4,"我也想早点回家呀。所以想把饭给你，再和你一起走回去。顺路嘛。","speak","smile")],[Be("约定两声轻响再收桌","让她在门口敲两下盆沿，等候回应。",{trust:2},E(4,"当、当。第二下慢一点。这样不会和最后一班车的铃声混在一起。","skill","smile")),Be("把收摊时间往后挪一班车","请值守员分两班吃饭，留够热饭。",{order:2,credit:-1},E(4,"那我也晚一点吃。比起一个人吃得很快，我喜欢两个人慢慢吃。","agree"))],["那双湿鞋停下来了。进来的人没先问饭钱，先问，另一副碗筷是谁的。","车门都关了，还有个人从最末一节走出来。她的鞋底是湿的。"]),kt("第一个吃饭的人","清扫员带来了另一个难题。",[E("清扫员","我天天见你分饭。最后我也吃上了。你自己呢？"),Re("蔚湛思低头看了看空盆。盆底映出一张有点心虚的笑脸。"),E(4,"今天我本来留了一口的。嗯……刚才那个小朋友又要了一点点。","speak","surprise")],[Be("让值班的人和她一起吃第一碗","订下谁盛饭谁也要坐一会儿的约定。",{trust:2},E(4,"好，明天开饭的时候，你负责叫我。我要是忘了，就敲两下桌子。","speak","smile")),Be("每天轮流多备一份","把临时加饭也算进厨房的用米量。",{order:2,credit:-1},E(4,"多出来的那一份，今天是我的啦？那我可以把它盛得特别松吗？","agree","smile"))],["锅贴铺的大叔学了第二声。等我敲完，他总拿铲子接一下。","晚班刚好赶上热的。现在走到门口的脚印，都是成对往里去的。"])],ends:[wn("并排放好的两双筷子","后来每到开饭，最先听见的总是有人轻敲桌面。蔚湛思知道，那是自己的位置有人替她留着。"),wn("厨房里的第十三份","用米簿上多了一格“临时”。有一天它恰好空着，蔚湛思和清扫员分吃了两碗特别蓬松的白饭。")]},{title:"折扇背后的账",scene:"market",place:"市集 · 龙祈配额摊",guest:0,brief:"一把扇子摊开，竟比预算簿多了一栏。余千询说，那是她最难报销的一项。",parts:[kt("没有工号的手","试行账本少记了什么？",[Re("余千询用折扇压住一卷被风掀起的许可书。扇面背后写满小小的正字。"),E(5,"借桌，搬货，半夜替人重启设备。账上叫“街坊自愿”。扇子背面，我给他们记了四十个小时。","doubt"),E(0,"要把这四十个小时加进去，昨天那一页的盈余可就没那么好看了。")],[Be("照工价列入本月成本","承认实际支出，缩减下次布展的预算。",{trust:2,credit:-2},E(5,"难看些就难看些。总不能让圣阁以为，在龙祈长一双手是不要钱的。","agree")),Be("先把工时换成可兑的轮休","留下自选领款的入口，先安排替班。",{order:2,credit:-1},E(5,"替班的人也要领钱。最好再留一行，写清谁来替替班的人。","skill"))]),kt("谁先等一等","分配盘上只够给一家商户加开一班。",[E("面包铺老板","我夜里要算明早的订单，白天再给我算，面早发过头了。"),E("修鞋摊主","可你们上周就说过，这回轮到我了。"),E(5,"我能用商单把时间买下来，却买不回一句已经许出去的话。","doubt")],[Be("兑现排队顺序，商单另付加班费","守住上次的约定，短期支出增加。",{order:2,credit:-2},E(5,"这笔加班得先问值夜的人愿不愿意。你去问摊主，我去和他们谈。","agree")),Be("请两家当面协商交换时段","允许拒绝，接受交换者下次先选。",{trust:2,order:-1},E(5,"两份回执给当事人自己拿着。下个月若再改一次，我也要先去问他们。","skill"))],["四十小时一入账，商行马上开始讨价还价。好，肯谈就还有得谈。","轮休名单排出来，才知道最累的那个人，已经连着来了七天。"]),kt("把扇子还给风","以后这些小字要写在哪里？",[E(5,"你试试替我扇两下。怎么，不敢？一扇就把四十个小时全藏起来了。","speak","smile"),E(0,"我的计费杖也有刻度外的支出。我想知道，你会怎么把它们留给下一班。","doubt")],[Be("设一栏人人能查的实际人力","开市和闭市各核一次，记工时不列个人住址。",{order:2},E(5,"好。从明天起，只准在扇子上画花。工时写在大家都找得到的地方。","speak","smile")),Be("让每一班自己选一位核账人","按周轮换，保留当事人的复核回执。",{trust:2},E(5,"那第一个核账人就请修鞋的师傅来。他连上个月少排了一刻钟都记得。","agree"))],["修鞋摊如约用上了那一班。面包铺也送来一张盖着面粉印的额外工单。","今天两个摊主把时段又换回来了。他们说，自己拿主意挺好。"])],ends:[wn("有人手的预算","余千询把两份成本并排给灰数看。收入少了一截，夜间报修反倒不再总落在同一双手上。"),wn("摊主议事日","周三收摊时，修鞋摊前便有人聚起来核账。余千询摊开扇子，背后只画着一枝开得很好的花。")]},{title:"退回的第一页",scene:"archive",place:"奥庭 · 双语印刷间",guest:1,brief:"一页说明被原封不动地退了十九次。第二十次，有人在空白处画了一扇门。",parts:[kt("门把手在哪边","请把给夜班工人的第一句话改得好懂一点。",[Re("打印机吐出一张皱巴巴的纸。智乐美扶正眼镜，对着页边一扇手画的小门，看得比正文还仔细。"),E(6,"“Appeal received”，中文写“申诉已受理”。我来回读了二十遍，两边都对。为什么有人画扇门呢？","doubt"),E("夜班工人","我只是想问，收完这张纸，我是回去上班，还是得继续站在门口？")],[Be("补上“您现在可以离开”","先回答眼前的问题，下一行再写期限。",{trust:2},E(6,"这一句两边都得添。谢谢你替我找到门把手。","agree")),Be("把下一步画成两条路线","分别标出当场等候与回家收件的办法。",{order:2,credit:-1},E(6,"这扇小门正好放在最前面。我要先问问画它的人，愿不愿意让它印在纸上。","skill"))]),kt("少了一个词","怎样修订已经印出去的通知？",[E(1,"有人拿着这张纸来问我，为什么写着今天一定有答复。","doubt"),E(6,"“May reply today”。我把 may 落在页缝里了……我刚让大家放心回家，倒叫他们回去空等。","speak","sad")],[Be("将新旧两句并排贴在原窗口","标明错漏与版本，取回旧件的人一眼可比。",{order:2},E(6,"更正人这栏我自己签。旧纸就贴在左边，一张也别拿走。","skill")),Be("给所有领过通知的人补发更正","保留旧版，另用回执渠道送达。",{trust:2,credit:-1},E(6,"寄到他们能收到的地方，别叫他们为了我的一个词再跑一趟。","agree"))],["那位工人拿到新纸，真的回去上班了。午后，我才发现第二行出了问题。","路线图印得很清楚。可图旁边那一行英文，我刚刚又看了一遍。"]),kt("第二十一次","新稿该由谁来读第一遍？",[E("夜班工人","这回借我一支笔。这个词也许没写错，可我们车间的人平时不这么说。"),E(6,"以前我把试读当成最后一道礼节。现在看来，恐怕得挪到第一道。","speak","smile")],[Be("请他照纸上的话办一遍手续","核查每个动作和期限是否找得到。",{order:2},E(6,"我站到门后扮窗口。对，走到我这儿，才算这一页写完。","agree")),Be("请他拿自己的话讲给下一班","把大家常说的词记在图旁，保留原译参考。",{trust:2},E(6,"我坐最后一排听。这次换我把不认识的地方圈起来。","speak","smile"))],["有人把原窗口那两句抄在车间黑板上。想不到我的错字也有放大的时候。","第二十张更正回执收到了。纸背面又画了一扇小门，这次是开着的。"])],ends:[wn("会走的纸","每次印刷前，智乐美都带着新稿从入口走到受理席。走不通的地方，旧稿和新稿一起留下。"),wn("夜班词典","双语日志多了第三栏，标题是“我们平常这样说”。第一页的人名，是那位画门的夜班工人。")]},{title:"一张空白借阅单",scene:"archive",place:"奥庭 · 长卷地下库",guest:3,brief:"有人借走了钟楼的一分钟。宛暗慧的卷轴记着归还日期，唯独没有那一分钟。",parts:[kt("缺口","借阅单的背面，有一小片褪色的蓝。",[Re("无尽卷轴从书架后面绕回来，恰好停在一张空白借阅单前。馆藏编号旁，只有“钟楼，午间一分”几个小字。"),E(7,"每天中午，钟楼会替广场留一分钟安静。这里有三百六十四份记录，偏偏少了我第一次经过的那天。","doubt"),E(7,"我记得那天的声音。可记得，和有一份能交给别人看的记录，是两回事。")],[Be("查看相邻两日的编号","沿旧索引找出缺口最早出现的地方。",{order:2,power:-1},E(7,"编号连着。看来它从来没有入过库。原来没有收到，也会被人记作已经归还。","skill")),Be("去问钟楼边的老摊主","收一份注明来源的个人回忆。",{trust:2},E(7,"他说那天广场都是水。我倒记得自己的裙边是干的。先把两句话都写下吧。","walk"))]),kt("两种天气","目击者的回忆彼此矛盾，要怎样保留？",[E(3,"那片蓝，可能是旧式玻璃底片沾的药水。我能显出楼顶的一小角，钟面以下全是雾。","skill"),E(7,"摊主说雨很大。看钟人说天气晴朗。谁也没说自己是站在哪一边看。","doubt")],[Be("把地点与时间分别补到口述旁","先分清各自能见的范围，保留差异。",{order:2},E(7,"一位在檐下，一位在钟顶。雾港的天气，原来可以只隔十七级台阶。","speak","smile")),Be("请他们在同一张图上画路线","邀请彼此看一眼对方脚下的地方。",{trust:2,credit:-1},E(7,"两支笔到楼梯口就分开了。画过以后，他们倒一起笑了。","agree"))],["我找到了那一天的移交册。签收的那一格，有一滴蓝色的水。","老摊主帮我找到了看钟人。他记得的天气，居然和摊主大不相同。"]),kt("借走明天","今天中午，还要不要再等一次钟声？",[E(7,"旧录音找不回来了。昨天我差点把今天这一分钟也错过。","speak","sad"),Re("一阵风掀起卷轴的末端。钟楼鸽子同时转过身，所有人都在等第十二下。")],[Be("为今天单独建一页新档","在旧页注明缺失，新记录不覆盖过去。",{order:1,trust:1},E(7,"写上今天的日期。过去那一页就空着吧。空着，后来的人才知道该往哪里找。","skill")),Be("先合上卷轴，陪她听完","留到钟声过去，再分别写下各自听到的事。",{trust:2},E(7,"刚才第十二下之前，有人打了个喷嚏。你也听到了吗？我想我会先记住这个。","speak","smile"))],["两个人的站位都补上了。今天我想试试站在楼梯中间。","他们把图借给我，只借到今天中午。这一次，记得提醒我亲手还回去。"])],ends:[wn("未曾入库","借阅单重新归档，标注旧录音缺失。宛暗慧在旁边添了一页新记录，题为“另一日，正午”。"),wn("钟声以外","卷子里并排收着两份不同的回忆。宛暗慧说，明天要去广场上坐坐，暂时什么也不带。")]}];var Eu=["晨雾","正午","日暮","灯下"],wv=[["空轨换班日","rail",{order:2,credit:-1},"首班车停在雨里，四份便笺被风吹乱。请替站务员复原今天的交接顺序。"],["市集试营业","market",{credit:2,power:-1},"摊位只借到一盏公共终端。四个人约好错开时间，轮流帮忙。"],["奥庭阅览日","archive",{trust:2,credit:-1},"周末来翻旧卷的市民太多，索引台要有人从早守到晚。"],["街灯检修日","hall",{power:2,order:-1},"各巷约好轮流停灯。请排好联络人的顺序，免得街坊扑空。"]],Cf=[["核算夜班留下的用量","检查高峰余量","接收交班签章","清点最后一张回执"],["检查通道边界","解释暂缓的原因","接听复核申请","记录末次警报"],["试响街区喇叭","播送排队时长","带街坊复习节拍","给晚归者留一段乐声"],["趁晨光校准视距","把地图移出逆光","标出暮色里的暗角","循街灯复核盲区"],["给早班人分热饭","陪候场的人吃午饭","给替班人留一碗饭","敲响盆沿，等最后一位"],["检查今日配额","调度午间人手","结清临时设备费用","把明日值守排妥"],["复印双语告示","为外地人解释手续","校读白天的更正","打印两份当日记录"],["续接昨日的半页","查对同名旧件","收录无名的证词","替未完的句子留页"]],pT=["四个人，四个时刻。谢谢你在换班的那一格里也写了名字。","我交班的时候，下一位已经到了。原来我也可以把手松开一会儿。","四拍都踩准了。下一首，就叫《别让值夜的人再加班》。","早晨照不到的台阶，傍晚就看清了。四张小图，我都留下了。","正好四双筷子。嗯？还有你呀。那我再去拿一双。","没人连轴转，也没让街坊空等。这样的表，我愿意再排一次。","交班单上没有一句“如前所述”。这比我想的难多了。","今天这一页，恰好在最后一行写完。这样的日子可不多见。"],Mv=n=>n.length?n.flatMap((e,t)=>Mv(n.filter((i,s)=>s!==t)).map(i=>[e,...i])):[[]];function fT(n){let e=(n+1)*32719+10581;return t=>(e=Math.imul(e,1664525)+1013904223>>>0,Math.floor(e/4294967296*t))}function Rf(n,e){let t=[...n];for(let i=n.length-1;i>0;i--){let s=e(i+1);[t[i],t[s]]=[t[s],t[i]]}return t}function mT(n){let e=[];for(let t=0;t<4;t++){let i=n[t],s=Nt[i],r=t<2;e.push({label:`${s}只接${r?"前":"后"}两班之一。`,test:o=>o.indexOf(i)<2===r});for(let o=0;o<4;o++){if(o===t||(e.push({label:`${s}在${Eu[o]}另有约定。`,test:l=>l[o]!==i}),o<t))continue;let a=n[o];e.push({label:`${s}比${Nt[a]}先到。`,test:l=>l.indexOf(i)<l.indexOf(a)}),o-t===1?e.push({label:`${Nt[a]}接${s}的下一班。`,test:l=>l.indexOf(a)===l.indexOf(i)+1}):e.push({label:`${s}与${Nt[a]}不相邻。`,test:l=>Math.abs(l.indexOf(a)-l.indexOf(i))>1}),o-t===2&&e.push({label:`${s}和${Nt[a]}之间正好隔一班。`,test:l=>Math.abs(l.indexOf(a)-l.indexOf(i))===2})}}return e}var Tu=null;function kf(n){if(n===Tu?.day)return Tu;let e=fT(n),t=Rf([0,1,2,3,4,5,6,7],e).slice(0,4),i=Rf(t,e);i.every((h,f)=>h===t[f])&&i.push(i.shift());let s=Mv(t),r=s,o=[],a=Rf(mT(t),e);for(;r.length>1;){let h=a.filter(g=>r.some(m=>!g.test(m))),f=h.filter(g=>r.filter(g.test).length<=Math.ceil(r.length*.62)),p=f.length?f:h,x=p[e(p.length)];o.push(x),r=r.filter(x.test)}for(let h=o.length-1;h>=0;h--){let f=o.filter((p,x)=>x!==h);s.filter(p=>f.every(x=>x.test(p))).length===1&&o.splice(h,1)}let[l,c,d,u]=wv[n%wv.length];return Tu={day:n,title:l,scene:c,changes:d,text:u,candidates:i,clues:o,order:t,universe:s},Tu}function Sv(n){if(!ns(n,["day","team","errors","done"])||!xt(n.day,0,99998)||!xt(n.errors,0,9)||typeof n.done!="boolean"||!Array.isArray(n.team)||n.team.length>4||new Set(n.team).size!==n.team.length)return!1;let e=kf(n.day);return n.team.every(t=>e.candidates.includes(t))?!n.done||n.team.length===4&&e.clues.every(t=>t.test(n.team)):!1}function Tv(n,e,t){let i=n.s.story,s=i.rota,r=kf(s.day),o=s.team;if(s.done)return e!=="new-day"||s.day>=99998?void 0:(i.rota={day:s.day+1,team:[],errors:0,done:!1},n.refresh());if(e==="place"&&r.candidates.includes(t))o.includes(t)?o.splice(o.indexOf(t),1):o.push(t);else if(e==="reset-team")s.team=[];else if(e==="send-team"&&o.length===4){let a=r.clues.find(l=>!l.test(o));a?(s.errors=Math.min(9,s.errors+1),n.toast("这一条还对不上。"+a.label),n.sound("no")):(s.done=!0,n.change(r.changes),o.forEach((l,c)=>n.remember(l,`第 ${s.day+1} 日 · ${Eu[c]}，和你一起${Cf[l][c]}。`,1)),n.note(`第 ${s.day+1} 日　${r.title}`,o.map((l,c)=>`${Eu[c]}由${Nt[l]}${Cf[l][c]}`).join("，")+"。","角色日常"),n.sound("bell"))}else return;n.refresh()}function Ev(n,e){let t=n.s.story.rota,i=kf(t.day),s=t.team,r=s.at(-1)??i.candidates[0];ts(n,i.scene,r,t.done?"agree":"idle",t.done?"smile":null,1.06);let o=`<header class="st-activity-title"><div class="st-overline">街区值日　第 ${Ut(t.day+1)} 日</div>
    <h3>${i.title}</h3><p>${t.done?"交接完成。今天的四位值守者都记下了这次合作。":i.text}</p></header>`,a=`<div class="st-team">${Eu.map((c,d)=>{let u=s[d],h=u==null?`<span class="st-round-icon">${n.icon(d===s.length?"plus":"clock",17)}</span>`:n.portrait(u,"st-portrait"),f=`<small>${c}</small>${h}<b>${Nt[u]||"待排"}</b>`;return t.done?`<div class="st-shift">${f}<p>${Cf[u][d]}</p></div>`:Ve("place",f,u??-1,"st-shift"+hn(d===s.length),on(u===void 0))}).join("")}</div>`,l;if(t.done)l=`${a}<blockquote class="st-advice">${n.portrait(r,"st-portrait")}
      <div><b>${Nt[r]}</b><p>${pT[r]}</p></div></blockquote>
      <p class="st-note">${es(n,i.changes)}　当班四人各增 1 点好感</p>
      <div class="st-actions st-work-actions">${Ve("people","个人约定")}
      ${Ve("new-day","迎接明日"+n.icon("arrow"),"","btn primary",on(t.day>=99998))}</div>`;else{let c=t.errors>=2?`<p class="st-hint">${n.icon("info")} 先请${Nt[i.order[0]]}值晨班，最后由${Nt[i.order[3]]}收尾。</p>`:"",d=i.candidates.map(h=>Ve("place",`${n.portrait(h,"st-portrait")}<span>${Nt[h]}</span>`,h,"st-volunteer",on(s.includes(h)))).join("");l=`<ul class="st-memos">${i.clues.map(h=>{let f=i.universe.some(g=>s.every((m,_)=>g[_]===m)&&h.test(g)),p=t.errors>0&&s.length===4,x=p&&!f;return`<li class="${x?"is-cost":""}">${n.icon(x?"close":p?"check":"feather",15)} ${h.label}</li>`}).join("")}</ul>
      <p class="st-tip">按早晚点选下方四人。点排好的头像可撤回，后面的人自动前移。</p>
      ${a}<div class="st-volunteers">${d}</div>${c}
      <div class="st-line st-work-actions">${Ve("reset-team",n.icon("refresh",16)+" 重排","","btn ghost small")}
      ${Ve("send-team","确认交班"+n.icon("check"),"","btn primary",on(s.length!==4))}</div>`}return`<section class="st-root st-aside st-rota">
    <div class="st-left-label"><div class="st-overline">雾 港 一 日</div><h2>${Nt[r]}</h2><p>${n.esc(n.cast[r].title)}</p></div>
    <div class="st-folio">${e}${o}${l}</div></section>`}var kv=()=>({side:Array.from({length:8},()=>[]),visits:Array(8).fill(null),preview:null,focus:-1,mode:"people",rota:{day:0,team:[],errors:0,done:!1}}),Av=(n,e)=>({hero:n,ep:e,phase:"intro",line:0,option:-1}),If=(n,e)=>Ls[n].ends[+(e.filter(t=>t===1).length>=2)],Iv=n=>n.preview||n.visits[n.focus];function Au(n,e){let t=Ls[n.hero].parts[n.ep];return t.callback?[E(n.hero,t.callback[e[n.ep-1]]),...t.lines]:t.lines}function Rv(n,e,t,i){if(!ns(n,["hero","ep","phase","line","option"])||n.hero!==e||!xt(n.ep,0,2)||!xt(n.option,-1,1))return!1;let s=["intro","vote","result","report"].indexOf(n.phase);return s<0||s===0&&n.option!==-1||s>1&&n.option===-1||(i?n.ep>=t.length:n.ep+ +(s===3)!==t.length)||s===3&&!i&&n.option!==t[n.ep]?!1:xt(n.line,0,s===0?Au(n,t).length-1:0)}function Pv(n){if(!xt(n.focus,-1,7)||!["people","visit","rota"].includes(n.mode)||!Array.isArray(n.side)||!Array.isArray(n.visits)||n.side.length!==8||n.visits.length!==8||!Sv(n.rota))return!1;for(let e=0;e<8;e++){let t=n.side[e],i=n.visits[e];if(!Array.isArray(t)||t.length>3||!t.every(s=>xt(s,0,1))||(i===null?t.length>0:!Rv(i,e,t,!1)))return!1}return n.mode!=="visit"?n.preview===null:n.focus===-1?!1:n.preview!==null?Rv(n.preview,n.focus,n.side[n.focus],!0):!!n.visits[n.focus]}function Lv(n){let e=n.s.story.mode==="people";return`<nav class="st-daily-tabs" aria-label="日常分类">
    ${Ve("people",n.icon("heart")+" 个人约定","","st-daily-tab"+hn(e),ei(e))}
    ${Ve("rota",n.icon("clock")+" 街区排班","","st-daily-tab"+hn(!e),ei(!e))}
    </nav>`}function gT(n){let e=n.s.story,{esc:t,icon:i}=n,s=e.focus<0?n.s.hero:e.focus,r=Ls[s],o=e.side[s],a=o.length===3?If(s,o):null;ts(n,r.scene,s,"idle",a?"smile":null,1.1);let l=Ls.map((d,u)=>{let h=e.side[u].length===3;return Ve("pick-person",`${n.portrait(u,"st-portrait")}<span>${t(Nt[u])}</span>
      ${h?`<i>${i("check",12)}</i>`:""}`,u,"st-character"+hn(u===s),ei(u===s))}).join(""),c=r.parts.map((d,u)=>{let h=o.length>u,f=o.length<u,p=h?"重读":f?"未至":e.visits[s]?.ep===u?"继续":"赴约",x=h?"check":f?"lock":"arrow";return Ve("visit",`<span class="st-scene-no">${Ut(u+1)}</span>
      <span class="st-scene-title"><strong>${t(d.title)}</strong>
      ${h?`<small>${t(d.choices[o[u]].title)}</small>`:""}</span>
      <span class="st-scene-state"><span>${p}</span>${i(x,17)}</span>`,u,"st-scene-button"+hn(u===o.length),on(f))}).join("");return`<section class="st-root st-aside st-daily">
    <div class="st-left-label"><span class="st-overline">${t(n.cast[s].title)}</span>
      <h2>${t(Nt[s])}</h2><p>${t(r.place)}</p></div>
    <div class="st-folio">
      ${Lv(n)}
      <div class="st-people" aria-label="选择相约人物">${l}</div>
      <div class="st-line"><span class="st-overline">${t(Nt[s])}　/　${t(r.place)}</span>
        <span class="st-count">${o.length} / 3</span></div>
      <h3>${t(r.title)}</h3>
      <p class="st-brief">${t(r.brief)}</p>
      <div class="st-scene-list">${c}</div>
      ${a?`<div class="st-file"><small>${i("book")} 约定末页</small><h4>${t(a.title)}</h4><p>${t(a.text)}</p></div>`:"<small>三次会面共同决定末页。已记下的选择可以重读，原档不会改变。</small>"}
    </div>
  </section>`}function xT(n){let e=n.s.story,t=Iv(e),i=Ls[t.hero],s=e.side[t.hero],r=i.parts[t.ep],o=!!e.preview,a={title:r.title,place:i.place,time:`第${io[t.ep]}次约定`,scene:i.scene,hero:t.hero,side:!0},{esc:l,icon:c}=n;if(t.phase==="intro")return kl(n,a,t,o,Au(t,s));if(t.phase==="vote"){let p=`<div class="st-activity-title">
      <span class="st-overline">${l(Nt[t.hero])}　/　${l(i.title)}</span>
      <h3>${l(r.ask)}</h3>
    </div>${Af(n,r.choices,t.option,!0)}
    <div class="st-line st-work-actions">
      ${Ve("listen","再听一次","","btn ghost small")}
      ${Ve("side-decide","告诉她"+c("arrow"),"","btn primary",on(t.option<0))}
    </div>`;return ar(n,a,t,o,t.hero,p,"st-vote","doubt")}let d=r.choices[t.option];if(t.phase==="result")return kl(n,a,t,o,[d.reply],[...Au(t,s),E("你的回应",d.title)]);let u=t.ep===2?If(t.hero,[...s.slice(0,2),t.option]):null,h=o?`重读　/　原约定「${l(r.choices[s[t.ep]].title)}」`:`${l(Nt[t.hero])}记住了这次回应`,f=`<div class="st-record">
      <span class="st-overline">${c("feather")} ${h}</span>
      <h3>${l(d.title)}</h3><p>${l(d.reply.text)}</p>
      ${u?`<div class="st-file"><small>${c("book")} 约定末页　/　${l(i.title)}</small>
        <h4>${l(u.title)}</h4><p>${l(u.text)}</p></div>`:""}
      ${o?"<small>本次重读不影响人物和城市。</small>":`<div class="st-results"><div>${es(n,d.city)}</div><div>${es(n,Dv(t),!0)}</div></div>`}
    </div>
    <div class="st-actions st-work-actions">
      ${Ve("to-rota",c("clock")+" 街区排班","","btn ghost")}
      ${o||u?Ve("pause-side","查看其他约定"+c("arrow"),"","btn primary"):Ve("next-visit","下一次会面"+c("arrow"),"","btn primary")}
    </div>`;return ar(n,a,t,o,t.hero,f,"st-report","agree","smile")}function Dv(n){return{[n.hero]:n.ep===2?4:3,[Ls[n.hero].guest]:n.option===0?1:2}}function vT(n,e){let t=n.s.story,i=t.side[e.hero];if(t.preview||e!==t.visits[e.hero]||i.length!==e.ep||e.phase!=="result")return;let s=Ls[e.hero],r=s.parts[e.ep],o=r.choices[e.option];n.change(o.city);for(let[a,l]of Object.entries(Dv(e)))n.remember(Number(a),`${s.title} · ${o.title}。`,l);if(n.note(`${Nt[e.hero]}　·　${r.title}`,`${o.title}。${o.reply.text}`,"个人约定"),i.push(e.option),i.length===3){let a=If(e.hero,i);n.evidence({id:"letter-"+e.hero,title:a.title,text:a.text,source:`${Nt[e.hero]} · ${s.title}`})}}function Cv(n,e){let t=n.s.story;t.focus<0&&(t.focus=n.s.hero);let i=t.focus;xt(e,0,Math.min(t.side[i].length,2))&&(e<t.side[i].length?t.preview=Av(i,e):t.visits[i]?.ep!==e&&(t.visits[i]=Av(i,e)),t.mode="visit",n.refresh())}function Nv(n,e,t){let i=n.s.story;if(["people","rota","pause-side","to-rota"].includes(e))return i.preview=null,i.mode=e==="rota"||e==="to-rota"?"rota":"people",n.refresh();if(i.mode==="rota")return Tv(n,e,t);if(i.mode==="people")return e==="pick-person"&&xt(t,0,7)?(i.focus=t,n.refresh()):e==="visit"?Cv(n,t):void 0;let s=Iv(i);if(s.phase==="intro")if(e==="side-prev"&&s.line>0)s.line--;else if(e==="side-next"){let r=Au(s,i.side[s.hero]);s.line+1>=r.length?(s.phase="vote",s.line=0):s.line++}else return;else if(s.phase==="vote")if(e==="side-option"&&xt(t,0,1))s.option=t;else if(e==="side-decide"&&s.option>=0){s.phase="result";let r=Ls[s.hero].parts[s.ep].choices[s.option].reply;r.sound&&n.sound(r.sound)}else if(e==="listen")s.option=-1,s.phase="intro";else return;else if(s.phase==="result"&&e==="side-next")vT(n,s),s.phase="report",n.sound(i.preview?"card":"bell");else return s.phase==="report"&&e==="next-visit"&&!i.preview&&s.ep<2?Cv(n,s.ep+1):void 0;n.refresh()}function Uv(n){let e=n.s.story;return e.mode==="visit"?xT(n):e.mode==="rota"?Ev(n,Lv(n)):gT(n)}function Ov(n,e){let{esc:t,icon:i}=n,s=Jn[e],r=Qd(s,n.s.story.history),o=s.mail==null?null:Ys[s.scene][s.mail],a=!!o&&n.s.evidence.some(h=>h.id===On(s.scene,s.mail));ts(n,s.scene,s.actor,"speak",null,1.04);let l=Jn.map((h,f)=>Ve("citizen",`${i(h.icon,16)}<span>${t(h.name)}</span>`,f,"st-citizen"+hn(e===f),ei(e===f))).join(""),c=r.length?r.map(h=>`<li><small>${Is(h.at)}　${Vn[h.at].title} · 归档后</small>
    <p>「${t(h.text)}」</p></li>`).join(""):`<li><small>初次到访</small><p>「${t(s.first)}」</p></li>`,d=o?a?`已收到来信《${t(o[0])}》`:`在${tn[s.scene]}可找到这位市民的来信。`:"他的旧案收录于第一场和第六场的调查材料。",u=!o||a?Ps("files","查看档案"+i("arrow",16),"btn primary"):Ve("seek-mail","漫游寻信"+i("arrow",16),e,"btn primary");return`<section class="st-root st-aside st-chapters st-public">
    <div class="st-left-label">
      <span class="st-overline">${i(s.icon)} ${t(s.role)}</span>
      <h2>${t(s.name)}</h2><p>${tn[s.scene]}</p>
    </div>
    <article class="st-folio">
      <div class="st-line"><span class="st-overline">${i("people")} 圣光合唱团　/　市民席</span>
        ${Ve("close-public",i("back",16)+" 篇章","","btn ghost small")}</div>
      <nav class="st-citizens" aria-label="选择聆听对象">${l}</nav>
      <div class="st-person"><span class="st-round-icon">${i(s.icon,23)}</span>
        <div><h3>${t(s.name)}</h3><small>${t(s.role)}　/　${tn[s.scene]}</small></div></div>
      <p class="st-brief">${t(s.concern)}</p>
      <ol class="st-public-words">${c}</ol>
      <div class="st-line st-work-actions"><small>${d}</small>${u}</div>
    </article>
  </section>`}var Pf=()=>({version:1,...mv(),...kv()}),yT=Object.keys(Pf());function Fv(n){try{return ns(n,yT)&&n.version===1&&vv(n)&&Pv(n)}catch{return!1}}function Bv(n){if(n.route==="chapters"){let e=n.ui?.storyWitness;return Number.isInteger(e)&&Jn[e]?Ov(n,e):nv(n)}return n.route==="daily"?Uv(n):_v(n)}function Ru(n,e,t="",i){if(i?.isConnected===!1||typeof e!="string"||!e.startsWith("st-"))return;let s=e.slice(3);if(n.route==="story"&&s==="allocate"&&/^[012]:\d{1,2}$/.test(t))return Tf(n,s,t.split(":").map(Number));let r=/^\d{1,2}$/.test(String(t))?Number(t):-1;if(s==="auto"&&n.ui&&["daily","story"].includes(n.route))return n.ui.storyAuto=!n.ui.storyAuto,n.refresh();if(n.route==="chapters")return s==="seek-mail"&&n.ui?.storyWitness===r&&Jn[r]?.mail!=null?(n.s.activities.place=Jn[r].scene,delete n.ui.walk,n.go("walk")):n.ui&&(s==="close-public"||s==="citizen"&&Jn[r])?(n.ui.storyWitness=s==="citizen"?r:null,n.refresh()):bv(n,s,r);if(n.route==="daily")return Nv(n,s,r);if(n.route==="story")return Tf(n,s,r)}function Cu(n){let e=n.story.side.reduce((i,s)=>i+s.length,0),t=n.story.side.filter(i=>i.length===3).length;return[...yv(n),{title:`个人约定　${t}/8`,text:`已完成 ${e}/24 次会面。每人三次会面共同决定一封手记的末页。`,done:t===8,route:"daily"},{title:"街区排班",text:"在角色日常里读四人的便笺，替街区排妥一日四班。",done:n.story.rota.done||n.story.rota.day>0,route:"daily"}]}function bT(n){n.ui&&(n.ui.storyAuto=!1,n.ui.storyWitness=null)}function _T(n,e){let t=n.s.story,i=n.route==="daily"?t.preview||t.visits[t.focus]:t.review||t.run,s=[n.route,n.ui?.storyWitness,t.mode,i?.id,i?.ep,i?.phase,t.endOpen,t.rota.day,t.rota.done].join("-");e.dataset.storyMark!==s&&(e.scrollTop=0),e.dataset.storyMark=s;let r=e.querySelector("[data-balance]");if(r){let _=({target:v})=>{if(!v.matches(".st-meter"))return;let A=Number(v.dataset.available),M=Math.min(A,Number(v.value));v.value=String(M),v.style.setProperty("--amount",100*M/Number(v.max)+"%"),v.parentElement.querySelector(".st-number strong").textContent=String(M).padStart(2,"0"),r.textContent=String(A-M).padStart(2,"0")},y=({target:v})=>{if(!v.matches(".st-meter")||!v.isConnected)return;let A=v.dataset.row,M=document.activeElement===v;Ru(n,"st-allocate",A+":"+v.value,v),M&&e.querySelector(`.st-meter[data-row="${A}"]`)?.focus({preventScroll:!0})};return e.addEventListener("input",_),e.addEventListener("change",y),()=>{e.removeEventListener("input",_),e.removeEventListener("change",y)}}let o=e.querySelector(".st-transcript");if(!o)return;let a=e.querySelector(".st-auto"),l=e.querySelector(".st-sentence"),c=e.querySelector(".st-advance"),d=Math.min(12e3,Math.max(3250,(l?.textContent.length||0)*126+1750)),u,h=()=>document.hidden||e.inert||o.open||document.body.classList.contains("hide-ui"),f=()=>{clearTimeout(u),!(!a||!n.ui?.storyAuto||!a.isConnected||h())&&(u=setTimeout(()=>{!h()&&a.isConnected&&n.ui?.storyAuto?c?.click():f()},d))},p=()=>{a&&!h()&&c?.isConnected&&c.click()},x=()=>{let _=o.querySelector(".st-scroll");o.open&&_&&(_.scrollTop=_.scrollHeight),f()},g=_=>{if(_.isComposing||_.defaultPrevented||_.repeat||_.altKey||_.ctrlKey||_.metaKey||e.inert||!e.isConnected||document.body.classList.contains("hide-ui"))return;if(o.open){_.key==="Escape"&&(_.preventDefault(),o.open=!1,o.querySelector("summary")?.focus());return}let y=_.target;if(y?.closest?.("input,textarea,select,[contenteditable],summary"))return;let v=_.key==="ArrowLeft"||_.key==="ArrowRight";if(!v&&!["Enter"," "].includes(_.key)||y?.closest?.("button")&&!v||v&&y?.closest?.("#bar"))return;let A=_.key==="ArrowLeft"?'[data-act="st-prev"],[data-act="st-side-prev"]':".st-advance",M=e.querySelector(A);M&&!M.disabled&&(_.preventDefault(),M.click())},m=_=>{o.open&&!o.contains(_.target)&&(o.open=!1)};return l?.addEventListener("click",p),document.addEventListener("visibilitychange",f),o.addEventListener("toggle",x),document.addEventListener("keydown",g,!0),e.addEventListener("pointerdown",m),f(),()=>{clearTimeout(u),l?.removeEventListener("click",p),document.removeEventListener("visibilitychange",f),o.removeEventListener("toggle",x),document.removeEventListener("keydown",g,!0),e.removeEventListener("pointerdown",m)}}var da={story:ku,council:Mu,activities:ou},Gv=["classic","online","endless","custom","replay"],Wv=["story","chapters","daily"],Xv=["investigate","crisis","govern","walk"],wT=[...Wv,...Gv,...Xv],Du=n=>n==="theatre"?zp:Gv.includes(n)?Mu:Wv.includes(n)?ku:Xv.includes(n)?ou:["cast","select","bonds"].includes(n)?Bp:["home","hub"].includes(n)?Op:Fp,In=document.querySelector("#view"),ca=document.querySelector("#bar"),Li=document.querySelector("#overlay"),Lf=document.querySelector("#toast"),zt="home",Ot,Ol=null,Of,Nf,zv,Ds=[],Pu,qv=!1,Df=!1,ln=Kf(),ua=Zf(is),pa=Jf(()=>ln),Ff=wg(()=>ln,is,pa.sound);for(let n of["a","b"])document.documentElement.style.setProperty("--"+n,'url("'+rs("art/mini-"+n+".webp")+'")'),document.documentElement.style.setProperty("--art-"+n,'url("'+rs("art/guild-"+n+".webp")+'")');var an={};function is(n){Lf.textContent=String(n),Lf.hidden=!1,clearTimeout(zv),zv=setTimeout(()=>Lf.hidden=!0,3200)}function Fl(){Li.hidden=!0,Li.innerHTML="",In.inert=!1,ca.inert=!1,Of=null,Nf?.isConnected&&Nf.focus({preventScroll:!0})}function Bf(n,e,t,i="确认"){Nf=document.activeElement,Of=t,In.inert=!0,ca.inert=!0,Li.hidden=!1,Li.innerHTML=`<section role="alertdialog" aria-labelledby="dialog-title" aria-modal="true" class="dialog">${he("spark",27)}<h2 id="dialog-title">${at(n)}</h2><p>${at(e)}</p><div class="actions"><button class="btn ghost" data-ui="cancel">取消</button><button class="btn primary" data-ui="confirm">${at(i)}</button></div></section>`,Li.querySelector("button").focus()}function jv(n){let e=Wl(n,da,ln);Bf("读入这份记录？","当前自动进度将被这份记录取代。手动存档不受影响。",()=>{Yv(e),oo("hub"),is("记录已恢复。")},"读入")}function Yv(n){Du(zt).leave?.(ro,"home"),Ol?.(),Ol=null,ua.resync(),Ot=n,an={},Ds=[],zt="home"}try{let n=ua.get("auto");Ot=n?Wl(n,da,ln):Gl(da,ln)}catch(n){is(n.message),Ot=Gl(da,ln),ua.set("recovery",ua.get("auto")||"")}var ro={get ui(){return an},get route(){return zt},get s(){return Ot},get narrow(){return innerWidth<760},get short(){return innerHeight<560},cast:Bt,esc:at,icon:he,portrait:pn,toast:is,confirm:Bf,stage(n){Pu={unlocked:Ot.story.history.length>=5,...n}},visual:Ff,go:oo,refresh:ha,persist:fa,sound:pa.sound,storage:ua,restore:jv,back:Lu,note(...n){return ga(Ot).note(...n)},remember(...n){return ga(Ot).remember(...n)},evidence(...n){let e=ga(Ot).evidence(...n);return e&&(an.file=Ot.evidence.at(-1).id,an.query=""),e},change(...n){return ga(Ot).change(...n)},tasks:()=>Cu(Ot),extraTasks:n=>ru(n),read:n=>Wl(n,da,ln),selectHero(n){an.fresh?(Yv(Gl(da,ln,n)),Ot.entered=!0,Ul(ro)):(Ot.hero=n,Ot.entered=!0,fa(),is(Bt[n].name+"将与你同行。"),Lu())}};function fa(){ua.save(Ot)}function oo(n,e=!1){if(!Object.hasOwn(ii,n))return;if(Li.hidden||Fl(),n===zt){ha();return}let t=zt;Du(zt).leave?.(ro,n),n==="home"?Ds=[]:n==="hub"?Ds=["home"]:e||(Ds.at(-1)===n?Ds.pop():(Ds.length>24&&Ds.shift(),Ds.push(t))),zt=n,document.body.classList.remove("hide-ui"),n!=="select"&&(an.fresh=!1),["cast","select","bonds"].includes(n)&&!["cast","select","bonds","theatre"].includes(t)&&(an.person=Ot.hero,an.anim="idle",an.face="",an.yaw=-.14,an.zoom=1),wT.includes(n)&&(Ot.entered=!0,Ot.route=n==="online"?"hub":n),n==="hub"&&!Ot.route&&(Ot.route="hub"),n==="saves"&&(an.slots=null,an.slotBusy=!1),zf(!0)}function Lu(){if(!Li.hidden){Fl();return}if(document.body.classList.contains("hide-ui")){Uf();return}if(zt!=="home"){if(zt==="walk"&&(an.walk?.talk||an.walk?.read>=0)){jp(ro,an.walk?.talk?"goodbye":"fold","");return}oo(Ds.pop()||(["hub","settings","saves"].includes(zt)?"home":"hub"),!0)}}function Uf(){document.body.classList.toggle("hide-ui"),Ff.update(Pu)}var so=(n,e,t,i="")=>`<button title="${e}" aria-label="${e}" class="round ${i}" ${t}>${he(n,19)}</button>`;function MT(){if(ca.hidden=zt==="home",ca.hidden){ca.innerHTML="";return}let n=Ot.hero;ca.innerHTML=`<button data-ui="back" aria-label="返回" class="bar-back" title="返回">${he("back",19)}</button><span class="name">${ii[zt]}</span><span class="bar-tag">空中圣阁　·　议会纪事</span>
 <nav class="bar-tail" aria-label="快捷操作">
 ${["select","cast","hub"].includes(zt)?"":`<button class="bar-hero" data-go="select" title="更换同行">${pn(n)}${Bt[n].name}</button>`}
 ${so("home","回到标题",'data-go="home"')}
 ${zt!=="hub"?so("gate","议会大厅",'data-go="hub"'):so("book","书记手册",'data-go="guide"')}
 ${zt==="tasks"?so("save","存档",'data-go="saves"',"bar-more"):so("flag","任务与事件",'data-go="tasks"',"bar-more")}
 ${zt==="settings"?so(ln.music?"volume":"muted","配乐开关",'data-ui="music"'):so("settings","设置",'data-go="settings"')}
 </nav>`}function zf(n=!1){if(Df)return;Df=!0;let e=In.scrollTop,t=document.activeElement,i=In.contains(t)&&t?.matches(":focus-visible")?[t.dataset.act,t.dataset.ui,t.dataset.v]:null;try{Ol?.(),Ol=null;let s=Du(zt);document.body.classList.toggle("still",!ln.motion),document.body.classList.toggle("large-text",ln.large),document.body.dataset.page=zt,MT(),n&&In.classList.remove("in"),In.classList.toggle("full",zt==="home"),Pu={scene:"hall",dim:.25},In.innerHTML=s.render(ro),Ff.update(Pu),pa.scene(zt),n?(In.offsetWidth,In.classList.add("in"),In.scrollTop=0):In.scrollTop=e;let r=s.mount?.(ro,In);typeof r=="function"&&(Ol=r),!n&&i&&(i[0]||i[1])&&!document.querySelector("dialog[open]")&&[...In.querySelectorAll("button")].find(a=>a.dataset.act===i[0]&&a.dataset.ui===i[1]&&a.dataset.v===i[2])?.focus({preventScroll:!0}),qv&&fa()}catch(s){console.error(s),In.innerHTML='<div class="boot"><p>这一页暂时未能打开，进度已保留。</p><button class="btn" data-go="home">回到标题</button></div>'}finally{Df=!1}}function ha(){zf(!1)}async function Kv(){try{if(window.chrome?.webview?.postMessage){window.chrome.webview.postMessage("fullscreen");return}document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{is("当前窗口无法切换全屏。")}}function ST(){let n=()=>{an.fresh=!0,oo("select")};Ot.entered?Bf("重新开始旅程？","选择同行并启程后，将替换当前自动进度。手动存档会保留。",n,"选择同行"):n()}document.addEventListener("click",async n=>{if(document.body.classList.contains("hide-ui")){Uf();return}if(n.target===Li){Fl();return}let e=n.target.closest("button");if(!e||e.disabled||!Li.hidden&&!Li.contains(e))return;let{ui:t,go:i,act:s,v:r=""}=e.dataset;if(!(!t&&!i&&!s)){t!=="music"&&pa.sound("click");try{if(i){oo(i);return}if(s){await Du(zt).act?.(ro,s,r,e);return}switch(t){case"back":Lu();break;case"cancel":Fl();break;case"confirm":{let o=Of;Fl(),await o?.();break}case"hide":Uf();break;case"tab":an.tab=Number(r),ha();break;case"full":await Kv();break;case"new":ST();break;case"resume":oo(Ot.route||"hub");break;case"music":ln.music=!ln.music,pa.sync(),is(ln.music?"配乐已开启":"配乐已关闭"),ha();break;case"sound":ln.sfx=!ln.sfx,ha();break}}catch(o){console.error(o),is("操作未完成，请重试。")}}});document.addEventListener("input",n=>{n.target.id==="volume"&&(ln.volume=+n.target.value,document.querySelector("#vol-label").textContent=ln.volume+"%",pa.sync(),fa())});document.addEventListener("change",async n=>{if(n.target.id==="import")try{let e=n.target.files[0];if(!e)return;if(e.size>8*1024*1024)throw Error("文件过大。");jv(await e.text())}catch(e){is(e.message)}finally{n.target.value=""}});document.addEventListener("keydown",n=>{if(!(n.defaultPrevented||n.repeat||n.isComposing)){if(n.key==="Escape"){n.preventDefault(),Lu();return}if(Li.hidden){if(n.key==="F11"){n.preventDefault(),Kv();return}if(!n.target.closest("input,textarea,select,[contenteditable]")&&zt==="home"&&["ArrowDown","ArrowUp","Enter"].includes(n.key)){let e=[...In.querySelectorAll(".menu-opt")],t=e.indexOf(document.activeElement);if(n.key==="Enter"){n.target.closest("button")||(n.preventDefault(),e[0]?.click());return}n.preventDefault(),e[t===-1?0:(t+(n.key==="ArrowUp"?-1:1)+e.length)%e.length].focus()}}}});var $v=innerWidth,Vv=innerHeight,Hv;window.addEventListener("resize",()=>{clearTimeout(Hv),Hv=setTimeout(()=>{innerWidth===$v&&(Math.abs(Vv-innerHeight)<60||document.activeElement?.matches("input,textarea,select"))||($v=innerWidth,Vv=innerHeight,ha())},150)});window.addEventListener("pagehide",()=>fa());document.addEventListener("visibilitychange",()=>{document.hidden&&fa()});var Iu=new URL(location.href).searchParams.get("page");zf(!0);qv=!0;Iu&&Object.hasOwn(ii,Iu)&&Iu!=="home"&&oo(Iu);})();
