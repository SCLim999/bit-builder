/* Firewall 3D — a first-person raycaster in the spirit of the early-90s
 * shooters, set inside a network. Everything is drawn in code: the walls,
 * floors and every monster are canvas paths turned into pixel arrays once at
 * start-up, then the renderer works on a 320x200 pixel buffer that is scaled
 * up 2x with the status bar drawn underneath at full resolution.
 *
 * Sections: strings · helpers · sound · textures · sprites · level ·
 * rules (player, doors, monsters, shots) · renderer · status bar · UI.
 */
(() => {
"use strict";

/* ================================================================ strings */
const STR = {
  en: {
    tagline: "A first-person shooter inside the network. Find the malware, delete it, reboot the machine.",
    brand: "Malware Hunter", learn: "Learn", system: "System",
    consoleKicker: "Security console \u00b7 Firewall 3D", nextMission: "Next mission \u00b7 Sector {n}",
    styleLabel: "Art style", endlessLabel: "Endless mode",
    back: "← Bit Builder", other: "中文", levels: "Levels", intel: "Threat database",
    soundOn: "Sound: on", soundOff: "Sound: off", full: "Full screen", exitFull: "Exit full screen",
    help: "How to play", close: "Close",
    touchKeys: "Left stick: move \u00b7 drag the view: turn \u00b7 \u2736 fire \u00b7 E open / use \u00b7 \u21bb weapon \u00b7 \u25a6 map \u00b7 \u275a\u275a pause",
    rotate: "Turn your phone sideways for a bigger view", pausedTouch: "Tap Resume to carry on.",
    keys: "Click the view to aim with the mouse · WASD / arrows move · Shift run · click, Space or Ctrl fire · E open / use · 1\u20133 or Q switch weapon \u00b7 V art style \u00b7 M map · P / Esc pause",
    foot: "Part of Bit Builder — built for PPS2114. Keyboard and mouse, or touch.",
    disclaimerTitle: "Disclaimer.",
    disclaimer: "Firewall 3D is an educational game. It contains no real malware and no harmful code: every \u201cvirus\u201d in it is a drawing. " +
      "The malware names and notes describe real historical incidents, summarised for teaching from public sources such as Wikipedia\u2019s \u201cTimeline of computer viruses and worms\u201d, and may simplify events. " +
      "Product and company names mentioned (such as Microsoft Word, Apple II, Sony BMG, Siemens, LEGO and PlayStation 2) are trademarks of their owners; this project is not affiliated with or endorsed by them. " +
      "Provided as is, without warranty. Never download or run real malware.",
    menuTitle: "Firewall 3D",
    menuText: "Malware has breached the network. You are the security software. Scan it, filter it, quarantine it — and reach the reboot terminal.",
    start: "Start mission", resume: "Resume", restart: "Restart level", next: "Next sector", retry: "Try again",
    pickLevel: "Choose a level", playAgain: "Play again",
    paused: "Paused", pausedText: "Click Resume, or press P, to carry on.",
    dead: "System compromised", deadText: "The malware got the better of you this time. Your loadout is restored to the start of the level.",
    clear: "Sector clean", win: "Network secured",
    winText: "The rootkit is gone and the machine reboots clean. Every piece of malware you met is in the threat database.",
    kills: "Malware removed", items: "Items", time: "Time",
    level: "Sector {n}", locked: "Locked", best: "Best {t}",
    hudAmmo: "AMMO", hudHealth: "INTEGRITY", hudArmor: "FIREWALL", hudArms: "ARMS", hudKeys: "KEYS", hudKills: "KILLS",
    w_scanner: "Antivirus Scanner", w_filter: "Packet Filter", w_cannon: "Quarantine Cannon",
    p_h: "Installed a security patch (+15)", p_H: "Installed a security update (+50)", p_f: "Firewall up (+100)",
    p_a: "Picked up virus signatures", p_c: "Picked up energy cells",
    p_g: "Got the Packet Filter! (2)", p_p: "Got the Quarantine Cannon! (3)",
    p_k: "Picked up the red encryption key", p_b: "Picked up the blue encryption key", p_y: "Picked up the yellow encryption key",
    needKey: "This port needs the {c} encryption key", red: "red", blue: "blue", yellow: "yellow",
    exitLocked: "{n} is still active \u2014 remove it first",
    reveal: "That “free gift” was a Trojan!",
    ransom: "Ransomware encrypted some of your ammo!",
    promptMail: "Press E to read the email", promptExit: "Press E to reboot the machine", promptPatch: "Press E to patch the vulnerability",
    p_z: "Backup drive connected \u2014 ransomware and wipers can\u2019t hurt your files now",
    backupSaved: "Your backup made the ransom note harmless",
    vulnOpen: "Worms are getting in through a vulnerability \u2014 patch it with E",
    patched: "Vulnerability patched \u2014 no more worms from here", patchStat: "Patched",
    ransomTitle: "Ooops, your files have been encrypted!", ransomText: "Send $300 in Bitcoin to get them back.", ransomHint: "A backup drive makes this harmless",
    split: "ILOVEYOU split into more love letters!",
    survival: "Incident Response", survivalText: "Endless waves of malware. Clear a wave, choose an upgrade, and see how long the network holds.",
    survivalStart: "Start Incident Response", endless: "Endless mode", survivalBest: "Best: wave {w}, {s} points.",
    waveStart: "Wave {n}", waveClear: "Wave {n} cleared", chooseUpgrade: "Choose one upgrade before the next wave.",
    survivalOver: "Network overrun", survivalOverText: "You held out until wave {w} with {s} points. Best so far: wave {bw}, {bs} points.",
    hudWave: "WAVE", score: "Score", backToMenu: "Main menu",
    difficulty: "Difficulty", diffNow: "Difficulty: {d}",
    d_easy: "Easy|Monsters hit half as hard, have less health and move slower; supplies heal more.",
    d_normal: "Medium|The game as designed.",
    d_hard: "Hard|Monsters hit half again as hard, take more to remove, move and shoot faster; supplies heal less.",
    intelAll: "All", comicIn: "How it gets in", comicDo: "What it does", comicStop: "How to stop it",
    redFlags: "Red flags in this email", safeSigns: "Why this email is safe", threatLevel: "Threat level",
    up_firewall: "Firewall +75|Soaks up half of every hit.", up_patch: "Security update|+40 integrity.",
    up_sig: "Signature update|+25% damage with every weapon.", up_clock: "Overclock|Fire 15% faster.",
    up_ammo: "Ammo cache|+20 signatures and +80 cells.", up_backup: "Backup drive|Ransomware and wipers can\u2019t touch your files.",
    musicOn: "Music: on", musicOff: "Music: off",
    styleBtn: "Style: {s}", styleTitle: "Art style", styleSub: "The same game, drawn six ways. Press V during play to switch.",
    styleNow: "Art style: {s}",
    st_classic: "Neon|The default look: a neon security operations centre, still drawn in chunky 320\u00d7200 pixels.",
    st_original: "Original 1993|The first look: green circuit boards, grey racks, flat light and the classic status bar.",
    st_lego: "LEGO-style bricks|The whole view built from little plastic bricks, studs and all.",
    st_cgi: "CGI motion|Smooth filtering, motion blur when you turn, a soft glow and a cinematic vignette.",
    st_ps2: "PS2 era|Soft bilinear textures, coloured distance fog, 16-bit colour dithering and interlaced scanlines.",
    st_comic: "Comic book|Flat inked colours, black outlines, halftone print dots and POW! sound effects.",
    st_anaglyph: "3D glasses (red/cyan)|Real stereo 3D: put on red-cyan glasses and the corridors open up in depth.",
    comicHit: ["ZAP!", "POW!", "BOOM!", "KRAK!", "WHAM!", "ZOT!"], comicHurt: ["OUCH!", "ARGH!", "OOF!"],
    gmFooter: "Game master", gmTitle: "Game master login",
    gmText: "Enter the game master password. In GM mode you are invincible, and stars, best times and endless-mode records are not saved.",
    gmPass: "Password", gmLogin: "Log in", gmCancel: "Cancel", gmWrong: "Wrong password.",
    gmInsecure: "The password check needs the page opened over https or from localhost.",
    gmOnTitle: "Game master mode is on", gmOnText: "You are invincible. Stars, best times and endless-mode records are not saved until you log out.",
    gmLogout: "Log out", gmBadge: "GM \u00b7 INVINCIBLE", gmOnMsg: "Game master mode on \u2014 you are invincible",
    gmOffMsg: "Game master mode off", gmNoRecord: "Game master mode: this run is not recorded.",
    identified: "Signature identified: {n}", scanning: "unknown sample \u00b7 scanning",
    mailTitle: "Incoming email \u2014 is it safe?", mailText: "Read it carefully. Report it if it is phishing; open it if it is genuine.",
    mailFrom: "From", mailSubject: "Subject", mailAttach: "Attachment",
    reportBtn: "Report as phishing", openBtn: "It\u2019s safe \u2014 open it", carryOn: "Carry on",
    mailRight: "Correct!", mailWrong: "Not quite",
    wasPhish: "This email was phishing. The red flags:", wasSafe: "This email was genuine. How you can tell:",
    rewardRight: "Good call \u2014 firewall +25", phishOpened: "You opened a phishing email \u2014 a Trojan got in!", safeReported: "That email was genuine \u2014 no harm done, but keep an eye out",
    quizTitle: "Security check \u2014 question {n} of {t}", quizAsk: "Which kind of malware is this?",
    quizNext: "Next", quizDone: "See results", quizRight: "Right!", quizWrong: "It was: {a}",
    phishStat: "Phishing spotted", quizStat: "Quiz",
    star1: "Sector cleared", star2: "Removed at least 75% of the malware", star3: "Security aware: every email judged right and 2 of 3 quiz answers",
    helpMore:
      "<p><strong>Scan before you shoot.</strong> Keep an unknown monster in your crosshair for a moment to identify it. Once its signature is known, the Antivirus Scanner does 50% more damage to that kind \u2014 just like real signature-based antivirus.</p>" +
      "<p><strong>Mail terminals</strong> (blue screens with an envelope) show an email. Decide whether it is phishing. Get it right and your firewall grows; open a phishing email and a Trojan gets in.</p>" +
      "<p>After each sector there is a three-question <strong>security check</strong>, and you earn up to three <strong>stars</strong>: clear the sector, remove 75% of the malware, and judge every email right with at least 2 of 3 quiz answers.</p>",
    reported: "A keylogger reported your position!", wiped: "A wiper erased your firewall!",
    popups: ["YOU WON!!! Claim your prize", "FREE RAM \u2014 click here", "Your PC is SLOW! Fix it now", "Congratulations, visitor #1,000,000", "HOT DEALS \u2014 90% OFF"],
    popupClose: "closes in {s}s",
    wormCopy: "A worm copied itself",
    summon: "The rootkit spawned hidden processes",
    bossDown: "{n} removed \u2014 the reboot terminal is unlocked",
    noAmmo: "Out of ammo",
    newThreat: "Signature identified",
    intelSub: "Every kind of malware you have met. The ones you have not met yet stay hidden.",
    unknown: "Not encountered yet",
    cardWeapon: "Defence",
    timeline: "Timeline", timelineTitle: "Malware timeline",
    timelineSub: "Every monster in the game is named after real malware. Removing one in the game ticks it off here.",
    source: "Source: Wikipedia, “Timeline of computer viruses and worms”",
    removedMark: "removed", removedMsg: "Removed {n} ({y})", examples: "Real examples: {list}",
    removedCount: "{n} of {t} removed",
    helpHtml:
      "<p>You are the security software on an infected network. Each sector is a maze of server rooms. " +
      "Remove the malware, pick up <strong>encryption keys</strong> to open locked ports, and press <strong>E</strong> at the " +
      "<strong>reboot terminal</strong> (the green screen in the wall) to finish.</p>" +
      "<table>" +
      "<tr><td>Mouse</td><td>click the view once, then move the mouse to turn (Esc lets the mouse go)</td></tr>" +
      "<tr><td>W A S D / arrows</td><td>move and strafe / turn</td></tr>" +
      "<tr><td>Shift</td><td>run</td></tr>" +
      "<tr><td>Click, Space, Ctrl</td><td>fire (hold for automatic)</td></tr>" +
      "<tr><td>E / Enter</td><td>open doors, use the terminal</td></tr>" +
      "<tr><td>1 2 3, Q, wheel</td><td>switch weapon</td></tr>" +
      "<tr><td>M / Tab</td><td>network map</td></tr>" +
      "<tr><td>P / Esc</td><td>pause</td></tr>" +
      "<tr><td>E on a red CVE crack</td><td>patch the vulnerability so worms stop coming through it</td></tr>" +
      "</table>" +
      "<p>Your weapons are real defences: the <strong>Antivirus Scanner</strong> matches known signatures, the " +
      "<strong>Packet Filter</strong> is a firewall that drops a whole burst of packets, and the <strong>Quarantine Cannon</strong> " +
      "isolates whatever it hits. <strong>Integrity</strong> is your health; the <strong>Firewall</strong> soaks up half of " +
      "every hit while it lasts.</p>" +
      "<p>Each new kind of malware shows a short card saying what it really is. They all end up in the <strong>threat database</strong>.</p>"
  },
  zh: {
    tagline: "在网络内部的第一人称射击游戏。找到恶意软件，清除它，重启机器。",
    brand: "恶意软件猎人", learn: "学习", system: "系统",
    consoleKicker: "安全控制台 · 防火墙 3D", nextMission: "下一个任务 · 第 {n} 区",
    styleLabel: "画风", endlessLabel: "无尽模式",
    back: "← 组装大师", other: "EN", levels: "关卡", intel: "威胁数据库",
    soundOn: "声音：开", soundOff: "声音：关", full: "全屏", exitFull: "退出全屏",
    help: "玩法说明", close: "关闭",
    touchKeys: "左侧摇杆：移动 · 拖动画面：转向 · ✶ 射击 · E 开门 / 使用 · ↻ 切换武器 · ▦ 地图 · ❚❚ 暂停",
    rotate: "把手机横过来，画面更大", pausedTouch: "点击“继续”接着玩。",
    keys: "点击画面后用鼠标瞄准 · WASD / 方向键移动 · Shift 奔跑 · 点击、空格或 Ctrl 射击 · E 开门 / 使用 · 1–3 或 Q 切换武器 · V 切换画风 · M 地图 · P / Esc 暂停",
    disclaimerTitle: "免责声明：",
    disclaimer: "《防火墙 3D》是一款教育游戏。它不包含任何真实的恶意软件或有害代码：游戏里的每一个“病毒”都只是一幅画。" +
      "游戏中的恶意软件名称和说明描述的是真实的历史事件，根据维基百科《Timeline of computer viruses and worms》等公开资料整理用于教学，可能对事件有所简化。" +
      "文中提到的产品和公司名称（如 Microsoft Word、Apple II、Sony BMG、西门子、LEGO 和 PlayStation 2）是其各自所有者的商标；本项目与它们没有任何关联，也未获得它们的认可。" +
      "本软件按“现状”提供，不作任何保证。切勿下载或运行真实的恶意软件。",
    foot: "属于 Bit Builder —— 为 PPS2114 制作。支持键盘鼠标或触屏。",
    menuTitle: "防火墙 3D",
    menuText: "恶意软件已经入侵网络。你就是安全软件：扫描、过滤、隔离它们，然后抵达重启终端。",
    start: "开始任务", resume: "继续", restart: "重来本关", next: "下一区域", retry: "再试一次",
    pickLevel: "选择关卡", playAgain: "再玩一次",
    paused: "已暂停", pausedText: "点击“继续”或按 P 继续游戏。",
    dead: "系统已被攻陷", deadText: "这次恶意软件占了上风。你的装备已恢复到本关开始时的状态。",
    clear: "区域已清理", win: "网络已安全",
    winText: "Rootkit 已被清除，机器干净地重启了。你遇到过的每一种恶意软件都记录在威胁数据库里。",
    kills: "清除恶意软件", items: "物品", time: "用时",
    level: "第 {n} 区", locked: "未解锁", best: "最佳 {t}",
    hudAmmo: "弹药", hudHealth: "完整性", hudArmor: "防火墙", hudArms: "武器", hudKeys: "密钥", hudKills: "击杀",
    w_scanner: "杀毒扫描器", w_filter: "数据包过滤器", w_cannon: "隔离炮",
    p_h: "安装了安全补丁（+15）", p_H: "安装了安全更新（+50）", p_f: "防火墙已启用（+100）",
    p_a: "拾取了病毒特征码", p_c: "拾取了能量电池",
    p_g: "获得数据包过滤器！（2）", p_p: "获得隔离炮！（3）",
    p_k: "拾取了红色加密密钥", p_b: "拾取了蓝色加密密钥", p_y: "拾取了黄色加密密钥",
    needKey: "这个端口需要{c}加密密钥", red: "红色", blue: "蓝色", yellow: "黄色",
    exitLocked: "{n} 仍在活动 —— 先清除它",
    reveal: "那个“免费礼物”是木马！",
    ransom: "勒索软件加密了你的部分弹药！",
    promptMail: "按 E 阅读邮件", promptExit: "按 E 重启机器", promptPatch: "按 E 修补漏洞",
    p_z: "已连接备份硬盘 —— 勒索软件和擦除器伤不到你的文件了",
    backupSaved: "你的备份让勒索信失去了作用",
    vulnOpen: "一个未修补的漏洞正在放蠕虫进来 —— 对着它按 E 修补",
    patched: "漏洞已修补 —— 这里不会再有蠕虫进来", patchStat: "已修补",
    ransomTitle: "哎呀，你的文件已被加密！", ransomText: "支付价值 300 美元的比特币才能取回。", ransomHint: "有备份硬盘就不怕它",
    split: "ILOVEYOU 分裂出了更多情书！",
    survival: "应急响应", survivalText: "一波又一波的恶意软件。清完一波，选一项升级，看看网络能坚持多久。",
    survivalStart: "开始应急响应", endless: "无尽模式", survivalBest: "最佳纪录：第 {w} 波，{s} 分。",
    waveStart: "第 {n} 波", waveClear: "第 {n} 波已清除", chooseUpgrade: "下一波来临前，选择一项升级。",
    survivalOver: "网络已被攻陷", survivalOverText: "你坚持到了第 {w} 波，得分 {s}。最佳纪录：第 {bw} 波，{bs} 分。",
    hudWave: "波次", score: "得分", backToMenu: "主菜单",
    difficulty: "难度", diffNow: "难度：{d}",
    d_easy: "容易|怪物伤害减半、血量更少、移动更慢；补给回复更多。",
    d_normal: "中等|按原设计的难度进行游戏。",
    d_hard: "难|怪物伤害增加一半、更难清除、移动和射击更快；补给回复更少。",
    intelAll: "全部", comicIn: "怎么进来", comicDo: "它做什么", comicStop: "怎么阻止",
    redFlags: "这封邮件里的危险信号", safeSigns: "这封邮件为什么安全", threatLevel: "威胁等级",
    up_firewall: "防火墙 +75|抵挡每次伤害的一半。", up_patch: "安全更新|完整性 +40。",
    up_sig: "特征码更新|所有武器伤害 +25%。", up_clock: "超频|射速提高 15%。",
    up_ammo: "弹药补给|特征码 +20，能量电池 +80。", up_backup: "备份硬盘|勒索软件和擦除器碰不到你的文件。",
    musicOn: "音乐：开", musicOff: "音乐：关",
    styleBtn: "画风：{s}", styleTitle: "画风", styleSub: "同一个游戏，六种画法。游戏中按 V 键切换。",
    styleNow: "画风：{s}",
    st_classic: "霓虹|默认画风：霓虹安全运营中心，依然是粗颗粒的 320×200 像素。",
    st_original: "1993 原版|最初的样子：绿色电路板、灰色机柜、平淡的光照和经典状态栏。",
    st_lego: "乐高积木风|整个画面由一颗颗带凸点的塑料积木拼成。",
    st_cgi: "CGI 动态|平滑画面、转身时的动态模糊、柔光和电影感暗角。",
    st_ps2: "PS2 风格|柔和的双线性贴图、彩色远景雾、16 位色抖动和隔行扫描线。",
    st_comic: "漫画风|平涂色块、黑色描边、网点印刷效果，还有“砰！”的拟声字。",
    st_anaglyph: "3D 眼镜（红蓝）|真正的立体 3D：戴上红蓝眼镜，走廊就有了纵深。",
    comicHit: ["砰！", "轰！", "啪！", "咔嚓！", "嗖！", "嘭！"], comicHurt: ["哎哟！", "啊！", "嗷！"],
    gmFooter: "游戏管理员", gmTitle: "游戏管理员（GM）登录",
    gmText: "请输入 GM 密码。GM 模式下你无敌，不会受伤；星级、最佳时间和无尽模式纪录都不会保存。",
    gmPass: "密码", gmLogin: "登录", gmCancel: "取消", gmWrong: "密码错误。",
    gmInsecure: "密码校验需要通过 https 或 localhost 打开页面。",
    gmOnTitle: "GM 模式已开启", gmOnText: "你现在无敌。在退出登录之前，星级、最佳时间和无尽模式纪录都不会保存。",
    gmLogout: "退出登录", gmBadge: "GM · 无敌", gmOnMsg: "GM 模式已开启 —— 你现在无敌",
    gmOffMsg: "GM 模式已关闭", gmNoRecord: "GM 模式：本局成绩不记录。",
    identified: "已识别特征码：{n}", scanning: "未知样本 · 扫描中",
    mailTitle: "新邮件 —— 它安全吗？", mailText: "仔细阅读。如果是钓鱼邮件就举报；如果是正常邮件就打开。",
    mailFrom: "发件人", mailSubject: "主题", mailAttach: "附件",
    reportBtn: "举报为钓鱼邮件", openBtn: "它是安全的 —— 打开", carryOn: "继续",
    mailRight: "正确！", mailWrong: "判断错了",
    wasPhish: "这是一封钓鱼邮件。危险信号：", wasSafe: "这是一封正常邮件。判断依据：",
    rewardRight: "判断正确 —— 防火墙 +25", phishOpened: "你打开了钓鱼邮件 —— 一只木马溜了进来！", safeReported: "那封邮件是正常的 —— 没有损失，但要继续保持警惕",
    quizTitle: "安全检测 —— 第 {n} 题，共 {t} 题", quizAsk: "这是哪一种恶意软件？",
    quizNext: "下一题", quizDone: "查看结果", quizRight: "答对了！", quizWrong: "正确答案：{a}",
    phishStat: "识破钓鱼", quizStat: "测验",
    star1: "清理完本区域", star2: "清除至少 75% 的恶意软件", star3: "安全意识：每封邮件都判断正确，且测验至少答对 2 题",
    helpMore:
      "<p><strong>先扫描，再开火。</strong>把未知的怪物放在准星里停留片刻即可识别它。一旦掌握了它的特征码，杀毒扫描器对这类怪物的伤害提高 50% —— 就像真实的基于特征码的杀毒软件。</p>" +
      "<p><strong>邮件终端</strong>（带信封图标的蓝色屏幕）会显示一封邮件。判断它是不是钓鱼邮件。判断正确，防火墙增强；打开钓鱼邮件，木马就会溜进来。</p>" +
      "<p>每个区域结束后有三道<strong>安全检测</strong>题，最多可获得三颗<strong>星</strong>：清理完区域、清除 75% 的恶意软件、每封邮件都判断正确且测验至少答对 2 题。</p>",
    reported: "键盘记录器报告了你的位置！", wiped: "擦除器清空了你的防火墙！",
    popups: ["恭喜中奖！！！立即领取", "免费内存 —— 点击这里", "你的电脑太慢了！马上修复", "恭喜你成为第 1,000,000 位访客", "限时特价 —— 一折起"],
    popupClose: "{s} 秒后关闭",
    wormCopy: "一只蠕虫复制了自己",
    summon: "Rootkit 生成了隐藏进程",
    bossDown: "{n} 已清除 —— 重启终端已解锁",
    noAmmo: "弹药耗尽",
    newThreat: "已识别特征码",
    intelSub: "你遇到过的每一种恶意软件。还没遇到的会保持隐藏。",
    unknown: "尚未遇到",
    cardWeapon: "防御",
    timeline: "时间线", timelineTitle: "恶意软件时间线",
    timelineSub: "游戏里的每个怪物都以真实的恶意软件命名。在游戏中清除一个，这里就会打钩。",
    source: "来源：维基百科《Timeline of computer viruses and worms》",
    removedMark: "已清除", removedMsg: "已清除 {n}（{y}）", examples: "真实案例：{list}",
    removedCount: "已清除 {n} / {t}",
    helpHtml:
      "<p>你是一个被感染网络中的安全软件。每个区域都是由机房组成的迷宫。" +
      "清除恶意软件，拾取<strong>加密密钥</strong>打开上锁的端口，然后在" +
      "<strong>重启终端</strong>（墙上的绿色屏幕）前按 <strong>E</strong> 过关。</p>" +
      "<table>" +
      "<tr><td>鼠标</td><td>先点击一次画面，然后移动鼠标转向（按 Esc 释放鼠标）</td></tr>" +
      "<tr><td>W A S D / 方向键</td><td>移动、平移 / 转向</td></tr>" +
      "<tr><td>Shift</td><td>奔跑</td></tr>" +
      "<tr><td>点击、空格、Ctrl</td><td>射击（按住连发）</td></tr>" +
      "<tr><td>E / Enter</td><td>开门、使用终端</td></tr>" +
      "<tr><td>1 2 3、Q、滚轮</td><td>切换武器</td></tr>" +
      "<tr><td>M / Tab</td><td>网络地图</td></tr>" +
      "<tr><td>P / Esc</td><td>暂停</td></tr>" +
      "<tr><td>对着红色 CVE 裂缝按 E</td><td>修补漏洞，蠕虫就不会再从那里钻进来</td></tr>" +
      "</table>" +
      "<p>你的武器就是真实的防御手段：<strong>杀毒扫描器</strong>匹配已知的特征码，" +
      "<strong>数据包过滤器</strong>是一道防火墙，一次拦下一整波数据包，<strong>隔离炮</strong>把击中的东西隔离起来。" +
      "<strong>完整性</strong>就是你的生命值；<strong>防火墙</strong>在耗尽之前会抵挡每次伤害的一半。</p>" +
      "<p>每遇到一种新的恶意软件，都会弹出一张小卡片说明它到底是什么。它们都会收录到<strong>威胁数据库</strong>里。</p>"
  }
};

/* What each kind of malware really is. The second sentence says how that
 * shows up in the game, so the behaviour teaches the definition. */
const THREATS = {
  virus: {
    en: ["Virus", "Malicious code that attaches itself to a normal program or file and runs when its host runs, infecting other files as it goes. It needs a host and someone to run it."],
    zh: ["病毒", "附着在正常程序或文件上的恶意代码，宿主运行时它也运行，并感染其他文件。它需要宿主，也需要有人去运行它。"]
  },
  worm: {
    en: ["Worm", "Self-replicating malware that spreads across a network on its own by exploiting security holes — no host file, no click needed. Remove worms fast: left alone, they copy themselves."],
    zh: ["蠕虫", "能自我复制的恶意软件，利用安全漏洞在网络中自行传播——不需要宿主文件，也不需要用户点击。要尽快清除：放着不管，它们会复制自己。"]
  },
  trojan: {
    en: ["Trojan horse", "Malware disguised as something you want — a free game, a cracked app, an invoice. It does not copy itself; it waits for you to open it. Be suspicious of free gifts."],
    zh: ["木马", "伪装成你想要的东西的恶意软件——免费游戏、破解软件、发票。它不会自我复制，而是等你自己打开。对“免费礼物”要保持怀疑。"]
  },
  spyware: {
    en: ["Spyware", "Quietly records what you do — keystrokes, passwords, browsing — and sends it to someone else. Keyloggers are one kind. It is built to be hard to notice."],
    zh: ["间谍软件", "悄悄记录你的一举一动——按键、密码、浏览记录——并发送给别人。键盘记录器就是其中一种。它就是为了不被发现而设计的。"]
  },
  ransomware: {
    en: ["Ransomware", "Encrypts your files and demands payment for the key. Paying is no guarantee; an offline backup is the real defence. Its shots here encrypt your ammo."],
    zh: ["勒索软件", "加密你的文件并索要赎金换取密钥。付钱也不一定能恢复，离线备份才是真正的防御。在这里，它的攻击会加密你的弹药。"]
  },
  adware: {
    en: ["Adware", "Software that floods you with unwanted adverts, often bundled with free programs. Its maker earns money from every view or click; it slows the computer and may track your browsing. Its hits here cover your screen with pop-ups."],
    zh: ["广告软件", "向你狂推不想要的广告的软件，常常捆绑在免费程序里。每一次展示或点击都在为它的作者赚钱；它会拖慢电脑，还可能跟踪你的浏览记录。在这里，它的攻击会让弹窗盖住你的屏幕。"]
  },
  keylogger: {
    en: ["Keylogger", "A kind of spyware that records every key you press, capturing passwords, card numbers and messages. Some are small hardware plugs between the keyboard and the computer. While this one can see you, it reports your position to other malware."],
    zh: ["键盘记录器", "一种记录你每一次按键的间谍软件，可以窃取密码、卡号和聊天内容。有些是插在键盘和电脑之间的小硬件。在这里，只要它能看到你，就会把你的位置报告给其他恶意软件。"]
  },
  bot: {
    en: ["Bot / botnet", "A bot is an infected device that quietly takes orders from an attacker. Thousands of them form a botnet, used to send spam, steal data or flood websites in denial-of-service attacks. Bots here come in swarms and act together."],
    zh: ["僵尸程序 / 僵尸网络", "僵尸程序是被感染后悄悄听命于攻击者的设备。成千上万台组成僵尸网络，用来发送垃圾邮件、窃取数据或以拒绝服务攻击淹没网站。在这里，它们成群出现、一起行动。"]
  },
  fileless: {
    en: ["Fileless malware", "Runs in memory using tools already on the computer, such as PowerShell, instead of installing a program file, so antivirus that scans files struggles to see it. Here it is almost invisible until it is close, and leaves nothing behind."],
    zh: ["无文件恶意软件", "借助电脑上已有的工具（如 PowerShell）在内存中运行，而不是安装程序文件，所以只扫描文件的杀毒软件很难发现它。在这里，它靠近之前几乎看不见，被清除后也不留痕迹。"]
  },
  wiper: {
    en: ["Wiper", "Malware built to destroy data rather than steal it or hold it to ransom: it erases files or the records a disk needs to start. Backups kept offline are the only way back. Its hits here wipe out your firewall."],
    zh: ["擦除器", "专门用来销毁数据的恶意软件，而不是窃取或勒索：它会删除文件，或破坏磁盘启动所需的记录。只有离线备份才能挽回。在这里，它的攻击会清空你的防火墙。"]
  },
  mobile: {
    en: ["Mobile malware", "Malware for phones and tablets: fake apps, malicious links in texts, and apps that steal data, run up premium-rate charges or spy through the camera and microphone. Install apps only from official stores. It is small and fast here."],
    zh: ["移动恶意软件", "针对手机和平板的恶意软件：假冒应用、短信里的恶意链接，以及窃取数据、偷偷扣费或通过摄像头和麦克风监视你的应用。只从官方应用商店安装应用。在这里，它又小又快。"]
  },
  rootkit: {
    en: ["Rootkit", "Buries itself deep in the operating system — even the kernel — to keep administrator access and hide other malware from security tools. Often the only sure fix is a clean reinstall."],
    zh: ["Rootkit", "深深藏进操作系统——甚至内核——以保持管理员权限，并把其他恶意软件从安全工具眼前藏起来。往往只有重装系统才能彻底清除。"]
  }
};

/* Short clues for the end-of-sector quiz: one per kind, worded differently
   from the threat cards so the question tests understanding, not recall. */
const QUIZ = {
  virus:      { en: "Needs a host file and someone to run it before it can spread.", zh: "需要寄生在文件里，并且要有人运行它才能传播。" },
  worm:       { en: "Spreads across a network all by itself \u2014 no host file, no click.", zh: "完全靠自己在网络中传播——不需要宿主文件，也不需要点击。" },
  trojan:     { en: "Pretends to be something useful so that you run it yourself.", zh: "伪装成有用的东西，让你自己去运行它。" },
  spyware:    { en: "Secretly watches what you do and sends it to someone else.", zh: "偷偷监视你的一举一动，并把信息发给别人。" },
  ransomware: { en: "Locks your files with encryption and demands payment.", zh: "用加密锁住你的文件，并索要赎金。" },
  rootkit:    { en: "Hides deep in the operating system to keep administrator access.", zh: "深藏在操作系统里，以保持管理员权限。" },
  adware:     { en: "Makes money by pushing unwanted adverts at you.", zh: "通过向你推送不想要的广告来赚钱。" },
  keylogger:  { en: "Records every key you press, including passwords.", zh: "记录你按下的每一个键，包括密码。" },
  bot:        { en: "Turns your device into one of thousands taking orders from an attacker.", zh: "把你的设备变成成千上万台听命于攻击者的机器之一。" },
  fileless:   { en: "Runs only in memory using tools already on the computer, leaving no program file.", zh: "只在内存中运行，借用电脑上已有的工具，不留下程序文件。" },
  wiper:      { en: "Destroys data on purpose \u2014 there is no ransom and no way to pay.", zh: "故意销毁数据——没有赎金，也无从付款。" },
  mobile:     { en: "Targets phones and tablets, often hidden in fake apps.", zh: "以手机和平板为目标，常藏在假冒应用里。" }
};

/* Game master: a teacher's account that is invincible. Only the SHA-256 of the
   password lives here. To change the password, run
     node -e 'console.log(require("crypto").createHash("sha256").update("NEW PASSWORD").digest("hex"))'
   and paste the result below. Everything runs in the viewer's browser, so this
   keeps students out of GM mode, not a determined programmer. */
const GM_HASH = "93d9adf3e87842626156d1149b604ebc2c795dcb57805e4c0082d40877f98232";
const GM_KEY = "firewall3d.gm";

const LANG_KEY = "bitbuilder.lang", THEME_KEY = "bitbuilder.theme";
const PROGRESS_KEY = "firewall3d.progress", INTEL_KEY = "firewall3d.intel", SOUND_KEY = "firewall3d.sound";
const REMOVED_KEY = "firewall3d.removed";

let lang = (() => {
  try { const s = localStorage.getItem(LANG_KEY); if (s) return s; } catch (e) { /* storage disabled */ }
  return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
})();
if (!STR[lang]) lang = "en";
function T(key, vars) {
  let s = STR[lang][key] ?? STR.en[key] ?? key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}
function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
}

/* ================================================================ helpers */
const $ = id => document.getElementById(id);
const W = 320, H = 200, TEX = 64;          // 3D view and texture size
const SW = 640, SH = 480, VIEW_H = 400;    // screen, and the part the view fills
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function makeCanvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function rng(seed) {                        // small deterministic generator, so textures look the same every load
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shade(c, f) {                      // darken a packed ABGR pixel
  const r = (c & 255) * f, g = ((c >> 8) & 255) * f, b = ((c >> 16) & 255) * f;
  return 0xff000000 | (b << 16) | (g << 8) | r;
}
let fogRGB = null;                           // set by the PS2 style: distance fades into a haze, not black
function fogShade(c, f) {
  if (!fogRGB) return shade(c, f);
  const k = 1 - f;
  const r = (c & 255) * f + fogRGB[0] * k, g = ((c >> 8) & 255) * f + fogRGB[1] * k, b = ((c >> 16) & 255) * f + fogRGB[2] * k;
  return 0xff000000 | (b << 16) | (g << 8) | r;
}

/* ================================================================== sound */
const Sound = {
  on: load(SOUND_KEY, true) !== false,
  ctx: null,
  ensure() {
    if (!this.on) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  tone(f0, f1, dur, type = "square", vol = 0.12, delay = 0) {
    const ac = this.ensure(); if (!ac) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t); o.stop(t + dur + 0.02);
  },
  noise(dur, vol = 0.2, freq = 1200) {
    const ac = this.ensure(); if (!ac) return;
    const len = Math.floor(ac.sampleRate * dur);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = buf; flt.type = "lowpass"; flt.frequency.value = freq; g.gain.value = vol;
    src.connect(flt).connect(g).connect(ac.destination);
    src.start();
  },
  play(name) {
    if (!this.on) return;
    switch (name) {
      case "scanner": this.tone(1400, 300, 0.12, "square", 0.08); this.noise(0.06, 0.08, 3000); break;
      case "filter": this.noise(0.35, 0.35, 900); this.tone(160, 50, 0.25, "sawtooth", 0.1); break;
      case "cannon": this.tone(420, 1200, 0.09, "sawtooth", 0.05); break;
      case "enemyShot": this.tone(600, 180, 0.2, "triangle", 0.08); break;
      case "bite": this.noise(0.12, 0.2, 600); break;
      case "hurt": this.tone(180, 60, 0.25, "sawtooth", 0.14); break;
      case "die": this.tone(500, 40, 0.45, "square", 0.1); this.noise(0.3, 0.12, 1500); break;
      case "bossDie": this.tone(300, 20, 1.4, "sawtooth", 0.18); this.noise(1.2, 0.3, 800); break;
      case "pickup": this.tone(660, 660, 0.06, "sine", 0.12); this.tone(990, 990, 0.08, "sine", 0.12, 0.06); break;
      case "weapon": [440, 554, 659, 880].forEach((f, i) => this.tone(f, f, 0.08, "square", 0.08, i * 0.06)); break;
      case "key": [523, 784, 1047].forEach((f, i) => this.tone(f, f, 0.1, "triangle", 0.12, i * 0.07)); break;
      case "door": this.noise(0.45, 0.18, 260); break;
      case "denied": this.tone(200, 200, 0.12, "square", 0.1); this.tone(150, 150, 0.16, "square", 0.1, 0.13); break;
      case "reveal": for (let i = 0; i < 4; i++) this.tone(i % 2 ? 700 : 950, i % 2 ? 700 : 950, 0.1, "square", 0.08, i * 0.11); break;
      case "wake": this.tone(90, 140, 0.3, "sawtooth", 0.07); break;
      case "exit": [392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.14, "triangle", 0.12, i * 0.1)); break;
      case "click": this.tone(300, 300, 0.03, "square", 0.05); break;
    }
  }
};

/* A small tracker loop: bass, a sparse arpeggio and a hi-hat, scheduled a
   little ahead on the audio clock so it keeps time even when frames drop. */
const Music = {
  on: load("firewall3d.music", true) !== false, playing: false, timer: 0, step: 0, next: 0, noise: null,
  BASS: [45, 0, 45, 0, 48, 0, 45, 0, 43, 0, 43, 0, 40, 0, 43, 0],
  LEAD: [69, 0, 72, 0, 76, 0, 0, 72, 67, 0, 71, 0, 74, 0, 0, 0],
  set(want) {
    if (want === this.playing) return;
    this.playing = want;
    clearInterval(this.timer);
    if (!want) return;
    const ac = Sound.ensure(); if (!ac) { this.playing = false; return; }
    this.next = ac.currentTime + 0.05;
    this.timer = setInterval(() => this.tick(), 60);
  },
  note(midi, t, dur, type, vol) {
    const ac = Sound.ctx, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
  },
  hat(t) {
    const ac = Sound.ctx;
    if (!this.noise) {
      this.noise = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.05), ac.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    }
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = this.noise; f.type = "highpass"; f.frequency.value = 7000; g.gain.value = 0.025;
    src.connect(f).connect(g).connect(ac.destination); src.start(t);
  },
  tick() {
    const ac = Sound.ctx, stepLen = 60 / 128 / 4;
    if (this.next < ac.currentTime) this.next = ac.currentTime + 0.02;     // after a stall, don't play catch-up
    while (this.next < ac.currentTime + 0.2) {
      const i = this.step % 16, bar = Math.floor(this.step / 16) % 4;
      const shift = [0, 0, 3, -2][bar];
      if (this.BASS[i]) this.note(this.BASS[i] + shift, this.next, stepLen * 1.8, "square", 0.035);
      if (this.LEAD[i] && bar % 2 === 1) this.note(this.LEAD[i] + shift, this.next, stepLen * 1.5, "triangle", 0.02);
      if (i % 2 === 0) this.hat(this.next);
      this.next += stepLen; this.step++;
    }
  }
};

/* =============================================================== textures */
/* A texture function may call emit(fn) to paint something that glows: fn draws
   it on the texture and on a mask, and masked texels are stored with alpha 254
   so the renderer keeps them bright through the fog. */
function texFrom(draw, seed = 1) {
  const c = makeCanvas(TEX, TEX), g = c.getContext("2d");
  let m = null;
  const emit = fn => {
    if (!m) m = makeCanvas(TEX, TEX).getContext("2d");
    for (const ctx of [g, m]) { ctx.save(); fn(ctx); ctx.restore(); }
  };
  draw(g, rng(seed), emit);
  const px = new Uint32Array(g.getImageData(0, 0, TEX, TEX).data.buffer);
  if (m) {
    const mask = m.getImageData(0, 0, TEX, TEX).data;
    for (let i = 0; i < px.length; i++) if (mask[i * 4 + 3] > 24) px[i] = (px[i] & 0x00ffffff) | 0xfe000000;
  }
  return px;
}
const GLOW = 0xfe;                           // alpha that marks a glowing texel
const glowF = (c, f) => (c >>> 24) === GLOW ? Math.max(f, 0.96) : f;
function bevel(g, light, dark) {
  g.fillStyle = light; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64);
  g.fillStyle = dark; g.fillRect(0, 63, 64, 1); g.fillRect(63, 0, 1, 64);
}

function texCircuit(g, r) {
  g.fillStyle = "#0e3b2b"; g.fillRect(0, 0, 64, 64);
  g.strokeStyle = "#1f7a52"; g.lineWidth = 1;
  for (let i = 0; i < 14; i++) {        // traces run straight, then turn 90 degrees
    let x = Math.floor(r() * 16) * 4 + 0.5, y = Math.floor(r() * 16) * 4 + 0.5;
    g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 3; s++) {
      if (r() < 0.5) x = clamp(x + (r() < 0.5 ? -1 : 1) * (8 + Math.floor(r() * 4) * 4), 2.5, 61.5);
      else y = clamp(y + (r() < 0.5 ? -1 : 1) * (8 + Math.floor(r() * 4) * 4), 2.5, 61.5);
      g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = "#d8b24a"; g.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
  g.fillStyle = "#111"; g.fillRect(22, 22, 20, 20);          // a chip
  g.fillStyle = "#9aa3ad";
  for (let i = 0; i < 5; i++) { g.fillRect(24 + i * 4, 19, 2, 3); g.fillRect(24 + i * 4, 42, 2, 3); g.fillRect(19, 24 + i * 4, 3, 2); g.fillRect(42, 24 + i * 4, 3, 2); }
  g.fillStyle = "#2a2a2a"; g.fillRect(24, 24, 16, 16);
  g.fillStyle = "#3de08a"; g.fillRect(25, 25, 2, 2);
  bevel(g, "#2d6b50", "#06180f");
}
function texRack(g, r) {
  g.fillStyle = "#2b3039"; g.fillRect(0, 0, 64, 64);
  for (let y = 2; y < 62; y += 8) {
    g.fillStyle = "#1a1e25"; g.fillRect(3, y, 58, 7);
    g.fillStyle = "#3a414d"; g.fillRect(3, y, 58, 1);
    for (let x = 30; x < 58; x += 4) { g.fillStyle = "#0c0e12"; g.fillRect(x, y + 2, 2, 3); }
    const leds = ["#3de08a", "#f5a524", "#45d0e0", "#3de08a", "#e04a4a"];
    for (let i = 0; i < 4; i++) { g.fillStyle = leds[Math.floor(r() * leds.length)]; g.fillRect(6 + i * 4, y + 3, 2, 2); }
  }
  g.fillStyle = "#4a5260"; g.fillRect(0, 0, 3, 64); g.fillRect(61, 0, 3, 64);
  bevel(g, "#5a6372", "#101318");
}
function texFirewall(g, r) {
  g.fillStyle = "#3a0d08"; g.fillRect(0, 0, 64, 64);
  for (let row = 0; row < 8; row++) {
    const off = row % 2 ? 8 : 0;
    for (let col = -1; col < 4; col++) {
      const x = col * 16 + off + 1, y = row * 8 + 1;
      const hue = 12 + Math.floor(r() * 16);
      g.fillStyle = `hsl(${hue}, 75%, ${28 + r() * 10}%)`; g.fillRect(x, y, 14, 6);
      g.fillStyle = `hsl(${hue + 18}, 90%, 50%)`; g.fillRect(x, y, 14, 1);
    }
  }
  g.globalAlpha = 0.35;                  // a glow licking up from the floor
  const grad = g.createLinearGradient(0, 64, 0, 24);
  grad.addColorStop(0, "#ffb02e"); grad.addColorStop(1, "rgba(255,80,20,0)");
  g.fillStyle = grad; g.fillRect(0, 24, 64, 40);
  g.globalAlpha = 1;
}
function texCode(g, r) {
  g.fillStyle = "#0a1730"; g.fillRect(0, 0, 64, 64);
  g.font = "bold 7px monospace";
  for (let y = 7; y < 64; y += 8) {
    for (let x = 1; x < 62; x += 5) {
      g.fillStyle = r() < 0.15 ? "#8fd3ff" : `rgba(60,130,230,${0.35 + r() * 0.5})`;
      g.fillText(r() < 0.5 ? "0" : "1", x, y);
    }
  }
  bevel(g, "#1f3d70", "#040a16");
}
function texDoor(stripe) {
  return g => {
    g.fillStyle = "#5b6574"; g.fillRect(0, 0, 64, 64);
    for (let x = 4; x < 64; x += 8) { g.fillStyle = "#4b5461"; g.fillRect(x, 0, 2, 64); }
    g.fillStyle = "#3a414c"; g.fillRect(0, 0, 4, 64); g.fillRect(60, 0, 4, 64);
    if (stripe) {
      g.fillStyle = stripe; g.fillRect(4, 24, 56, 16);
      g.fillStyle = "#111"; g.fillRect(27, 26, 10, 9);               // padlock
      g.strokeStyle = "#111"; g.lineWidth = 2; g.beginPath(); g.arc(32, 26, 3.5, Math.PI, 0); g.stroke();
      g.fillStyle = stripe; g.fillRect(31, 29, 2, 3);
    } else {
      for (let x = 4; x < 60; x += 8) {                              // hazard stripes
        g.fillStyle = "#f5a524"; g.beginPath(); g.moveTo(x, 40); g.lineTo(x + 4, 40); g.lineTo(x + 8, 34); g.lineTo(x + 4, 34); g.fill();
      }
      g.fillStyle = "#1a1e24"; g.fillRect(4, 33, 56, 1); g.fillRect(4, 40, 56, 1);
      g.fillStyle = "#45d0e0"; g.fillRect(28, 14, 8, 3);
    }
    bevel(g, "#8793a4", "#20252d");
  };
}
function texExit(g) {
  g.fillStyle = "#1c222b"; g.fillRect(0, 0, 64, 64);
  g.fillStyle = "#0b0f14"; g.fillRect(8, 8, 48, 34);
  g.fillStyle = "#0e3b24"; g.fillRect(10, 10, 44, 30);
  g.fillStyle = "#4ade80"; g.font = "bold 8px monospace";
  g.fillText("REBOOT", 15, 22);
  g.strokeStyle = "#4ade80"; g.lineWidth = 2;
  g.beginPath(); g.arc(32, 31, 5, -Math.PI * 0.3, Math.PI * 1.3); g.stroke();
  g.beginPath(); g.moveTo(32, 24); g.lineTo(32, 31); g.stroke();
  g.fillStyle = "#2b3340"; g.fillRect(12, 46, 40, 12);
  for (let i = 0; i < 9; i++) { g.fillStyle = "#4b5566"; g.fillRect(14 + i * 4, 48, 3, 3); g.fillRect(14 + i * 4, 53, 3, 3); }
  bevel(g, "#465163", "#0b0e12");
}
function texMail(done) {             // a phishing-check terminal; dimmed once answered
  return g => {
    g.fillStyle = "#1c222b"; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#0b0f14"; g.fillRect(8, 8, 48, 36);
    g.fillStyle = done ? "#1f2a24" : "#1e3a8a"; g.fillRect(10, 10, 44, 32);
    if (done) {
      g.strokeStyle = "#4ade80"; g.lineWidth = 4; g.beginPath(); g.moveTo(22, 26); g.lineTo(29, 33); g.lineTo(43, 18); g.stroke();
    } else {
      g.fillStyle = "#f8fafc"; g.fillRect(18, 16, 28, 19);
      g.strokeStyle = "#1e3a8a"; g.lineWidth = 2; g.beginPath(); g.moveTo(18, 16); g.lineTo(32, 27); g.lineTo(46, 16); g.stroke();
      circle(g, 46, 16, 5, "#ef4444"); g.fillStyle = "#fff"; g.font = "bold 8px sans-serif"; g.fillText("!", 44.5, 19);
    }
    g.fillStyle = "#2b3340"; g.fillRect(12, 48, 40, 10);
    g.fillStyle = done ? "#4b5566" : "#60a5fa"; g.font = "bold 7px monospace"; g.fillText(done ? " DONE" : " MAIL", 18, 56);
    bevel(g, "#465163", "#0b0e12");
  };
}
function texVuln(patched) {          // a hole in the wall, before and after the patch
  return (g, r) => {
    texCircuit(g, r);
    if (patched) {
      g.fillStyle = "#15803d"; g.fillRect(18, 12, 28, 32);
      g.fillStyle = "#4ade80"; g.fillRect(29, 16, 6, 24); g.fillRect(22, 25, 20, 6);
      g.fillStyle = "#052e16"; g.fillRect(8, 49, 48, 10);
      g.fillStyle = "#4ade80"; g.font = "bold 7px monospace"; g.fillText("PATCHED", 12, 57);
    } else {
      const grad = g.createRadialGradient(32, 32, 2, 32, 32, 26);
      grad.addColorStop(0, "#fff1c2"); grad.addColorStop(0.3, "#ff4d4d"); grad.addColorStop(1, "rgba(255,40,40,0)");
      g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
      g.strokeStyle = "#1a0505"; g.lineWidth = 4; g.lineJoin = "bevel";
      g.beginPath(); g.moveTo(30, 6); g.lineTo(36, 20); g.lineTo(26, 30); g.lineTo(38, 42); g.lineTo(30, 58); g.stroke();
      g.fillStyle = "#fff"; g.fillRect(6, 50, 26, 9);
      g.fillStyle = "#b91c1c"; g.font = "bold 7px monospace"; g.fillText("CVE!", 8, 57.5);
    }
  };
}
function texFloor(base, line, dot) {
  return g => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.fillStyle = line; g.fillRect(0, 0, 64, 2); g.fillRect(0, 0, 2, 64);
    g.fillStyle = dot;
    for (let y = 8; y < 64; y += 8) for (let x = 8; x < 64; x += 8) g.fillRect(x, y, 1, 1);
  };
}
function texCeil(base, light) {
  return g => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#0a0c10"; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64);
    g.fillStyle = light; g.fillRect(20, 20, 24, 24);
    g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(22, 22, 20, 2);
  };
}

const WALL_CHARS = "#123DRBYXMNUQ";
const WALL_TEX = [
  texFrom(texCircuit, 11), texFrom(texRack, 22), texFrom(texFirewall, 33), texFrom(texCode, 44),
  texFrom(texDoor(null)), texFrom(texDoor("#e04a4a")), texFrom(texDoor("#3b82f6")), texFrom(texDoor("#facc15")),
  texFrom(texExit), texFrom(texMail(false)), texFrom(texMail(true)), texFrom(texVuln(false), 11), texFrom(texVuln(true), 11)
];
const LEVEL_LOOK = [   // floor and ceiling per sector: the original 1993 look
  { floor: texFrom(texFloor("#1c2430", "#2a3544", "#45d0e0")), ceil: texFrom(texCeil("#141920", "#8aa4c2")), fog: 1 },
  { floor: texFrom(texFloor("#22262c", "#30363f", "#f5a524")), ceil: texFrom(texCeil("#121418", "#b8c4d4")), fog: 0.9 },
  { floor: texFrom(texFloor("#2a1414", "#3d1c1c", "#ff5a3c")), ceil: texFrom(texCeil("#170b0b", "#8a3526")), fog: 0.8 },
  { floor: texFrom(texFloor("#131a2a", "#1f2a44", "#a78bfa")), ceil: texFrom(texCeil("#0d1220", "#6d5bd0")), fog: 0.85 }
];
/* A theme gives each sector its wall set, floor, ceiling, fog strength and fog
   colour, and says how doors open. The redesign adds a "neon" theme sector by
   sector; until a sector has one it falls back to the original. */
for (const l of LEVEL_LOOK) { l.walls = WALL_TEX; l.fogRGB = null; l.splitDoors = false; }
const THEMES = { original: LEVEL_LOOK, neon: [] };
let theme = "neon", lookIndex = 0;
/* the Original 1993 style keeps the first look; every other style is neon */
function applyTheme() {
  theme = style === "original" ? "original" : "neon";
  if (player) look = sectorLook(lookIndex);
}
function sectorLook(i) { return THEMES[theme][i] || LEVEL_LOOK[i] || LEVEL_LOOK[0]; }

/* ================================================ neon theme (redesign phases 3-5)
   Every sector is dark, so the parts painted with emit() (light strips, traces,
   LEDs, screens) glow through the fog. Red only marks danger: locked red doors,
   the kernel's core and open vulnerabilities. */
const NP = FW_THEME.palette;
function neonFrame(g, edge) {
  g.fillStyle = edge; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64);
  g.fillStyle = "#000"; g.fillRect(0, 63, 64, 1); g.fillRect(63, 0, 1, 64);
}
function grain(g, r, n = 40) {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,255,255,${(r() * 0.05).toFixed(3)})`; g.fillRect(r() * 64 | 0, r() * 64 | 0, 2 + (r() * 8 | 0), 1); }
}
function traces(c, r, n, color) {
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1;
  for (let i = 0; i < n; i++) {
    let x = Math.floor(r() * 14) * 4 + 4.5, y = Math.floor(r() * 14) * 4 + 4.5;
    c.beginPath(); c.moveTo(x, y);
    for (let s = 0; s < 3; s++) {
      if (r() < 0.5) x = clamp(x + (r() < 0.5 ? -1 : 1) * (8 + Math.floor(r() * 3) * 4), 4.5, 59.5);
      else y = clamp(y + (r() < 0.5 ? -1 : 1) * (8 + Math.floor(r() * 3) * 4), 4.5, 59.5);
      c.lineTo(x, y);
    }
    c.stroke(); c.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
}
function hexPath(c, cx, cy) {
  c.beginPath();
  for (const [dx, dy] of [[-7, 0], [-3.5, -6], [3.5, -6], [7, 0], [3.5, 6], [-3.5, 6]]) c.lineTo(cx + dx, cy + dy);
  c.closePath();
}
function hexGrid(c, fn) { for (let row = 0; row <= 4; row++) for (let col = -1; col <= 4; col++) fn(col * 16 + (row % 2 ? 8 : 0), row * 16); }

/* the main panel of a sector: a mailbox wall, routing traces or the kernel core */
function texNeonPanel(base, glow, motif) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64); grain(g, r);
    g.fillStyle = "rgba(255,255,255,.04)"; g.fillRect(3, 3, 58, 26);
    g.strokeStyle = "rgba(0,0,0,.55)"; g.strokeRect(2.5, 2.5, 59, 59);
    if (motif === "mail") {
      g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(16, 18, 32, 24);
      emit(c => {
        c.strokeStyle = glow; c.lineWidth = 1.5; c.strokeRect(20.5, 22.5, 23, 16);
        c.beginPath(); c.moveTo(20.5, 22.5); c.lineTo(32, 32); c.lineTo(43.5, 22.5); c.stroke();
        c.fillStyle = glow; c.fillRect(0, 58, 64, 2);
        for (const x of [6, 54]) c.fillRect(x, 8, 4, 2);
      });
    } else if (motif === "trace") {
      emit(c => traces(c, r, 6, glow));
      emit(c => { c.fillStyle = glow; c.fillRect(0, 31, 3, 2); c.fillRect(61, 31, 3, 2); });
    } else if (motif === "kernel") {
      emit(c => traces(c, r, 4, glow));
      g.fillStyle = "#000"; g.fillRect(22, 22, 20, 20);
      emit(c => { c.strokeStyle = NP.red; c.lineWidth = 1; c.strokeRect(24.5, 24.5, 15, 15); c.fillStyle = NP.red; c.fillRect(30, 30, 4, 4); });
    }
    neonFrame(g, "rgba(255,255,255,.12)");
  };
}
/* a server rack or a switch full of ports, with glowing link lights */
function texNeonRack(base, leds, ports) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    for (let y = 3; y < 61; y += 8) {
      g.fillStyle = "#05060c"; g.fillRect(4, y, 56, 7);
      g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(4, y, 56, 1);
      if (ports) for (let x = 8; x < 58; x += 6) { g.fillStyle = "#1b2040"; g.fillRect(x, y + 2, 4, 4); }
      else for (let x = 32; x < 58; x += 4) { g.fillStyle = "#121526"; g.fillRect(x, y + 2, 2, 3); }
      emit(c => {
        if (ports) for (let x = 8; x < 58; x += 6) { if (r() < 0.6) { c.fillStyle = leds[r() * leds.length | 0]; c.fillRect(x + 1, y + 1, 2, 1); } }
        else for (let i = 0; i < 4; i++) { c.fillStyle = leds[r() * leds.length | 0]; c.fillRect(7 + i * 5, y + 3, 2, 2); }
      });
    }
    g.fillStyle = "#1a1f38"; g.fillRect(0, 0, 3, 64); g.fillRect(61, 0, 3, 64);
    emit(c => { c.fillStyle = leds[0]; c.fillRect(1, 0, 1, 64); });
    neonFrame(g, "rgba(255,255,255,.1)");
  };
}
/* the firewall itself: an energy lattice of hexagons */
function texNeonShield(base, glow, core) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    const grad = g.createLinearGradient(0, 64, 0, 0);
    grad.addColorStop(0, hexA(glow, 0.28)); grad.addColorStop(1, hexA(glow, 0));
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    emit(c => { c.strokeStyle = glow; c.lineWidth = 1; hexGrid(c, (x, y) => { hexPath(c, x, y); c.stroke(); }); });
    if (core) emit(c => { c.fillStyle = core; hexGrid(c, (x, y) => { if (r() < 0.08) { hexPath(c, x, y); c.globalAlpha = 0.5; c.fill(); c.globalAlpha = 1; } }); });
  };
}
/* streaming data */
function texNeonCode(base, glow) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.font = "bold 7px monospace";
    const bright = [];
    for (let y = 7; y < 64; y += 8) for (let x = 1; x < 62; x += 5) {
      const ch = r() < 0.5 ? "0" : "1";
      if (r() < 0.14) bright.push([ch, x, y]);
      else { g.fillStyle = hexA(glow, 0.18 + r() * 0.3); g.fillText(ch, x, y); }
    }
    emit(c => { c.font = "bold 7px monospace"; c.fillStyle = glow; for (const [ch, x, y] of bright) c.fillText(ch, x, y); });
    neonFrame(g, "rgba(255,255,255,.1)");
  };
}
/* a SOC wall screen: a live chart and a bar of alerts */
function texNeonScreen(base, glow) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#010309"; g.fillRect(5, 6, 54, 36);
    g.fillStyle = hexA(glow, 0.12); for (let y = 12; y < 42; y += 6) g.fillRect(6, y, 52, 1);
    emit(c => {
      c.strokeStyle = glow; c.lineWidth = 1; c.strokeRect(5.5, 6.5, 53, 35);
      c.beginPath(); let y = 32; c.moveTo(8, y);
      for (let x = 12; x <= 56; x += 4) { y = clamp(y + (r() - 0.45) * 12, 11, 38); c.lineTo(x, y); }
      c.stroke();
    });
    emit(c => {
      for (let i = 0; i < 8; i++) { const h = 3 + r() * 9; c.fillStyle = i === 5 ? NP.red : i === 2 ? NP.amber : glow; c.fillRect(8 + i * 6, 58 - h, 4, h); }
    });
    neonFrame(g, "rgba(255,255,255,.12)");
  };
}
/* doors part in the middle; locked ones carry a glowing band in the key colour */
function texNeonDoor(lock) {
  return (g, r, emit) => {
    const col = lock || NP.cyan;
    g.fillStyle = "#0d1430"; g.fillRect(0, 0, 64, 64);
    for (let x = 6; x < 64; x += 10) { g.fillStyle = "rgba(255,255,255,.05)"; g.fillRect(x, 0, 1, 64); }
    g.fillStyle = "#05070f"; g.fillRect(31, 0, 2, 64);
    emit(c => {
      c.fillStyle = col;
      c.fillRect(2, 0, 2, 64); c.fillRect(60, 0, 2, 64);
      if (lock) {
        c.fillRect(4, 28, 25, 3); c.fillRect(35, 28, 25, 3);
        c.fillRect(27, 24, 10, 10); c.fillStyle = "#05070f"; c.fillRect(31, 27, 2, 4);
        c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(32, 24, 3.5, Math.PI, 0); c.stroke();
      } else {
        for (const s of [-1, 1]) { c.beginPath(); c.moveTo(32 + s * 3, 26); c.lineTo(32 + s * 9, 32); c.lineTo(32 + s * 3, 38); c.lineTo(32 + s * 5, 38); c.lineTo(32 + s * 11, 32); c.lineTo(32 + s * 5, 26); c.fill(); }
      }
    });
    neonFrame(g, "rgba(255,255,255,.15)");
  };
}
function texNeonExit(g, r, emit) {
  g.fillStyle = "#07120f"; g.fillRect(0, 0, 64, 64);
  g.fillStyle = "#010604"; g.fillRect(8, 8, 48, 34);
  emit(c => {
    c.strokeStyle = NP.green; c.lineWidth = 1; c.strokeRect(8.5, 8.5, 47, 33);
    c.fillStyle = NP.green; c.font = "bold 8px monospace"; c.fillText("REBOOT", 15, 20);
    c.lineWidth = 2; c.beginPath(); c.arc(32, 30, 5, -Math.PI * 0.3, Math.PI * 1.3); c.stroke();
    c.beginPath(); c.moveTo(32, 23); c.lineTo(32, 30); c.stroke();
    c.fillRect(10, 52, 44, 2);
  });
  neonFrame(g, "rgba(255,255,255,.12)");
}
function texNeonMail(done) {
  return (g, r, emit) => {
    g.fillStyle = "#0a1430"; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#020510"; g.fillRect(8, 8, 48, 36);
    emit(c => {
      c.strokeStyle = done ? NP.green : NP.cyan; c.lineWidth = 1; c.strokeRect(8.5, 8.5, 47, 35);
      if (done) { c.lineWidth = 3; c.beginPath(); c.moveTo(22, 26); c.lineTo(29, 33); c.lineTo(43, 18); c.stroke(); }
      else {
        c.lineWidth = 1.5; c.strokeRect(18.5, 16.5, 27, 18);
        c.beginPath(); c.moveTo(18.5, 16.5); c.lineTo(32, 27); c.lineTo(45.5, 16.5); c.stroke();
        c.fillStyle = NP.amber; c.beginPath(); c.arc(46, 16, 4, 0, TAU); c.fill();
      }
      c.fillStyle = done ? NP.green : NP.cyan; c.font = "bold 7px monospace"; c.fillText(done ? " DONE" : " MAIL", 18, 56);
    });
    neonFrame(g, "rgba(255,255,255,.12)");
  };
}
function texNeonVuln(patched) {
  return (g, r, emit) => {
    texNeonPanel("#0a0c1c", NP.violet, "trace")(g, r, emit);
    g.fillStyle = "#000"; g.fillRect(16, 8, 32, 42);
    if (patched) emit(c => {
      c.fillStyle = NP.green; c.fillRect(29, 14, 6, 26); c.fillRect(19, 24, 26, 6);
      c.font = "bold 7px monospace"; c.fillText("PATCHED", 12, 58);
    });
    else emit(c => {
      c.strokeStyle = NP.red; c.lineWidth = 2; c.lineJoin = "bevel";
      c.beginPath(); c.moveTo(30, 8); c.lineTo(36, 20); c.lineTo(26, 30); c.lineTo(38, 40); c.lineTo(31, 50); c.stroke();
      c.fillStyle = NP.red; c.font = "bold 7px monospace"; c.fillText("CVE!", 21, 58);
    });
  };
}
function texNeonFloor(base, line, glow, hex) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    if (hex) {
      g.strokeStyle = line; g.lineWidth = 1; hexGrid(g, (x, y) => { hexPath(g, x, y); g.stroke(); });
      emit(c => { c.fillStyle = glow; hexGrid(c, (x, y) => { if (r() < 0.12) c.fillRect(x - 1, y - 1, 2, 2); }); });
    } else {
      g.fillStyle = line; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64); g.fillRect(0, 32, 64, 1); g.fillRect(32, 0, 1, 64);
      emit(c => { c.fillStyle = glow; c.fillRect(0, 0, 3, 1); c.fillRect(61, 0, 3, 1); c.fillRect(0, 0, 1, 3); c.fillRect(0, 61, 1, 3); });
    }
  };
}
function texNeonCeil(base, glow) {
  return (g, r, emit) => {
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#000"; g.fillRect(0, 0, 64, 1); g.fillRect(0, 0, 1, 64);
    g.fillStyle = "rgba(255,255,255,.05)"; g.fillRect(4, 26, 56, 12);
    emit(c => { c.fillStyle = glow; c.fillRect(6, 30, 52, 3); });
  };
}
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

const NEON_SHARED = [
  texFrom(texNeonDoor(null), 5), texFrom(texNeonDoor(NP.red), 6), texFrom(texNeonDoor(NP.blue), 7), texFrom(texNeonDoor(NP.amber), 8),
  texFrom(texNeonExit), texFrom(texNeonMail(false)), texFrom(texNeonMail(true)), texFrom(texNeonVuln(false), 12), texFrom(texNeonVuln(true), 12)
];
function neonSector(i, walls, floor, ceil, fog) {
  return { walls: walls.concat(NEON_SHARED), floor: texFrom(floor, 90 + i), ceil: texFrom(ceil, 95 + i), fog, fogRGB: FW_THEME.sectors[i].fog, splitDoors: true };
}
THEMES.neon = [
  // 1 Mail relay: navy and cyan, envelopes along the walls
  neonSector(0, [texFrom(texNeonPanel("#0b1734", NP.cyan, "mail"), 51), texFrom(texNeonRack("#0c1530", [NP.cyan, NP.blue, NP.green]), 52),
    texFrom(texNeonShield("#0a0f2a", NP.violet), 53), texFrom(texNeonCode("#081230", NP.cyan), 54)],
    texNeonFloor("#070d20", "#13234a", NP.cyan), texNeonCeil("#060a18", "#7fdcff"), 1),
  // 2 Core switch: violet, a hex floor and racks of blinking ports
  neonSector(1, [texFrom(texNeonPanel("#150d2e", NP.violet, "trace"), 61), texFrom(texNeonRack("#120b28", [NP.violet, NP.green, NP.amber], true), 62),
    texFrom(texNeonShield("#0e0824", NP.violet), 63), texFrom(texNeonCode("#110a28", NP.violet), 64)],
    texNeonFloor("#0b0820", "#261a52", NP.violet, true), texNeonCeil("#08061a", "#c9a3ff"), 0.9),
  // 3 Kernel core: near black, violet traces, red only at the core
  neonSector(2, [texFrom(texNeonPanel("#0a0612", NP.violet, "kernel"), 71), texFrom(texNeonRack("#0a0614", [NP.violet, NP.red]), 72),
    texFrom(texNeonShield("#07040e", NP.violet, NP.red), 73), texFrom(texNeonCode("#08040f", NP.red), 74)],
    texNeonFloor("#06040c", "#1e1236", NP.red, true), texNeonCeil("#040208", "#b26bff"), 0.75),
  // 4 SOC war room (endless mode): wall screens and racks
  neonSector(3, [texFrom(texNeonPanel("#081428", NP.cyan, "trace"), 81), texFrom(texNeonRack("#0a1428", [NP.cyan, NP.green, NP.amber]), 82),
    texFrom(texNeonScreen("#0a1630", NP.cyan), 83), texFrom(texNeonCode("#071229", NP.green), 84)],
    texNeonFloor("#060d1e", "#11264a", NP.cyan), texNeonCeil("#050a16", "#7fdcff"), 0.85)
];

/* ================================================================ sprites */
function spriteFrom(draw) {
  const c = makeCanvas(64, 64), g = c.getContext("2d");
  draw(g);
  return { canvas: c, data: new Uint32Array(g.getImageData(0, 0, 64, 64).data.buffer) };
}
function circle(g, x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function rrect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill; g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill();
}

function drawVirus(g, f) {
  const cx = 32, cy = 36, R = f === 1 ? 16 : 15;
  g.strokeStyle = "#1d8a45"; g.lineWidth = 3;
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU + (f === 1 ? 0.15 : 0);
    g.beginPath(); g.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    g.lineTo(cx + Math.cos(a) * (R + 9), cy + Math.sin(a) * (R + 9)); g.stroke();
    circle(g, cx + Math.cos(a) * (R + 10), cy + Math.sin(a) * (R + 10), 3, "#8dff9f");
  }
  const grad = g.createRadialGradient(cx - 5, cy - 6, 2, cx, cy, R);
  grad.addColorStop(0, "#c6ffd2"); grad.addColorStop(0.5, "#34c35e"); grad.addColorStop(1, "#0b5e2b");
  circle(g, cx, cy, R, grad);
  circle(g, cx - 6, cy - 4, 4.5, "#fff"); circle(g, cx + 6, cy - 4, 4.5, "#fff");
  circle(g, cx - 5, cy - 3, 2.2, "#e02424"); circle(g, cx + 5, cy - 3, 2.2, "#e02424");
  g.strokeStyle = "#062d14"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(cx - 11, cy - 11); g.lineTo(cx - 2, cy - 7); g.moveTo(cx + 11, cy - 11); g.lineTo(cx + 2, cy - 7); g.stroke();
  if (f === 2) { circle(g, cx, cy + 7, 5, "#062d14"); circle(g, cx, cy + 7, 3, "#e8ff5a"); }
  else { g.beginPath(); g.moveTo(cx - 7, cy + 6); for (let i = 0; i <= 7; i++) g.lineTo(cx - 7 + i * 2, cy + 6 + (i % 2 ? 3 : 0)); g.stroke(); }
}
function drawWorm(g, f) {
  const phase = f === 1 ? Math.PI : 0;
  for (let i = 0; i < 6; i++) {
    const x = 32 + Math.sin(i * 1.1 + phase) * 7, y = 58 - i * 7, r = 8 - i * 0.4;
    circle(g, x, y, r, i % 2 ? "#7a3fc4" : "#9b5de5");
    circle(g, x - 2, y - 2, r * 0.35, "rgba(255,255,255,.35)");
  }
  const hx = 32 + Math.sin(6 * 1.1 + phase) * 7, hy = 14;
  circle(g, hx, hy, 10, "#c77dff");
  circle(g, hx - 4, hy - 2, 2.5, "#fff"); circle(g, hx + 4, hy - 2, 2.5, "#fff");
  circle(g, hx - 4, hy - 2, 1.2, "#111"); circle(g, hx + 4, hy - 2, 1.2, "#111");
  g.strokeStyle = "#3b1466"; g.lineWidth = 2;
  const open = f === 2 ? 5 : 2;
  g.beginPath(); g.moveTo(hx - 6, hy + 5); g.lineTo(hx - 2, hy + 5 + open); g.moveTo(hx + 6, hy + 5); g.lineTo(hx + 2, hy + 5 + open); g.stroke();
}
function drawTrojan(g, f) {
  g.fillStyle = "#4a3320"; g.fillRect(6, 50, 52, 6);
  for (const wx of [14, 50]) {
    circle(g, wx, 58, 6, "#2e2014"); circle(g, wx, 58, 2, "#c79a5a");
    g.strokeStyle = "#c79a5a"; g.lineWidth = 1; const a = f === 1 ? 0.8 : 0;
    g.beginPath(); g.moveTo(wx + Math.cos(a) * 5, 58 + Math.sin(a) * 5); g.lineTo(wx - Math.cos(a) * 5, 58 - Math.sin(a) * 5); g.stroke();
  }
  g.fillStyle = "#7c5230";
  for (const lx of [12, 20, 38, 46]) g.fillRect(lx, 36, 5, 15);
  rrect(g, 8, 22, 42, 18, 5, "#9c6b3c");
  g.strokeStyle = "#6b4526"; g.lineWidth = 1;
  for (let y = 27; y < 40; y += 5) { g.beginPath(); g.moveTo(10, y + .5); g.lineTo(48, y + .5); g.stroke(); }
  const dy = f === 2 ? 5 : 0;
  g.fillStyle = "#9c6b3c"; g.fillRect(38, 8 + dy, 10, 18);
  rrect(g, 38, 4 + dy, 22, 11, 3, "#a8743f");
  g.fillStyle = "#5a3a20"; g.fillRect(36, 4 + dy, 4, 16);             // mane
  g.beginPath(); g.moveTo(40, 5 + dy); g.lineTo(43, -1 + dy); g.lineTo(46, 5 + dy); g.fill();
  circle(g, 49, 8 + dy, 2.2, "#ff3030");
  if (f === 2) { g.fillStyle = "#300"; g.fillRect(50, 12 + dy, 10, 3); }
  g.fillStyle = "#5a3a20"; g.beginPath(); g.moveTo(8, 26); g.lineTo(1, 38); g.lineTo(6, 38); g.fill();  // tail
}
function drawGift(g) {
  g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(12, 60, 40, 3);
  rrect(g, 12, 28, 40, 32, 3, "#e23b5a");
  g.fillStyle = "#c22a48"; g.fillRect(12, 28, 40, 6);
  g.fillStyle = "#facc15"; g.fillRect(29, 28, 6, 32); g.fillRect(12, 40, 40, 5);
  g.strokeStyle = "#facc15"; g.lineWidth = 4;
  g.beginPath(); g.ellipse(25, 22, 7, 5, -0.4, 0, TAU); g.stroke();
  g.beginPath(); g.ellipse(39, 22, 7, 5, 0.4, 0, TAU); g.stroke();
  g.fillStyle = "#fff"; g.fillRect(14, 47, 14, 9);
  g.fillStyle = "#111"; g.font = "bold 7px sans-serif"; g.fillText("FREE", 14.5, 54);
}
function drawSpyware(g, f) {
  g.strokeStyle = "#8a93a3"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(32, 18); g.lineTo(32, 6); g.stroke();
  circle(g, 32, 5, 3, f === 1 ? "#ff4040" : "#661111");
  g.strokeStyle = "#aab4c3"; g.lineWidth = 3;                          // rotor arms
  const s = f === 1 ? 4 : -4;
  g.beginPath(); g.moveTo(8, 30 + s); g.lineTo(56, 30 - s); g.stroke();
  g.beginPath(); g.ellipse(32, 32, 19, 15, 0, 0, TAU); g.fillStyle = "#2b2f3a"; g.fill();
  g.beginPath(); g.ellipse(32, 32, 14, 10, 0, 0, TAU); g.fillStyle = "#f2f5f9"; g.fill();
  const px = f === 1 ? 3 : -2;
  circle(g, 32 + px, 32, 7, f === 2 ? "#ff3b3b" : "#26c6da");
  circle(g, 32 + px, 32, 3.5, "#05070a");
  circle(g, 30 + px, 30, 1.5, "#fff");
  g.fillStyle = "#2b2f3a"; g.fillRect(13, 22, 38, 3);                  // eyelid
}
function drawRansom(g, f) {
  const up = f === 1 ? 3 : 0;
  g.strokeStyle = "#aab4c3"; g.lineWidth = 6;
  g.beginPath(); g.arc(32, 24 - up, 12, Math.PI, 0); g.lineTo(44, 28); g.moveTo(20, 24 - up); g.lineTo(20, 28); g.stroke();
  rrect(g, 10, 26, 44, 34, 6, "#c62828");
  g.fillStyle = "#8e1b1b"; g.fillRect(10, 52, 44, 8);
  g.fillStyle = f === 2 ? "#ffe14a" : "#fff"; g.font = "bold 20px sans-serif"; g.fillText("$", 26, 48);
  g.fillStyle = "#ffd23f";
  g.beginPath(); g.moveTo(14, 32); g.lineTo(24, 35); g.lineTo(14, 37); g.fill();
  g.beginPath(); g.moveTo(50, 32); g.lineTo(40, 35); g.lineTo(50, 37); g.fill();
  g.fillStyle = "#fff";
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(13 + i * 6.5, 52); g.lineTo(16 + i * 6.5, f === 2 ? 58 : 56); g.lineTo(19 + i * 6.5, 52); g.fill(); }
}
function drawRootkit(g, f) {
  g.strokeStyle = "#6b7280"; g.lineWidth = 2.5;
  for (let i = 0; i < 4; i++) {                                         // spider-leg pins
    const y = 20 + i * 8, k = (i + f) % 2 ? 3 : -3;
    g.beginPath(); g.moveTo(12, y); g.lineTo(4, y + 8 + k); g.lineTo(2, 63); g.stroke();
    g.beginPath(); g.moveTo(52, y); g.lineTo(60, y + 8 - k); g.lineTo(62, 63); g.stroke();
  }
  rrect(g, 10, 12, 44, 40, 4, "#17171f");
  g.strokeStyle = "#50505e"; g.lineWidth = 1; g.strokeRect(12.5, 14.5, 39, 35);
  circle(g, 32, 29, 13, "#d9d9d9");
  g.fillStyle = "#d9d9d9"; g.fillRect(24, 34, 16, 10);
  const glow = f === 2 ? "#ffea00" : "#ff2d2d";
  circle(g, 27, 28, 3.8, "#111"); circle(g, 37, 28, 3.8, "#111");
  circle(g, 27, 28, 2, glow); circle(g, 37, 28, 2, glow);
  g.fillStyle = "#111"; g.beginPath(); g.moveTo(32, 32); g.lineTo(30, 36); g.lineTo(34, 36); g.fill();
  for (let i = 0; i < 4; i++) g.fillRect(25 + i * 4, 40, 2, 4);
  g.fillStyle = "#ff3b3b"; g.font = "bold 6px monospace"; g.fillText("ROOT", 25, 51);
  g.fillStyle = "#facc15";                                               // crown: it has admin rights
  g.beginPath(); g.moveTo(20, 13); g.lineTo(22, 4); g.lineTo(27, 9); g.lineTo(32, 2); g.lineTo(37, 9); g.lineTo(42, 4); g.lineTo(44, 13); g.fill();
}
function drawCorpse(colors) {
  return g => {
    const r = rng(colors.length * 7 + colors[0].length);
    for (let i = 0; i < 26; i++) {
      g.fillStyle = colors[i % colors.length];
      const x = 10 + r() * 44, y = 50 + r() * 12, s = 2 + r() * 4;
      g.fillRect(x, y, s, s * 0.7);
    }
    g.fillStyle = colors[0]; g.font = "bold 6px monospace";
    g.fillText("010", 16, 56); g.fillText("11", 38, 60);
  };
}
function drawOrb(core, edge) {
  return g => {
    const grad = g.createRadialGradient(32, 32, 1, 32, 32, 14);
    grad.addColorStop(0, "#fff"); grad.addColorStop(0.35, core); grad.addColorStop(1, edge);
    circle(g, 32, 32, 14, grad);
  };
}
function drawSpark(g) {
  g.strokeStyle = "#fff7c2"; g.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU; g.beginPath(); g.moveTo(32, 32); g.lineTo(32 + Math.cos(a) * 18, 32 + Math.sin(a) * 18); g.stroke();
  }
  circle(g, 32, 32, 7, "#ffd23f");
}
function drawBlood(g) {    // a hit on malware throws corrupted bits
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, d = 8 + (i % 3) * 5;
    g.fillStyle = i % 2 ? "#ff4d6d" : "#ffd23f";
    g.fillRect(32 + Math.cos(a) * d - 2, 32 + Math.sin(a) * d - 2, 4, 4);
  }
}
const ITEM_DRAW = {
  h: g => { rrect(g, 20, 42, 24, 20, 3, "#f2f5f9"); g.fillStyle = "#22c55e"; g.fillRect(29, 45, 6, 14); g.fillRect(25, 49, 14, 6); },
  H: g => {
    rrect(g, 14, 30, 36, 32, 4, "#2563eb"); g.fillStyle = "#1e40af"; g.fillRect(14, 30, 36, 6);
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(32, 38); g.lineTo(43, 49); g.lineTo(36, 49); g.lineTo(36, 58); g.lineTo(28, 58); g.lineTo(28, 49); g.lineTo(21, 49); g.fill();
  },
  f: g => {
    g.fillStyle = "#ff7a1a"; g.beginPath(); g.moveTo(32, 26); g.lineTo(50, 32); g.quadraticCurveTo(50, 54, 32, 63); g.quadraticCurveTo(14, 54, 14, 32); g.fill();
    g.strokeStyle = "#9a3412"; g.lineWidth = 1.5;
    for (let y = 37; y < 60; y += 6) { g.beginPath(); g.moveTo(16, y); g.lineTo(48, y); g.stroke(); }
    for (let y = 31; y < 58; y += 6) for (let x = (y % 12 ? 24 : 32); x < 46; x += 16) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 6); g.stroke(); }
  },
  a: g => { rrect(g, 16, 44, 32, 18, 2, "#facc15"); g.fillStyle = "#1a1a1a"; g.font = "bold 10px monospace"; g.fillText("SIG", 21, 57); g.fillStyle = "#a16207"; g.fillRect(16, 44, 32, 3); },
  c: g => {
    rrect(g, 22, 38, 20, 25, 3, "#0e7490"); g.fillStyle = "#94a3b8"; g.fillRect(27, 34, 10, 4);
    g.fillStyle = "#67e8f9"; g.beginPath(); g.moveTo(34, 41); g.lineTo(27, 52); g.lineTo(32, 52); g.lineTo(29, 61); g.lineTo(37, 49); g.lineTo(32, 49); g.fill();
  },
  g: g => {
    g.fillStyle = "#2b2f36"; g.fillRect(6, 50, 44, 4); g.fillRect(6, 55, 44, 4);
    g.fillStyle = "#f97316"; g.fillRect(34, 48, 10, 13);
    g.fillStyle = "#7c4a1d"; g.fillRect(44, 50, 16, 10);
  },
  p: g => {
    rrect(g, 8, 44, 48, 16, 4, "#1e3a8a");
    for (let x = 14; x < 40; x += 7) { g.fillStyle = "#67e8f9"; g.fillRect(x, 44, 3, 16); }
    circle(g, 50, 52, 4, "#a5f3fc");
  },
  k: null, b: null, y: null, z: null
};
function drawKey(color) {
  return g => {
    rrect(g, 18, 42, 28, 19, 3, color);
    g.fillStyle = "#d8b24a"; g.fillRect(22, 46, 8, 7);
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(18, 56, 28, 3);
    g.fillStyle = "#fff"; g.fillRect(34, 46, 8, 2); g.fillRect(34, 50, 6, 2);
  };
}
ITEM_DRAW.k = drawKey("#e04a4a"); ITEM_DRAW.b = drawKey("#3b82f6"); ITEM_DRAW.y = drawKey("#facc15");

function drawAdware(g, f) {          // a pop-up window that will not close
  rrect(g, 6, 10, 52, 42, 3, "#f8fafc");
  g.fillStyle = f === 1 ? "#f59e0b" : "#e11d48"; g.fillRect(6, 10, 52, 9);
  g.fillStyle = "#fff"; g.fillRect(48, 12, 7, 5);
  g.strokeStyle = "#e11d48"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(49, 12.5); g.lineTo(54, 16.5); g.moveTo(54, 12.5); g.lineTo(49, 16.5); g.stroke();
  g.fillStyle = f === 2 ? "#facc15" : f === 1 ? "#e11d48" : "#2563eb"; g.font = "bold 17px sans-serif"; g.fillText(f === 2 ? "WIN!" : "AD", f === 2 ? 11 : 20, 38);
  g.fillStyle = "#16a34a"; g.fillRect(14, 42, 36, 7);
  g.fillStyle = "#fff"; g.font = "bold 6px sans-serif"; g.fillText("CLICK HERE", 17, 47.5);
  g.fillStyle = "#111"; g.beginPath(); g.moveTo(44, 44); g.lineTo(44, 58); g.lineTo(47.5, 54.5); g.lineTo(50.5, 60); g.lineTo(52.5, 59); g.lineTo(49.5, 53.5); g.lineTo(54, 53); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.moveTo(45, 46.5); g.lineTo(45, 55.5); g.lineTo(47.8, 52.8); g.lineTo(50.8, 58.3); g.lineTo(51.4, 58); g.lineTo(48.5, 52.5); g.lineTo(51.7, 52.2); g.fill();
}
function drawKeylogger(g, f) {       // a keyboard that watches you type
  g.strokeStyle = "#475569"; g.lineWidth = 3; g.beginPath(); g.moveTo(32, 26); g.bezierCurveTo(34, 12, 50, 18, 56, 6); g.stroke();
  rrect(g, 6, 26, 52, 28, 4, "#374151");
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
    const hot = f === 2 || (f === 1 && (r * 9 + c) % 7 === 3);
    g.fillStyle = hot ? "#f87171" : "#e5e7eb";
    g.fillRect(9 + c * 5.4 + (r % 2) * 1.5, 29 + r * 6, 4, 4);
  }
  rrect(g, 20, 14, 24, 13, 5, "#64748b");
  circle(g, 27, 20, 3.5, "#fff"); circle(g, 37, 20, 3.5, "#fff");
  circle(g, 27 + (f === 1 ? 1 : 0), 20.5, 2, f === 2 ? "#ef4444" : "#0f172a"); circle(g, 37 + (f === 1 ? 1 : 0), 20.5, 2, f === 2 ? "#ef4444" : "#0f172a");
  g.fillStyle = "#374151"; g.fillRect(f === 1 ? 10 : 12, 54, 5, 9); g.fillRect(f === 1 ? 49 : 47, 54, 5, 9);
}
function drawBot(g, f) {             // one small drone in a botnet
  g.strokeStyle = "#94a3b8"; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 22); g.lineTo(32, 10); g.stroke();
  circle(g, 32, 9, 3, f === 1 ? "#ef4444" : "#7f1d1d");
  g.strokeStyle = "#cbd5e1"; g.lineWidth = 3; g.beginPath();
  g.moveTo(f === 1 ? 14 : 18, 12); g.lineTo(f === 1 ? 50 : 46, 12); g.stroke();
  circle(g, 32, 36, 15, "#64748b");
  circle(g, 28, 32, 5, "rgba(255,255,255,.18)");
  rrect(g, 18, 31, 28, 9, 4, "#0f172a");
  const ex = f === 1 ? 5 : -3;
  circle(g, 32 + ex, 35.5, f === 2 ? 4.5 : 3.5, f === 2 ? "#ff3b3b" : "#ef4444");
  g.fillStyle = "#475569"; g.fillRect(24, 50, 4, 8); g.fillRect(36, 50, 4, 8);
  g.fillStyle = "#e2e8f0"; g.font = "bold 5px monospace"; g.fillText("BOT", 27, 47);
}
function drawFileless(g, f) {        // a ghost that lives only in memory
  const grad = g.createLinearGradient(0, 8, 0, 60);
  grad.addColorStop(0, "#c4b5fd"); grad.addColorStop(1, "rgba(139,92,246,.75)");
  g.fillStyle = grad; g.beginPath();
  g.moveTo(12, 58); g.lineTo(12, 30); g.arc(32, 30, 20, Math.PI, 0); g.lineTo(52, 58);
  const w = f === 1 ? 1 : 0;
  for (let i = 0; i < 4; i++) { const x = 52 - i * 10; g.lineTo(x - 5, w ^ (i & 1) ? 52 : 60); g.lineTo(x - 10, 58); }
  g.fill();
  circle(g, 25, 28, 5, "#fff"); circle(g, 39, 28, 5, "#fff");
  circle(g, 26, 29, 2.5, f === 2 ? "#ef4444" : "#1e1b4b"); circle(g, 40, 29, 2.5, f === 2 ? "#ef4444" : "#1e1b4b");
  g.fillStyle = "#15803d"; g.fillRect(12, 38, 40, 10);                       // a RAM stick for a belt
  g.fillStyle = "#111"; for (let i = 0; i < 4; i++) g.fillRect(15 + i * 9, 39.5, 6, 6);
  g.fillStyle = "#d8b24a"; for (let i = 0; i < 12; i++) g.fillRect(13 + i * 3.3, 46, 2, 2);
}
function drawWiper(g, f) {           // a hard disk that erases itself and you
  rrect(g, 8, 10, 48, 50, 4, "#9ca3af");
  g.fillStyle = "#6b7280"; g.fillRect(8, 10, 48, 5);
  circle(g, 31, 36, 18, "#e2e8f0");
  g.strokeStyle = "#94a3b8"; g.lineWidth = 1;
  for (const r of [7, 11, 15]) { g.beginPath(); g.arc(31, 36, r, 0, TAU); g.stroke(); }
  circle(g, 31, 36, 3, "#475569");
  const a = f === 1 ? -2.2 : -2.6;                                          // the read/write arm, sweeping
  g.strokeStyle = "#dc2626"; g.lineWidth = 3; g.lineCap = "round";
  g.beginPath(); g.moveTo(50, 54); g.lineTo(50 + Math.cos(a) * 26, 54 + Math.sin(a) * 26); g.stroke();
  circle(g, 50, 54, 4, "#7f1d1d");
  if (f === 2) for (let i = 0; i < 6; i++) { g.fillStyle = "#fde047"; g.fillRect(20 + i * 4, 30 + (i % 2) * 8, 2, 2); }
  g.fillStyle = "#b91c1c";
  g.beginPath(); g.moveTo(16, 18); g.lineTo(26, 21); g.lineTo(16, 24); g.fill();
  g.beginPath(); g.moveTo(46, 18); g.lineTo(36, 21); g.lineTo(46, 24); g.fill();
  g.fillStyle = "#111"; g.font = "bold 6px monospace"; g.fillText("ERASE", 12, 58);
}
function drawMobile(g, f) {          // a phone with a bad app
  g.fillStyle = "#111827"; g.fillRect(f === 1 ? 21 : 23, 54, 4, 9); g.fillRect(f === 1 ? 39 : 37, 54, 4, 9);
  rrect(g, 18, 6, 28, 50, 5, "#111827");
  g.fillStyle = f === 2 ? "#7f1d1d" : "#0ea5e9"; g.fillRect(21, 12, 22, 38);
  g.fillStyle = "#1f2937"; g.fillRect(28, 8, 8, 2);
  circle(g, 32, 26, 7, "#f8fafc");
  g.fillStyle = "#f8fafc"; g.fillRect(28, 30, 8, 5);
  circle(g, 29.5, 26, 2, "#111827"); circle(g, 34.5, 26, 2, "#111827");
  g.fillStyle = "#111827"; for (let i = 0; i < 3; i++) g.fillRect(29 + i * 2.5, 32, 1, 3);
  g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1;                  // cracked screen
  g.beginPath(); g.moveTo(22, 40); g.lineTo(30, 44); g.lineTo(27, 49); g.moveTo(30, 44); g.lineTo(41, 41); g.stroke();
  g.fillStyle = "#f8fafc"; g.font = "bold 5px sans-serif"; g.fillText("APP", 28, 20);
}

function drawLoveBug(g, f) {         // ILOVEYOU: a love letter with a worm for a tail
  for (let i = 0; i < 4; i++) circle(g, 32 + Math.sin(i + f) * 6, 60 - i * 3, 5 - i * 0.6, i % 2 ? "#be185d" : "#db2777");
  const s = f === 1 ? 1.04 : 1;
  g.save(); g.translate(32, 32); g.scale(s, s); g.translate(-32, -32);
  g.fillStyle = "#f472b6"; g.beginPath();
  g.moveTo(32, 56); g.bezierCurveTo(6, 40, 2, 22, 16, 14); g.bezierCurveTo(24, 9, 30, 14, 32, 20);
  g.bezierCurveTo(34, 14, 40, 9, 48, 14); g.bezierCurveTo(62, 22, 58, 40, 32, 56); g.fill();
  g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.ellipse(20, 22, 5, 3, -0.6, 0, TAU); g.fill();
  g.restore();
  rrect(g, 20, 26, 24, 16, 2, "#fdf2f8");                                    // the envelope face
  g.strokeStyle = "#be185d"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, 26); g.lineTo(32, 35); g.lineTo(44, 26); g.stroke();
  circle(g, 26, 31, 2.2, f === 2 ? "#ef4444" : "#831843"); circle(g, 38, 31, 2.2, f === 2 ? "#ef4444" : "#831843");
  if (f === 2) circle(g, 32, 39, 2.5, "#831843");
  g.fillStyle = "#831843"; g.font = "bold 5px monospace"; g.fillText("LOVE-LETTER.vbs", 12, 50);
}
function drawWannaCry(g, f) {        // WannaCry: a crying padlock asking for $300
  g.strokeStyle = "#9ca3af"; g.lineWidth = 7;
  g.beginPath(); g.arc(32, 22, 13, Math.PI, 0); g.lineTo(45, 28); g.moveTo(19, 22); g.lineTo(19, 28); g.stroke();
  rrect(g, 8, 26, 48, 34, 6, "#b91c1c");
  g.fillStyle = "#7f1d1d"; g.fillRect(8, 52, 48, 8);
  g.fillStyle = "#fff"; g.beginPath(); g.ellipse(23, 36, 6, 4, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(41, 36, 6, 4, 0, 0, TAU); g.fill();
  circle(g, 23, 37, 2.2, "#111"); circle(g, 41, 37, 2.2, "#111");
  g.strokeStyle = "#111"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(16, 31); g.lineTo(28, 33); g.moveTo(48, 31); g.lineTo(36, 33); g.stroke();
  const drop = f === 1 ? 6 : 0;                                              // tears
  g.fillStyle = "#60a5fa";
  for (const x of [21, 43]) { g.beginPath(); g.moveTo(x, 40 + drop); g.quadraticCurveTo(x - 3, 45 + drop, x, 47 + drop); g.quadraticCurveTo(x + 3, 45 + drop, x, 40 + drop); g.fill(); }
  g.strokeStyle = "#111"; g.lineWidth = 2; g.beginPath();
  if (f === 2) g.ellipse(32, 48, 5, 3, 0, 0, TAU); else g.arc(32, 51, 5, 1.15 * Math.PI, 1.85 * Math.PI);
  g.stroke();
  rrect(g, 44, 4, 18, 11, 2, "#facc15");                                     // the ransom tag
  g.fillStyle = "#111"; g.font = "bold 7px sans-serif"; g.fillText("$300", 45.5, 12.5);
  g.strokeStyle = "#facc15"; g.lineWidth = 1; g.beginPath(); g.moveTo(47, 15); g.lineTo(42, 22); g.stroke();
}
function drawBackup(g) {             // an external backup drive
  rrect(g, 16, 36, 32, 26, 3, "#475569");
  g.fillStyle = "#334155"; g.fillRect(16, 36, 32, 5);
  circle(g, 42, 55, 2, "#38bdf8");
  g.fillStyle = "#e2e8f0"; g.font = "bold 6px monospace"; g.fillText("BACKUP", 20, 50);
  g.strokeStyle = "#94a3b8"; g.lineWidth = 2; g.beginPath(); g.moveTo(24, 36); g.quadraticCurveTo(24, 26, 34, 28); g.stroke();
}
ITEM_DRAW.z = drawBackup;

/* Monsters. hp and dmg are per shot; keep is how close a shooter likes to get. */
const ENEMY = {
  v: { key: "virus", draw: drawVirus, hp: 30, speed: 1.5, radius: 0.3, scale: 0.62, z: 0, dmg: [5, 10], cool: 1.8, range: 12, keep: 3.5, shot: "green", shotSpeed: 6, corpse: ["#34c35e", "#8dff9f", "#0b5e2b"] },
  w: { key: "worm", draw: drawWorm, hp: 22, speed: 2.7, radius: 0.28, scale: 0.55, z: 0, dmg: [6, 11], cool: 0.8, range: 0.95, melee: true, corpse: ["#9b5de5", "#c77dff", "#3b1466"] },
  t: { key: "trojan", draw: drawTrojan, hp: 90, speed: 1.8, radius: 0.36, scale: 0.8, z: 0, dmg: [14, 22], cool: 1.1, range: 1.05, melee: true, corpse: ["#9c6b3c", "#5a3a20", "#ff3030"] },
  s: { key: "spyware", draw: drawSpyware, hp: 18, speed: 2.3, radius: 0.26, scale: 0.45, z: 0.3, dmg: [3, 6], cool: 1.0, range: 10, keep: 4, shot: "cyan", shotSpeed: 9, corpse: ["#2b2f3a", "#26c6da", "#f2f5f9"] },
  r: { key: "ransomware", draw: drawRansom, hp: 100, speed: 1.1, radius: 0.36, scale: 0.72, z: 0, dmg: [10, 16], cool: 2.2, range: 12, keep: 4, shot: "red", shotSpeed: 7, steals: true, corpse: ["#c62828", "#ffd23f", "#aab4c3"] },
  d: { key: "adware", draw: drawAdware, hp: 40, speed: 1.2, radius: 0.32, scale: 0.6, z: 0.15, dmg: [3, 6], cool: 1.6, range: 11, keep: 4, shot: "pink", shotSpeed: 6, popups: true, corpse: ["#f8fafc", "#e11d48", "#2563eb"] },
  l: { key: "keylogger", draw: drawKeylogger, hp: 25, speed: 2.0, radius: 0.3, scale: 0.5, z: 0, dmg: [2, 4], cool: 1.5, range: 9, keep: 6, shot: "cyan", shotSpeed: 8, reports: true, corpse: ["#374151", "#e5e7eb", "#f87171"] },
  n: { key: "bot", draw: drawBot, hp: 12, speed: 2.6, radius: 0.2, scale: 0.36, z: 0.25, dmg: [2, 4], cool: 0.9, range: 9, keep: 2.5, shot: "red", shotSpeed: 8, swarm: true, corpse: ["#64748b", "#ef4444", "#0f172a"] },
  m: { key: "fileless", draw: drawFileless, hp: 45, speed: 1.9, radius: 0.3, scale: 0.6, z: 0.1, dmg: [6, 10], cool: 1.4, range: 10, keep: 3, shot: "purple", shotSpeed: 7, fileless: true, corpse: ["#c4b5fd"] },
  x: { key: "wiper", draw: drawWiper, hp: 130, speed: 1.0, radius: 0.38, scale: 0.78, z: 0, dmg: [12, 18], cool: 2.4, range: 11, keep: 3.5, shot: "void", shotSpeed: 6, wipes: true, corpse: ["#9ca3af", "#e2e8f0", "#dc2626"] },
  o: { key: "mobile", draw: drawMobile, hp: 24, speed: 3.0, radius: 0.26, scale: 0.48, z: 0, dmg: [5, 9], cool: 0.8, range: 1.0, melee: true, corpse: ["#111827", "#0ea5e9", "#f8fafc"] },
  L: { key: "worm", draw: drawLoveBug, hp: 360, speed: 1.3, radius: 0.5, scale: 1.1, z: 0, dmg: [6, 10], cool: 1.3, range: 14, keep: 4, shot: "pink", shotSpeed: 7, spread: 3, boss: true, specimen: "ILOVEYOU", splits: true, corpse: ["#f472b6", "#fdf2f8", "#831843"] },
  W: { key: "ransomware", draw: drawWannaCry, hp: 750, speed: 1.0, radius: 0.55, scale: 1.25, z: 0, dmg: [8, 12], cool: 1.8, range: 16, keep: 4.5, shot: "red", shotSpeed: 7, spread: 3, boss: true, specimen: "WannaCry", steals: true, ransomNote: true, corpse: ["#b91c1c", "#facc15", "#60a5fa"] },
  K: { key: "rootkit", draw: drawRootkit, hp: 1400, speed: 0.9, radius: 0.6, scale: 1.35, z: 0, dmg: [7, 11], cool: 1.7, range: 20, keep: 5, shot: "purple", shotSpeed: 7, spread: 5, boss: true, specimen: "Stuxnet", summons: true, corpse: ["#17171f", "#d9d9d9", "#ff2d2d"] }
};
const SPR = { item: {}, shot: {}, enemy: {} };
for (const [ch, def] of Object.entries(ENEMY)) {
  SPR.enemy[ch] = [0, 1, 2].map(f => spriteFrom(g => def.draw(g, f)));
  SPR.enemy[ch].corpse = spriteFrom(drawCorpse(def.corpse));
}
SPR.gift = spriteFrom(drawGift);
for (const ch in ITEM_DRAW) SPR.item[ch] = spriteFrom(ITEM_DRAW[ch]);
SPR.shot.green = spriteFrom(drawOrb("#7dff9b", "rgba(20,160,60,0)"));
SPR.shot.cyan = spriteFrom(drawOrb("#7de8ff", "rgba(20,140,200,0)"));
SPR.shot.red = spriteFrom(drawOrb("#ff6b6b", "rgba(200,30,30,0)"));
SPR.shot.purple = spriteFrom(drawOrb("#d08bff", "rgba(120,30,200,0)"));
SPR.shot.player = spriteFrom(drawOrb("#a5f3fc", "rgba(40,120,255,0)"));
SPR.spark = spriteFrom(drawSpark);
SPR.bits = spriteFrom(drawBlood);

/* Each real virus from the timeline gets its own design, taken from its history.
   Viruses without an entry here use the generic green one above. */
function drawElkCloner(g, f) {       // 1982: an Apple II floppy disk with antlers
  g.strokeStyle = "#c8a36a"; g.lineWidth = 3; g.lineCap = "round";
  const tilt = f === 1 ? 3 : 0;
  for (const s of [-1, 1]) {
    const bx = 32 + s * 12;
    g.beginPath();
    g.moveTo(bx, 16); g.lineTo(bx + s * (8 + tilt), 4);
    g.moveTo(bx + s * 4, 10); g.lineTo(bx + s * 14, 10 - tilt);
    g.moveTo(bx + s * 6, 7); g.lineTo(bx + s * 4, 1);
    g.stroke();
  }
  rrect(g, 10, 14, 44, 42, 3, "#1b1f1a");
  g.strokeStyle = "#39ff6a"; g.lineWidth = 1.5; g.strokeRect(11.5, 15.5, 41, 39);
  g.fillStyle = "#d9f7d0"; g.fillRect(16, 18, 32, 8);
  g.fillStyle = "#135c26"; g.font = "bold 7px monospace"; g.fillText("ELK", 26, 25);
  circle(g, 32, 46, 6, "#39ff6a"); circle(g, 32, 46, 4, "#0a0c0a");
  g.fillStyle = "#0a0c0a"; g.fillRect(49, 30, 5, 5);                     // write-protect notch
  const eye = f === 2 ? "#eaffea" : "#39ff6a";                           // blocky Apple II pixels
  g.fillStyle = eye; g.fillRect(19, 30, 7, 7); g.fillRect(38, 30, 7, 7);
  g.fillStyle = "#000"; g.fillRect(22, 33, 3, 3); g.fillRect(39, 33, 3, 3);
  if (f === 2) { g.fillStyle = "#39ff6a"; g.fillRect(24, 38, 16, 3); }
  g.fillStyle = "#1b1f1a";
  g.fillRect(f === 1 ? 18 : 20, 56, 6, 7); g.fillRect(f === 1 ? 42 : 40, 56, 6, 7);
}
function drawBrain(g, f) {           // 1986: Brain, a creature with a real brain
  g.strokeStyle = "#c2587f"; g.lineWidth = 3; g.lineCap = "round";
  for (const s of [-1, 1]) {                                            // tentacles
    g.beginPath(); g.moveTo(32 + s * 6, 46);
    g.quadraticCurveTo(32 + s * (f === 1 ? 20 : 12), 54, 32 + s * 14, 63); g.stroke();
  }
  g.fillStyle = "#e47aa8"; g.fillRect(29, 44, 6, 19);                    // stem
  g.beginPath(); g.ellipse(24, 30, 15, 16, 0, 0, TAU); g.fillStyle = "#f49ac1"; g.fill();
  g.beginPath(); g.ellipse(40, 30, 15, 16, 0, 0, TAU); g.fill();
  g.strokeStyle = "#c2587f"; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(32, 15); g.lineTo(32, 44); g.stroke();       // the two halves
  for (const [x, y, r, a] of [[20, 20, 6, 0.4], [44, 20, 6, 2.2], [15, 32, 5, -0.9], [49, 32, 5, 3.6], [22, 42, 5, 2.8], [42, 42, 5, 0.2]]) {
    g.beginPath(); g.arc(x, y, r, a, a + Math.PI * 1.2); g.stroke();
  }
  const px = f === 1 ? 1.5 : 0;
  circle(g, 25, 32, 5.5, "#fff"); circle(g, 39, 32, 5.5, "#fff");
  circle(g, 25 + px, 33, 2.6, "#401024"); circle(g, 39 + px, 33, 2.6, "#401024");
  if (f === 2) {                                                         // thinking very hard
    g.strokeStyle = "#ffe14a"; g.lineWidth = 2;
    for (const [x1, y1, x2, y2] of [[8, 10, 3, 4], [56, 10, 61, 4], [4, 26, 0, 24], [60, 26, 64, 24]]) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
    circle(g, 32, 41, 3, "#401024");
  }
  g.fillStyle = "#8c2f57"; g.font = "bold 5px monospace"; g.fillText("(c)BRAIN", 20, 24);
}
function drawMichelangelo(g, f) {    // 1992: a marble sculpture that goes off on 6 March
  rrect(g, 20, 54, 24, 9, 1, "#d6d3cb");                                 // plinth
  g.fillStyle = "#b7b3a8"; g.fillRect(20, 54, 24, 2);
  const paints = ["#e63946", "#457b9d", "#f4a261", "#2a9d8f", "#9b5de5", "#ffd166"];
  g.strokeStyle = "#8d8a80"; g.lineWidth = 2.5; g.lineCap = "round";
  for (let i = 0; i < 6; i++) {                                          // paintbrush spikes
    const a = -Math.PI / 2 + (i - 2.5) * 0.55 + (f === 1 ? 0.08 : 0);
    g.beginPath(); g.moveTo(32 + Math.cos(a) * 15, 34 + Math.sin(a) * 15);
    g.lineTo(32 + Math.cos(a) * 25, 34 + Math.sin(a) * 25); g.stroke();
    circle(g, 32 + Math.cos(a) * 26, 34 + Math.sin(a) * 26, 3, paints[i]);
  }
  const grad = g.createRadialGradient(26, 26, 2, 32, 34, 18);
  grad.addColorStop(0, "#ffffff"); grad.addColorStop(0.6, "#e7e4dc"); grad.addColorStop(1, "#a9a69c");
  circle(g, 32, 36, 17, grad);
  g.strokeStyle = "rgba(120,115,105,.55)"; g.lineWidth = 1;              // marble veins
  g.beginPath(); g.moveTo(18, 30); g.bezierCurveTo(24, 36, 20, 42, 28, 50); g.stroke();
  g.beginPath(); g.moveTo(42, 22); g.bezierCurveTo(38, 30, 46, 34, 44, 46); g.stroke();
  for (let i = 0; i < 9; i++) {                                          // laurel wreath
    const a = Math.PI + i * (Math.PI / 8);
    g.save(); g.translate(32 + Math.cos(a) * 16, 36 + Math.sin(a) * 16); g.rotate(a + Math.PI / 2);
    g.beginPath(); g.ellipse(0, 0, 4, 2, 0, 0, TAU); g.fillStyle = i % 2 ? "#6b8e23" : "#556b2f"; g.fill(); g.restore();
  }
  const eye = f === 2 ? "#ff3b3b" : "#8d8a80";                           // blank statue eyes
  g.beginPath(); g.ellipse(26, 34, 3.5, 2.5, 0, 0, TAU); g.fillStyle = eye; g.fill();
  g.beginPath(); g.ellipse(38, 34, 3.5, 2.5, 0, 0, TAU); g.fill();
  g.fillStyle = "#fff"; g.fillRect(34, 40, 14, 13);                      // the calendar page
  g.fillStyle = "#e63946"; g.fillRect(34, 40, 14, 4);
  g.fillStyle = "#fff"; g.font = "bold 4px sans-serif"; g.fillText("MAR", 36, 43.5);
  g.fillStyle = "#111"; g.font = "bold 8px sans-serif"; g.fillText("6", 38.5, 52);
}
function drawCIH(g, f) {             // 1998: CIH / Chernobyl, which wiped the BIOS chip
  if (f !== 0) { circle(g, 32, 28, f === 2 ? 25 : 22, f === 2 ? "rgba(190,242,100,.55)" : "rgba(190,242,100,.3)"); }
  g.strokeStyle = "#9aa3ad"; g.lineWidth = 2;
  for (let i = 0; i < 4; i++) {                                          // chip pins as legs
    const x = 20 + i * 8, k = (i + f) % 2 ? 2 : 0;
    g.beginPath(); g.moveTo(x, 50); g.lineTo(x - 2, 58 + k); g.lineTo(x - 3, 63); g.stroke();
  }
  rrect(g, 14, 42, 36, 10, 2, "#111318");
  g.fillStyle = "#e5e7eb"; g.font = "bold 7px monospace"; g.fillText("BIOS", 24, 50);
  circle(g, 32, 26, 17, "#facc15");
  g.strokeStyle = "#111"; g.lineWidth = 1.5; g.beginPath(); g.arc(32, 26, 17, 0, TAU); g.stroke();
  g.fillStyle = "#111";                                                  // radiation trefoil
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + i * TAU / 3;
    g.beginPath(); g.moveTo(32, 30); g.arc(32, 30, 10, a - 0.5, a + 0.5); g.closePath(); g.fill();
  }
  circle(g, 32, 30, 3, "#facc15"); circle(g, 32, 30, 2, "#111");
  g.fillStyle = f === 2 ? "#ff2d2d" : "#b91c1c";                         // eyes, in the gaps
  g.beginPath(); g.moveTo(21, 20); g.lineTo(28, 22); g.lineTo(21, 24); g.fill();
  g.beginPath(); g.moveTo(43, 20); g.lineTo(36, 22); g.lineTo(43, 24); g.fill();
}
function drawMelissa(g, f) {         // 1999: a Word document that mails itself to 50 people
  const flap = f === 1 ? -4 : 2;
  for (const s of [-1, 1]) {                                             // envelope wings
    const x = s < 0 ? 1 : 49;
    g.save(); g.translate(x + 7, 30); g.rotate(s * (f === 1 ? -0.35 : 0.15));
    g.fillStyle = "#e2e8f0"; g.fillRect(-7, -5 + flap, 14, 10);
    g.strokeStyle = "#64748b"; g.lineWidth = 1;
    g.strokeRect(-6.5, -4.5 + flap, 13, 9);
    g.beginPath(); g.moveTo(-6.5, -4.5 + flap); g.lineTo(0, 1 + flap); g.lineTo(6.5, -4.5 + flap); g.stroke();
    g.restore();
  }
  g.fillStyle = "#f8fafc"; g.beginPath();
  g.moveTo(16, 10); g.lineTo(40, 10); g.lineTo(48, 18); g.lineTo(48, 54); g.lineTo(16, 54); g.closePath(); g.fill();
  g.fillStyle = "#cbd5e1"; g.beginPath(); g.moveTo(40, 10); g.lineTo(40, 18); g.lineTo(48, 18); g.fill();
  g.fillStyle = "#2b579a"; g.fillRect(16, 10, 16, 14);
  g.fillStyle = "#fff"; g.font = "bold 12px sans-serif"; g.fillText("W", 18, 22);
  g.fillStyle = "#94a3b8";
  for (let y = 40; y < 52; y += 4) g.fillRect(20, y, 24 - (y % 8), 2);
  g.fillStyle = "#1e293b";
  circle(g, 26, 31, 2.5, "#1e293b"); circle(g, 38, 31, 2.5, "#1e293b");
  g.fillRect(21, 25, 8, 1.5); g.fillRect(35, 25, 8, 1.5);
  if (f === 2) { g.fillStyle = "#1e293b"; g.fillRect(28, 35, 8, 4); g.fillStyle = "#2b579a"; g.font = "bold 7px sans-serif"; g.fillText("@", 29, 39); }
  g.strokeStyle = "#2b579a"; g.lineWidth = 2;                            // { } macro legs
  g.beginPath(); g.moveTo(24, 54); g.lineTo(f === 1 ? 20 : 22, 63); g.moveTo(40, 54); g.lineTo(f === 1 ? 44 : 42, 63); g.stroke();
}
function drawEnvelope(g) {
  g.fillStyle = "#f8fafc"; g.fillRect(14, 20, 36, 24);
  g.strokeStyle = "#2b579a"; g.lineWidth = 3; g.strokeRect(15.5, 21.5, 33, 21);
  g.beginPath(); g.moveTo(15, 21); g.lineTo(32, 35); g.lineTo(49, 21); g.stroke();
}
const VARIANTS = {
  "Elk Cloner":      { draw: drawElkCloner,    shot: "green",  corpse: ["#1b1f1a", "#39ff6a", "#c8a36a"] },
  "Brain":           { draw: drawBrain,        shot: "pink",   corpse: ["#f49ac1", "#c2587f", "#fff"] },
  "Michelangelo":    { draw: drawMichelangelo, shot: "paint",  corpse: ["#e7e4dc", "#e63946", "#457b9d", "#6b8e23"] },
  "CIH (Chernobyl)": { draw: drawCIH,          shot: "lime",   corpse: ["#facc15", "#111318", "#bef264"] },
  "Melissa":         { draw: drawMelissa,      shot: "mail",   corpse: ["#f8fafc", "#2b579a", "#94a3b8"] }
};
SPR.shot.void = spriteFrom(drawOrb("#e5e7eb", "rgba(30,41,59,0)"));
SPR.shot.pink = spriteFrom(drawOrb("#ff9cc8", "rgba(220,60,140,0)"));
SPR.shot.paint = spriteFrom(drawOrb("#ffd166", "rgba(230,57,70,0)"));
SPR.shot.lime = spriteFrom(drawOrb("#d9f99d", "rgba(132,204,22,0)"));
SPR.shot.mail = spriteFrom(drawEnvelope);
SPR.variant = {};
for (const [name, v] of Object.entries(VARIANTS)) {
  SPR.variant[name] = [0, 1, 2].map(f => spriteFrom(g => v.draw(g, f)));
  SPR.variant[name].corpse = spriteFrom(drawCorpse(v.corpse));
}
const spritesFor = e => SPR.variant[e.hist.name] || SPR.enemy[e.ch];

const WEAPONS = [
  { key: "scanner", ammo: null, cool: 0.38, pellets: 1, spread: 0.012, dmg: [10, 18], sound: "scanner" },
  { key: "filter", ammo: "sig", cool: 0.85, pellets: 7, spread: 0.075, dmg: [6, 12], sound: "filter" },
  { key: "cannon", ammo: "cells", cool: 0.11, projectile: true, dmg: [16, 24], speed: 16, sound: "cannon" }
];
const AMMO_MAX = { sig: 50, cells: 300 };

/* ================================================================== level */
const screen = $("fw-screen"), sctx = screen.getContext("2d");
const view = makeCanvas(W, H), vctx = view.getContext("2d", { willReadFrequently: true });
const frame = vctx.createImageData(W, H);
const pix = new Uint32Array(frame.data.buffer);
const zbuf = new Float32Array(W);

let levelIndex = 0, map = [], mapW = 0, mapH = 0, doors = new Map(), seen = null, look = null, vulns = [];
let mode = "campaign", survival = null;
let enemies = [], items = [], shots = [], puffs = [];
let player = null, levelStart = null, stats = null, flow = null, flowTimer = 0, flowTile = -1;
let state = "menu", showMap = false, messages = [], screenFlash = { color: "", t: 0 }, popups = [];
let progress = load(PROGRESS_KEY, { unlocked: 1, best: {} });
let intel = new Set(load(INTEL_KEY, []));
let removed = new Set(load(REMOVED_KEY, []));
let gm = load(GM_KEY, false) === true;
const identified = new Set();            // kinds scanned this session: the scanner knows their signature
let scan = { e: null, t: 0 }, mail = null, quiz = null;
const SCAN_TIME = 0.9;
let mailDeck = [];
function nextEmail() {
  if (!mailDeck.length) mailDeck = FW_EMAILS.map((m, i) => i).sort(() => Math.random() - 0.5);
  return FW_EMAILS[mailDeck.pop()];
}
const shownThisSession = new Set();

function defaultLoadout(i) {
  return {
    hp: 100, armor: 0,
    weapons: [true, i >= 1, i >= 2],
    ammo: { sig: i >= 1 ? 16 : 0, cells: i >= 2 ? 60 : 0 },
    cur: i >= 2 ? 2 : i >= 1 ? 1 : 0
  };
}
function snapshot(p) {
  return { hp: p.hp, armor: p.armor, weapons: p.weapons.slice(), ammo: { ...p.ammo }, cur: p.cur };
}

function loadLevel(i, loadout) {
  levelIndex = i; mode = "campaign"; lookIndex = i;
  loadMap(FW_LEVELS[i], sectorLook(i), loadout);
}
function loadMap(L, lookSet, loadout) {
  look = lookSet;
  map = L.map.map(r => r.split(""));
  mapH = map.length; mapW = map[0].length;
  doors = new Map(); enemies = []; items = []; shots = []; puffs = []; messages = []; popups = [];
  seen = new Uint8Array(mapW * mapH);
  levelStart = snapshot(loadout);
  player = Object.assign({ x: 1.5, y: 1.5, a: 0, keys: {}, cool: 0, fireT: 0, bob: 0, hurtT: 0, grinT: 0, look: 0, lookT: 0, moving: false,
                           hits: [], backup: false, dmgMul: 1, coolMul: 1 }, snapshot(loadout));
  vulns = [];
  for (let y = 0; y < mapH; y++) {
    for (let x = 0; x < mapW; x++) {
      const c = map[y][x];
      if ("DRBY".includes(c)) doors.set(y * mapW + x, { x, y, open: 0, state: 0, timer: 0, lock: c === "D" ? null : c });
      else if (c === "P") { player.x = x + 0.5; player.y = y + 0.5; map[y][x] = "."; }
      else if (c === "U") vulns.push({ x, y, t: 3, told: false });
      else if (c === "n") { for (const [ox, oy] of [[0, -0.25], [-0.25, 0.2], [0.25, 0.2]]) spawnEnemy(c, x + 0.5 + ox, y + 0.5 + oy); map[y][x] = "."; }
      else if (ENEMY[c]) { spawnEnemy(c, x + 0.5, y + 0.5); map[y][x] = "."; }
      else if (ITEM_DRAW[c]) { items.push({ ch: c, x: x + 0.5, y: y + 0.5, taken: false }); map[y][x] = "."; }
    }
  }
  player.a = facingOpen(player.x, player.y);
  stats = { kills: 0, total: enemies.length, items: 0, itemTotal: items.length, time: 0,
            phishOk: 0, phishTotal: map.reduce((n, r) => n + r.filter(c => c === "M").length, 0), quizOk: 0, quizTotal: 0,
            patched: 0, patchTotal: vulns.length };
  scan = { e: null, t: 0 };
  flow = null; flowTile = -1;
}
function facingOpen(x, y) {           // start the player looking down the longest corridor
  let best = 0, bestLen = -1;
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2; let len = 0;
    while (len < 20 && !solid(Math.floor(x + Math.cos(a) * (len + 1)), Math.floor(y + Math.sin(a) * (len + 1)))) len++;
    if (len > bestLen) { bestLen = len; best = a; }
  }
  return best;
}
/* each monster is a real piece of malware from FW_HISTORY of the same kind;
   the boss is always the most notorious rootkit on the list */
function pickSpecimen(def) {
  const pool = FW_HISTORY.filter(h => h.kind === def.key);
  if (def.specimen) return FW_HISTORY.find(h => h.name === def.specimen) || pool[0];
  return pool[Math.floor(Math.random() * pool.length)];
}
function spawnEnemy(ch, x, y, child = false) {
  const def = ENEMY[ch];
  const e = { ch, def, x, y, hp: def.hp * D().hp, hpScale: D().hp, hist: pickSpecimen(def), awake: false, cd: rand(0.5, 1.5), t: 0, attackT: 0, pain: 0, flash: 0, dead: false, child, replicated: false, summonT: 6, disguised: ch === "t" };
  enemies.push(e);
  return e;
}

/* ============================================================ difficulty */
/* Easy, medium and hard scale the monsters and the supplies; the maps stay
   the same. GM mode still ignores damage at every level. */
const DIFFICULTY = {
  easy:   { dmg: 0.5, hp: 0.7, speed: 0.85, cool: 1.4,  heal: 1.5 },
  normal: { dmg: 1,   hp: 1,   speed: 1,    cool: 1,    heal: 1 },
  hard:   { dmg: 1.5, hp: 1.3, speed: 1.15, cool: 0.75, heal: 0.7 }
};
let difficulty = load("firewall3d.difficulty", "normal");
if (!DIFFICULTY[difficulty]) difficulty = "normal";
const D = () => DIFFICULTY[difficulty];
function setDifficulty(d) {
  if (!DIFFICULTY[d] || d === difficulty) return;
  const k = DIFFICULTY[d].hp / D().hp;
  for (const e of enemies) if (!e.dead) { e.hp *= k; e.hpScale = (e.hpScale || 1) * k; }   // monsters already out there change too
  difficulty = d; save("firewall3d.difficulty", d);
  if (player && state !== "menu") say(T("diffNow", { d: T("d_" + d).split("|")[0] }), "warn");
}
function difficultyChips() {
  const row = document.createElement("div"); row.className = "fw-style-chips mh-diff";
  for (const d of Object.keys(DIFFICULTY)) {
    const [name, desc] = T("d_" + d).split("|"), b = document.createElement("button");
    b.className = "btn fw-chip" + (d === difficulty ? " on" : "");
    b.textContent = name; b.title = desc;
    b.setAttribute("aria-pressed", String(d === difficulty));
    b.onclick = () => { setDifficulty(d); showOverlay(); };
    row.append(b);
  }
  const note = document.createElement("p"); note.className = "muted mh-diff-note";
  note.textContent = T("d_" + difficulty).split("|")[1];
  const box = document.createElement("div"); box.append(row, note);
  return box;
}

/* ================================================================== rules */
const isDoor = c => c === "D" || c === "R" || c === "B" || c === "Y";
function tile(x, y) { return x < 0 || y < 0 || x >= mapW || y >= mapH ? "#" : map[y][x]; }
function door(x, y) { return doors.get(y * mapW + x); }
function solid(x, y) {
  const c = tile(x, y);
  if (c === ".") return false;
  if (isDoor(c)) return door(x, y).open < 0.9;
  return true;
}
function blocked(x, y, r) {
  return solid(Math.floor(x - r), Math.floor(y - r)) || solid(Math.floor(x + r), Math.floor(y - r)) ||
         solid(Math.floor(x - r), Math.floor(y + r)) || solid(Math.floor(x + r), Math.floor(y + r));
}
function hitsBody(self, x, y, r) {
  if (self !== player && Math.hypot(player.x - x, player.y - y) < r + 0.25) return true;
  for (const e of enemies) {
    if (e === self || e.dead) continue;
    const d = Math.hypot(e.x - x, e.y - y);
    if (d < r + e.def.radius * 0.8 && d < Math.hypot(e.x - self.x, e.y - self.y)) return true;   // may always move apart
  }
  return false;
}
function move(b, dx, dy, r) {
  if (!blocked(b.x + dx, b.y, r) && !hitsBody(b, b.x + dx, b.y, r)) b.x += dx;
  if (!blocked(b.x, b.y + dy, r) && !hitsBody(b, b.x, b.y + dy, r)) b.y += dy;
}
function lineOfSight(ax, ay, bx, by) {
  const d = Math.hypot(bx - ax, by - ay), steps = Math.ceil(d / 0.2);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (solid(Math.floor(ax + (bx - ax) * t), Math.floor(ay + (by - ay) * t))) return false;
  }
  return true;
}
/* distance along a ray to the first wall, doors included */
/* An opening door either slides to the left (original) or parts from the
   centre (split). Returns -1 where the gap is, else the texture coordinate. */
function doorU(wx, open, split) {
  if (!split) return wx < open ? -1 : wx - open;
  const half = open / 2;
  if (Math.abs(wx - 0.5) < half) return -1;
  return wx < 0.5 ? wx + half : wx - half;
}
function castRay(x, y, dx, dy) {
  let mx = Math.floor(x), my = Math.floor(y);
  const ddx = Math.abs(1 / dx), ddy = Math.abs(1 / dy);
  const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
  let sdx = (dx < 0 ? x - mx : mx + 1 - x) * ddx, sdy = (dy < 0 ? y - my : my + 1 - y) * ddy;
  for (let i = 0; i < 64; i++) {
    let side;
    if (sdx < sdy) { sdx += ddx; mx += sx; side = 0; } else { sdy += ddy; my += sy; side = 1; }
    const c = tile(mx, my);
    if (c === ".") continue;
    const dist = side === 0 ? sdx - ddx : sdy - ddy;
    if (isDoor(c)) {
      let wx = side === 0 ? y + dist * dy : x + dist * dx; wx -= Math.floor(wx);
      if (doorU(wx, door(mx, my).open, look.splitDoors) < 0) continue;
    }
    return { dist, mx, my, c };
  }
  return { dist: 64, mx, my, c: "#" };
}

/* kind colours the line in the threat log: info, good, warn, threat, or a
   threat family such as "spreading" */
let liveRegion = null;                       // screen readers hear the threat log too
function say(text, kind = "info") {
  messages.push({ text, kind, t: 4, at: stats ? stats.time : 0 });
  if (!liveRegion && typeof document !== "undefined" && document.getElementById("fw-stage")) {
    liveRegion = document.createElement("p"); liveRegion.className = "mh-sr"; liveRegion.setAttribute("aria-live", "polite");
    document.getElementById("fw-stage").append(liveRegion);
  }
  if (liveRegion) liveRegion.textContent = text;
  if (messages.length > 4) messages.shift();
}
function flash(color, t) { screenFlash = { color, t }; }

function tryOpen(d) {
  if (d.lock && !d.unlocked) {
    const key = { R: "k", B: "b", Y: "y" }[d.lock];
    if (!player.keys[key]) {
      say(T("needKey", { c: T({ R: "red", B: "blue", Y: "yellow" }[d.lock]) }), "warn");
      Sound.play("denied");
      return;
    }
    d.unlocked = true;
  }
  if (d.state === 0 || d.state === 3) { d.state = 1; Sound.play("door"); }
}
function use() {
  const dx = Math.cos(player.a), dy = Math.sin(player.a);
  const hit = castRay(player.x, player.y, dx, dy);
  if (hit.dist > 1.6) return;
  if (isDoor(hit.c)) tryOpen(door(hit.mx, hit.my));
  else if (hit.c === "M") openMail(hit.mx, hit.my);
  else if (hit.c === "U") {
    map[hit.my][hit.mx] = "Q"; stats.patched++;
    say(T("patched"), "good"); Sound.play("weapon"); flash("rgba(74,222,128,.25)", 0.2); player.grinT = 1.2;
  }
  else if (hit.c === "X") {
    if (enemies.some(e => e.def.boss && !e.dead)) { say(T("exitLocked", { n: enemies.find(e => e.def.boss && !e.dead).hist.name }), "warn"); Sound.play("denied"); return; }
    finishLevel();
  }
}
/* an unpatched vulnerability lets a worm in every few seconds while you are near */
function updateVulns(dt) {
  const alive = enemies.filter(e => !e.dead).length;
  for (const v of vulns) {
    if (map[v.y][v.x] !== "U") continue;
    if (Math.hypot(v.x + 0.5 - player.x, v.y + 0.5 - player.y) > 11) continue;
    v.t -= dt;
    if (v.t > 0 || alive >= 40) continue;
    v.t = 9;
    const out = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [v.x + dx, v.y + dy]).filter(([x, y]) => tile(x, y) === ".")
      .sort((a, b) => Math.hypot(a[0] - player.x, a[1] - player.y) - Math.hypot(b[0] - player.x, b[1] - player.y));
    if (!out.length || blocked(out[0][0] + 0.5, out[0][1] + 0.5, 0.3) || hitsBody({}, out[0][0] + 0.5, out[0][1] + 0.5, 0.3)) continue;
    const w = spawnEnemy("w", out[0][0] + 0.5, out[0][1] + 0.5, true);
    w.awake = true; stats.total++;
    if (!v.told) { v.told = true; say(T("vulnOpen"), "threat"); }
  }
}
function updateDoors(dt) {
  for (const d of doors.values()) {
    if (d.state === 1) { d.open += dt * 1.8; if (d.open >= 1) { d.open = 1; d.state = 2; d.timer = 4; } }
    else if (d.state === 2) {
      d.timer -= dt;
      if (d.timer <= 0) {
        const busy = [player, ...enemies.filter(e => !e.dead)].some(b => Math.floor(b.x) === d.x && Math.floor(b.y) === d.y);
        if (busy) d.timer = 1; else { d.state = 3; Sound.play("door"); }
      }
    } else if (d.state === 3) {
      const busy = [player, ...enemies.filter(e => !e.dead)].some(b => Math.abs(b.x - d.x - 0.5) < 0.9 && Math.abs(b.y - d.y - 0.5) < 0.9);
      if (busy) d.state = 1;
      else { d.open -= dt * 1.8; if (d.open <= 0) { d.open = 0; d.state = 0; } }
    }
  }
}

/* --- player */
const keys = new Set();
let mouseDown = false, touch = { mx: 0, my: 0, turn: 0, fire: false };
function updatePlayer(dt) {
  const p = player;
  let turn = 0, fwd = 0, side = 0;
  if (keys.has("ArrowLeft")) turn -= 1;
  if (keys.has("ArrowRight")) turn += 1;
  if (keys.has("KeyW") || keys.has("ArrowUp")) fwd += 1;
  if (keys.has("KeyS") || keys.has("ArrowDown")) fwd -= 1;
  if (keys.has("KeyA")) side -= 1;
  if (keys.has("KeyD")) side += 1;
  fwd += -touch.my; side += touch.mx;
  p.a += turn * 2.6 * dt + touch.turn; touch.turn = 0;
  const run = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 1.6 : 1;
  const len = Math.hypot(fwd, side);
  if (len > 1) { fwd /= len; side /= len; }
  const speed = 3.3 * run * dt, ca = Math.cos(p.a), sa = Math.sin(p.a);
  const dx = (ca * fwd - sa * side) * speed, dy = (sa * fwd + ca * side) * speed;
  move(p, dx, dy, 0.22);
  p.moving = len > 0.1;
  if (p.moving) p.bob += dt * 9 * run;

  p.cool -= dt; p.fireT -= dt; p.hurtT -= dt; p.grinT -= dt; p.lookT -= dt;
  if (p.lookT <= 0) { p.look = Math.floor(Math.random() * 3) - 1; p.lookT = rand(0.8, 2); }
  if (keys.has("Space") || keys.has("ControlLeft") || keys.has("ControlRight") || mouseDown || touch.fire) fire();

  for (const it of items) {
    if (!it.taken && Math.hypot(it.x - p.x, it.y - p.y) < 0.55) take(it);
  }
}
function take(it) {
  const p = player; let ok = true, snd = "pickup";
  switch (it.ch) {
    case "h": ok = p.hp < 100; if (ok) p.hp = Math.min(100, p.hp + Math.round(15 * D().heal)); break;
    case "H": ok = p.hp < 100; if (ok) p.hp = Math.min(100, p.hp + Math.round(50 * D().heal)); break;
    case "f": ok = p.armor < 200; if (ok) p.armor = Math.min(200, p.armor + 100); break;
    case "a": ok = p.ammo.sig < AMMO_MAX.sig; if (ok) p.ammo.sig = Math.min(AMMO_MAX.sig, p.ammo.sig + 8); break;
    case "c": ok = p.ammo.cells < AMMO_MAX.cells; if (ok) p.ammo.cells = Math.min(AMMO_MAX.cells, p.ammo.cells + 40); break;
    case "g": case "p": {
      const w = it.ch === "g" ? 1 : 2, fresh = !p.weapons[w];
      p.weapons[w] = true;
      if (w === 1) p.ammo.sig = Math.min(AMMO_MAX.sig, p.ammo.sig + 12);
      else p.ammo.cells = Math.min(AMMO_MAX.cells, p.ammo.cells + 40);
      if (fresh) { p.cur = w; p.grinT = 1.5; }
      snd = "weapon";
      break;
    }
    case "z": ok = !p.backup; if (ok) p.backup = true; snd = "key"; break;
    default: p.keys[it.ch] = true; snd = "key";
  }
  if (!ok) return;
  it.taken = true; stats.items++;
  say(T("p_" + it.ch)); Sound.play(snd); flash("rgba(250,204,21,.22)", 0.15);
}
function hasAmmo(w) { const def = WEAPONS[w]; return !def.ammo || player.ammo[def.ammo] > 0; }
function selectWeapon(w) {
  if (!player || !player.weapons[w] || player.cur === w) return;
  if (!hasAmmo(w)) { say(T("noAmmo"), "warn"); return; }
  player.cur = w; player.cool = Math.max(player.cool, 0.2); Sound.play("click");
}
function cycleWeapon(dir) {
  for (let i = 1; i <= 3; i++) {
    const w = (player.cur + dir * i + 3) % 3;
    if (player.weapons[w] && hasAmmo(w)) { selectWeapon(w); return; }
  }
}
function fire() {
  const p = player;
  if (p.cool > 0) return;
  const def = WEAPONS[p.cur];
  if (!hasAmmo(p.cur)) {
    say(T("noAmmo"), "warn");
    for (let w = 2; w >= 0; w--) if (p.weapons[w] && hasAmmo(w)) { p.cur = w; break; }
    p.cool = 0.3; return;
  }
  if (def.ammo) p.ammo[def.ammo]--;
  p.cool = def.cool * p.coolMul; p.fireT = 0.12;
  Sound.play(def.sound);
  alertNearby(p.x, p.y);
  if (def.projectile) {
    const a = p.a + rand(-0.015, 0.015);
    shots.push({ x: p.x + Math.cos(a) * 0.35, y: p.y + Math.sin(a) * 0.35, vx: Math.cos(a) * def.speed, vy: Math.sin(a) * def.speed, dmg: rand(...def.dmg) * p.dmgMul, mine: true, spr: SPR.shot.player, life: 3 });
    return;
  }
  for (let i = 0; i < def.pellets; i++) hitscan(p.a + rand(-def.spread, def.spread), rand(...def.dmg) * p.dmgMul);
}
function hitscan(a, dmg) {
  const dx = Math.cos(a), dy = Math.sin(a), p = player;
  const wall = castRay(p.x, p.y, dx, dy).dist;
  let best = null, bestAlong = wall;
  for (const e of enemies) {
    if (e.dead) continue;
    const vx = e.x - p.x, vy = e.y - p.y, along = vx * dx + vy * dy;
    if (along <= 0 || along >= bestAlong) continue;
    if (Math.abs(vx * dy - vy * dx) < e.def.radius) { best = e; bestAlong = along; }
  }
  const d = best ? bestAlong - 0.1 : wall - 0.05;
  puffs.push({ x: p.x + dx * d, y: p.y + dy * d, t: 0.18, spr: best ? SPR.bits : SPR.spark, z: best ? best.def.z + 0.25 : 0.3 });
  if (best) hurtEnemy(best, player.cur === 0 && identified.has(best.def.key) ? dmg * 1.5 : dmg);
}
function alertNearby(x, y) {
  for (const e of enemies) {
    if (e.dead || e.awake) continue;
    const d = Math.hypot(e.x - x, e.y - y);
    if (d < 5 || (d < 12 && lineOfSight(e.x, e.y, x, y))) wake(e);
  }
}
function wake(e) { e.awake = true; }
/* the monster under the crosshair, if any, within scanning range */
function crosshairTarget() {
  const p = player, dx = Math.cos(p.a), dy = Math.sin(p.a);
  const wall = castRay(p.x, p.y, dx, dy).dist;
  let best = null, bestAlong = Math.min(wall, 14);
  for (const e of enemies) {
    if (e.dead || e.disguised) continue;
    const vx = e.x - p.x, vy = e.y - p.y, along = vx * dx + vy * dy;
    if (along > 0 && along < bestAlong && Math.abs(vx * dy - vy * dx) < e.def.radius) { best = e; bestAlong = along; }
  }
  return best;
}
function updateScan(dt) {
  const e = crosshairTarget();
  if (!e || identified.has(e.def.key)) { scan = { e: null, t: 0 }; return; }
  if (scan.e !== e) scan = { e, t: 0 };
  scan.t += dt;
  if (scan.t >= SCAN_TIME) {
    identified.add(e.def.key);
    scan = { e: null, t: 0 };
    say(T("identified", { n: THREATS[e.def.key][lang][0] }), (FW_THEME.threats[e.def.key] || {}).family || "info");
    Sound.play("key");
    meetThreat(e.def.key, e);
  }
}
function hurtEnemy(e, dmg) {
  if (e.def.splits && !e.dead) {                       // ILOVEYOU sheds love letters as it is hurt
    e.nextSplit = e.nextSplit ?? 0.75;
    const max = e.def.hp * (e.hpScale || 1);
    if (e.hp - dmg > 0 && e.hp - dmg < max * e.nextSplit) {
      e.nextSplit -= 0.25;
      let n = 0;
      for (let k = 0; k < 2; k++) {
        const spot = freeSpotNear(e.x, e.y);
        if (spot) { const c = spawnEnemy("w", spot[0], spot[1], true); c.hist = e.hist; c.awake = true; stats.total++; n++; }
      }
      if (n) say(T("split"), "threat");
    }
  }
  if (e.def.swarm) for (const o of enemies) if (o.def.swarm && !o.dead && Math.hypot(o.x - e.x, o.y - e.y) < 10) wake(o);
  e.hp -= dmg; e.flash = 0.1;
  if (e.disguised) reveal(e);
  wake(e);
  if (!e.def.boss && Math.random() < 0.35) e.pain = 0.22;
  if (e.hp <= 0) {
    e.dead = true; stats.kills++;
    comicPop("comicHit", SW / 2 + rand(-120, 120), VIEW_H / 2 + rand(-90, 30), ["#facc15", "#f472b6", "#38bdf8", "#4ade80"][Math.floor(Math.random() * 4)]);
    say(T("removedMsg", { n: e.hist.name, y: e.hist.year }), "good");
    if (!removed.has(e.hist.name)) { removed.add(e.hist.name); save(REMOVED_KEY, [...removed]); }
    if (mode === "survival") survival.score += e.def.boss ? 200 : 10;
    if (e.def.boss) { Sound.play("bossDie"); if (mode === "campaign") say(T("bossDown", { n: e.hist.name }), "good"); flash("rgba(255,255,255,.5)", 0.5); }
    else Sound.play("die");
  }
}
function reveal(e) {
  e.disguised = false; e.awake = true; e.cd = 0.6;
  say(T("reveal"), "threat"); Sound.play("reveal");
}
function hurtPlayer(amount, src) {
  const p = player;
  if (p.hp <= 0) return;
  if (gm) {                                  // game master: nothing gets through
    if (src && src.x != null) p.hits.push({ a: Math.atan2(src.y - p.y, src.x - p.x), t: 0.5 });
    flash("rgba(250,204,21,.18)", 0.1);
    return;
  }
  amount = Math.max(1, Math.round(amount * D().dmg));
  if (p.armor > 0) { const soak = Math.min(p.armor, Math.floor(amount / 2)); p.armor -= soak; amount -= soak; }
  p.hp -= amount; p.hurtT = 0.4;
  comicPop("comicHurt", rand(110, SW - 110), rand(70, VIEW_H - 120), "#ef4444");
  flash("rgba(220,30,30,.35)", 0.2);
  Sound.play("hurt");
  if (src && src.x != null) p.hits.push({ a: Math.atan2(src.y - p.y, src.x - p.x), t: 0.9 });
  if (src && src.def.steals && !p.backup) {
    const taken = Math.min(p.ammo.sig, 4) + Math.min(p.ammo.cells, 15);
    p.ammo.sig = Math.max(0, p.ammo.sig - 4); p.ammo.cells = Math.max(0, p.ammo.cells - 15);
    if (taken) say(T("ransom"), "threat");
  }
  if (src && src.def.wipes && !p.backup && p.armor > 0) { p.armor = 0; say(T("wiped"), "threat"); }
  if (src && src.def.popups && popups.length < 4) {
    const lines = T("popups");
    popups.push({ x: rand(40, SW - 300), y: rand(30, VIEW_H - 170), text: lines[Math.floor(Math.random() * lines.length)], t: 4, hue: Math.floor(rand(0, 360)) });
  }
  if (p.hp <= 0) { p.hp = 0; die(); }
}

/* --- monsters: a breadth-first distance map from the player steers them round corners */
function buildFlow() {
  const tx = Math.floor(player.x), ty = Math.floor(player.y), start = ty * mapW + tx;
  flow = new Int16Array(mapW * mapH).fill(-1);
  flow[start] = 0;
  const q = [start];
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % mapW, y = (i - x) / mapW;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, c = tile(nx, ny), n = ny * mapW + nx;
      if (flow[n] !== -1) continue;
      if (c !== "." && !(isDoor(c) && (!door(nx, ny).lock || door(nx, ny).unlocked))) continue;
      flow[n] = flow[i] + 1; q.push(n);
    }
  }
  flowTile = start;
}
function updateEnemies(dt) {
  flowTimer -= dt;
  const pt = Math.floor(player.y) * mapW + Math.floor(player.x);
  if (!flow || pt !== flowTile || flowTimer <= 0) { buildFlow(); flowTimer = 0.5; }
  const alive = enemies.filter(e => !e.dead).length;

  for (const e of enemies) {
    if (e.dead) continue;
    const def = e.def;
    e.t += dt; e.cd -= dt; e.flash -= dt; e.pain -= dt; e.attackT -= dt;
    const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy);
    const los = d < 18 && lineOfSight(e.x, e.y, player.x, player.y);

    if (e.disguised) { if (d < 3 || (e.awake && d < 5)) reveal(e); else continue; }
    if (!e.awake) { if (los && d < 14) { wake(e); Sound.play("wake"); } else continue; }
    if (e.pain > 0) continue;

    // a keylogger that can see you tells everything nearby where you are
    if (def.reports && los) {
      e.reportT = (e.reportT ?? 0.5) - dt;
      if (e.reportT <= 0) {
        e.reportT = 3;
        let told = 0;
        for (const o of enemies) if (o !== e && !o.dead && !o.awake && Math.hypot(o.x - e.x, o.y - e.y) < 14) { wake(o); told++; }
        if (told) { say(T("reported"), "threat"); Sound.play("wake"); }
      }
    }

    // attack
    if (def.melee) {
      if (d < def.range + 0.25 && e.cd <= 0) { e.cd = def.cool * D().cool; e.attackT = 0.3; Sound.play("bite"); hurtPlayer(rand(...def.dmg), e); }
    } else if (los && d < def.range && e.cd <= 0) {
      e.cd = def.cool * D().cool * rand(0.7, 1.3); e.attackT = 0.35;
      const base = Math.atan2(dy, dx), n = def.spread || 1;
      for (let i = 0; i < n; i++) {
        const a = base + (n > 1 ? (i - (n - 1) / 2) * 0.16 : rand(-0.06, 0.06));
        shots.push({ x: e.x + Math.cos(a) * def.radius, y: e.y + Math.sin(a) * def.radius, vx: Math.cos(a) * def.shotSpeed, vy: Math.sin(a) * def.shotSpeed, dmg: rand(...def.dmg), mine: false, spr: SPR.shot[(VARIANTS[e.hist.name] || def).shot], src: e, life: 5, z: def.z + (def.boss ? 0.4 : 0.2) });
      }
      Sound.play("enemyShot");
    }
    if (e.attackT > 0.15 && !def.melee) continue;          // stand still while shooting

    // movement: straight at the player when close and visible, otherwise downhill on the flow map
    let tx, ty;
    const want = def.melee ? 0.6 : (los ? def.keep : 0);
    if (d > want) {
      if (los && d < 4) { tx = player.x; ty = player.y; }
      else {
        const ex = Math.floor(e.x), ey = Math.floor(e.y), here = flow[ey * mapW + ex];
        let best = here, bx = ex, by = ey;
        for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const v = flow[(ey + oy) * mapW + ex + ox];
          if (v >= 0 && (best < 0 || v < best)) { best = v; bx = ex + ox; by = ey + oy; }
        }
        if (bx === ex && by === ey) { tx = player.x; ty = player.y; }
        else {
          const c = tile(bx, by);
          if (isDoor(c) && door(bx, by).open < 0.9) tryDoorFor(door(bx, by));
          tx = bx + 0.5; ty = by + 0.5;
        }
      }
      const mdx = tx - e.x, mdy = ty - e.y, ml = Math.hypot(mdx, mdy) || 1;
      const sp = def.speed * D().speed * dt;
      move(e, mdx / ml * sp, mdy / ml * sp, def.radius * 0.8);
    }

    // worms copy themselves; the rootkit spawns hidden processes
    if (e.ch === "w" && !e.child && !e.replicated && e.t > 7 && alive < 40) {
      e.replicated = true;
      const spot = freeSpotNear(e.x, e.y);
      if (spot) { const c = spawnEnemy("w", spot[0], spot[1], true); c.awake = true; stats.total++; say(T("wormCopy"), "threat"); }
    }
    if (def.ransomNote && los) {
      e.noteT = (e.noteT ?? 6) - dt;
      if (e.noteT <= 0) {
        e.noteT = 14;
        if (player.backup) say(T("backupSaved"), "good");
        else if (!gm && !popups.some(w => w.ransom)) { popups.push({ ransom: true, t: 3.5 }); Sound.play("reveal"); }
      }
    }
    if (def.summons) {
      e.summonT -= dt;
      if (e.summonT <= 0 && alive < 30) {
        e.summonT = 10;
        let n = 0;
        for (let k = 0; k < 2; k++) {
          const spot = freeSpotNear(e.x, e.y);
          if (spot) { const c = spawnEnemy(k ? "s" : "v", spot[0], spot[1], true); c.awake = true; stats.total++; n++; }
        }
        if (n) say(T("summon"), "threat");
      }
    }
  }
}
function tryDoorFor(d) { if (!d.lock || d.unlocked) { if (d.state === 0 || d.state === 3) d.state = 1; } }
function freeSpotNear(x, y) {
  for (let k = 0; k < 12; k++) {
    const a = Math.random() * TAU, r = rand(0.8, 1.8), nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r;
    if (!blocked(nx, ny, 0.3) && Math.hypot(nx - player.x, ny - player.y) > 1.2 &&
        lineOfSight(x, y, nx, ny) && !enemies.some(e => !e.dead && Math.hypot(e.x - nx, e.y - ny) < 0.6)) return [nx, ny];
  }
  return null;
}
function updateShots(dt) {
  for (const s of shots) {
    const steps = 4;
    for (let k = 0; k < steps && s.life > 0; k++) {
      s.x += s.vx * dt / steps; s.y += s.vy * dt / steps;
      if (solid(Math.floor(s.x), Math.floor(s.y))) {
        s.life = 0; puffs.push({ x: s.x - s.vx * 0.01, y: s.y - s.vy * 0.01, t: 0.18, spr: SPR.spark, z: 0.3 }); break;
      }
      if (s.mine) {
        for (const e of enemies) {
          if (!e.dead && Math.hypot(e.x - s.x, e.y - s.y) < e.def.radius + 0.08) {
            hurtEnemy(e, s.dmg); s.life = 0;
            puffs.push({ x: s.x, y: s.y, t: 0.18, spr: SPR.bits, z: e.def.z + 0.25 }); break;
          }
        }
      } else if (Math.hypot(player.x - s.x, player.y - s.y) < 0.3) {
        hurtPlayer(s.dmg, s.src); s.life = 0;
      }
    }
    s.life -= dt;
  }
  shots = shots.filter(s => s.life > 0);
  for (const p of puffs) p.t -= dt;
  puffs = puffs.filter(p => p.t > 0);
}

function update(dt) {
  stats.time += dt;
  updatePlayer(dt);
  if (state !== "play") return;
  updateDoors(dt);
  updateEnemies(dt);
  updateShots(dt);
  updateScan(dt);
  updateVulns(dt);
  for (const h of player.hits) h.t -= dt;
  player.hits = player.hits.filter(h => h.t > 0);
  if (mode === "survival" && state === "play") updateSurvival();
  for (const m of messages) m.t -= dt;
  messages = messages.filter(m => m.t > 0);
  if (screenFlash.t > 0) screenFlash.t -= dt;
  for (const w of popups) w.t -= dt;
  for (const c of comicPops) c.t -= dt;
  comicPops = comicPops.filter(c => c.t > 0);
  popups = popups.filter(w => w.t > 0);
}

/* =============================================================== renderer */
function renderScene() {
  const p = player;
  const dirX = Math.cos(p.a), dirY = Math.sin(p.a);
  const planeX = -dirY * 0.66, planeY = dirX * 0.66;
  const fog = look.fog, ftex = look.floor, ctex = look.ceil;

  // floor and ceiling, one row at a time
  const r0x = dirX - planeX, r0y = dirY - planeY, r1x = dirX + planeX, r1y = dirY + planeY;
  for (let y = H / 2; y < H; y++) {
    const rowDist = (0.5 * H) / (y - H / 2 + 0.5);
    const stx = rowDist * (r1x - r0x) / W, sty = rowDist * (r1y - r0y) / W;
    let fx = p.x + rowDist * r0x, fy = p.y + rowDist * r0y;
    const f = clamp((1.3 - rowDist / 9) * fog, 0.1, 1);
    const fr = y * W, cr = (H - 1 - y) * W;
    for (let x = 0; x < W; x++) {
      const tx = (TEX * (fx - Math.floor(fx))) & 63, ty = (TEX * (fy - Math.floor(fy))) & 63;
      const i = ty * TEX + tx;
      const tf = ftex[i], tc = ctex[i];
      pix[fr + x] = fogShade(tf, glowF(tf, f));
      pix[cr + x] = fogShade(tc, glowF(tc, f * 0.9));
      fx += stx; fy += sty;
    }
  }

  // walls
  for (let x = 0; x < W; x++) {
    const cam = 2 * x / W - 1, rdx = dirX + planeX * cam, rdy = dirY + planeY * cam;
    let mx = Math.floor(p.x), my = Math.floor(p.y);
    const ddx = Math.abs(1 / rdx), ddy = Math.abs(1 / rdy);
    const sx = rdx < 0 ? -1 : 1, sy = rdy < 0 ? -1 : 1;
    let sdx = (rdx < 0 ? p.x - mx : mx + 1 - p.x) * ddx, sdy = (rdy < 0 ? p.y - my : my + 1 - p.y) * ddy;
    let side = 0, dist = 30, u = 0, tex = WALL_TEX[0];
    for (let i = 0; i < 64; i++) {
      if (sdx < sdy) { sdx += ddx; mx += sx; side = 0; } else { sdy += ddy; my += sy; side = 1; }
      if (mx < 0 || my < 0 || mx >= mapW || my >= mapH) break;
      seen[my * mapW + mx] = 1;
      const c = map[my][mx];
      if (c === ".") continue;
      dist = side === 0 ? sdx - ddx : sdy - ddy;
      let wx = side === 0 ? p.y + dist * rdy : p.x + dist * rdx; wx -= Math.floor(wx);
      if (isDoor(c)) {
        u = doorU(wx, door(mx, my).open, look.splitDoors);
        if (u < 0) continue;
      } else {
        u = wx;
        if ((side === 0 && rdx > 0) || (side === 1 && rdy < 0)) u = 1 - u;
      }
      tex = look.walls[WALL_CHARS.indexOf(c)];
      break;
    }
    zbuf[x] = dist;
    const lh = H / dist, top = H / 2 - lh / 2;
    const y0 = Math.max(0, Math.floor(top)), y1 = Math.min(H - 1, Math.floor(top + lh));
    const tx = Math.min(63, Math.floor(u * TEX));
    const f = clamp((1.3 - dist / 9) * fog, 0.1, 1) * (side ? 0.78 : 1);
    const step = TEX / lh;
    let tp = (y0 - top) * step;
    for (let y = y0; y <= y1; y++) {
      const t = tex[((tp | 0) & 63) * TEX + tx];
      pix[y * W + x] = fogShade(t, glowF(t, f));
      tp += step;
    }
  }

  // sprites, far to near
  const list = [];
  for (const it of items) if (!it.taken) list.push({ x: it.x, y: it.y, spr: SPR.item[it.ch], scale: 0.42, z: 0 });
  for (const e of enemies) {
    if (e.dead && e.def.fileless) continue;
    if (e.dead) { list.push({ x: e.x, y: e.y, spr: spritesFor(e).corpse, scale: e.def.boss ? 1 : 0.55, z: 0 }); continue; }
    if (e.disguised) { list.push({ x: e.x, y: e.y, spr: SPR.gift, scale: 0.5, z: 0 }); continue; }
    const fr = e.attackT > 0 ? 2 : (e.awake && Math.floor(e.t * 4) % 2 ? 1 : 0);
    const ghost = e.ch === "s" ? 1 : e.def.fileless && e.attackT <= 0 && e.flash <= 0 && Math.hypot(e.x - p.x, e.y - p.y) > 3 ? 2 : 0;
    list.push({ x: e.x, y: e.y, spr: spritesFor(e)[fr], scale: e.def.scale, z: e.def.z + (e.ch === "s" ? Math.sin(e.t * 3) * 0.05 : 0), flash: e.flash > 0,
      ghost, rim: theme === "neon" && !ghost ? FAMILY_RIM[e.def.key] || 0 : 0, tag: e });
  }
  for (const s of shots) list.push({ x: s.x, y: s.y, spr: s.spr, scale: 0.28, z: s.z ?? 0.3, bright: true });
  for (const pf of puffs) list.push({ x: pf.x, y: pf.y, spr: pf.spr, scale: 0.3, z: pf.z, bright: true });
  for (const s of list) s.d = (s.x - p.x) ** 2 + (s.y - p.y) ** 2;
  list.sort((a, b) => b.d - a.d);
  const inv = 1 / (planeX * dirY - dirX * planeY);
  for (const s of list) drawSprite(s, inv, dirX, dirY, planeX, planeY, fog);

}
/* family colours as ABGR pixels, for the outlines */
function abgr(hex) { const n = parseInt(hex.slice(1), 16); return 0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16); }
const FAMILY_RIM = {};
for (const [k, t] of Object.entries(FW_THEME.threats)) FAMILY_RIM[k] = abgr(FW_THEME.palette[FW_THEME.families[t.family].color]);
let tags = [];
function render() {
  tags = [];
  fogRGB = style === "ps2" ? [92, 104, 132] : look.fogRGB;
  if (style === "anaglyph") renderStereo(); else renderScene();
  vctx.putImageData(frame, 0, 0);
  if (theme === "neon") drawWeaponNeon(); else drawWeapon();
  const post = PIXEL_POST[style];
  if (post) {                                // the styles that work on the finished 320x200 pixels
    const img = vctx.getImageData(0, 0, W, H);
    post(new Uint32Array(img.data.buffer));
    vctx.putImageData(img, 0, 0);
  }
}
function drawSprite(s, inv, dirX, dirY, planeX, planeY, fog) {
  const p = player, sx = s.x - p.x, sy = s.y - p.y;
  const tx = inv * (dirY * sx - dirX * sy), ty = inv * (-planeY * sx + planeX * sy);
  if (ty < 0.15) return;
  const cx = (W / 2) * (1 + tx / ty), unit = H / ty, size = unit * s.scale;
  const bottom = H / 2 + unit * (0.5 - s.z), top = bottom - size, left = cx - size / 2;
  const x0 = Math.max(0, Math.floor(left)), x1 = Math.min(W - 1, Math.floor(left + size));
  const y0 = Math.max(0, Math.floor(top)), y1 = Math.min(H - 1, Math.floor(bottom));
  const f = s.bright ? 1 : clamp((1.3 - ty / 9) * fog, 0.12, 1), data = s.spr.data, k = 64 / size;
  const rim = size > 10 ? s.rim : 0;          // a family-coloured outline, neon theme only
  if (s.tag && theme === "neon" && style !== "anaglyph" && ty < 9 && identified.has(s.tag.def.key)) {
    const col = Math.min(W - 1, Math.max(0, cx | 0));
    if (ty < zbuf[col] && top > 2) tags.push({ e: s.tag, x: cx, y: top, d: ty });
  }
  for (let x = x0; x <= x1; x++) {
    if (ty >= zbuf[x]) continue;
    const u = Math.min(63, ((x - left) * k) | 0);
    for (let y = y0; y <= y1; y++) {
      if (s.ghost === 1 ? (x + y) & 1 : s.ghost === 2 ? (x | y) & 1 : 0) continue;   // spyware is half there, fileless a quarter
      const v = Math.min(63, ((y - top) * k) | 0);
      const c = data[v * 64 + u];
      if ((c >>> 24) < 128) continue;
      if (rim && !s.flash && (u === 0 || u === 63 || v === 0 || v === 63 || (data[v * 64 + u - 1] >>> 24) < 128 || (data[v * 64 + u + 1] >>> 24) < 128 ||
        (data[(v - 1) * 64 + u] >>> 24) < 128 || (data[(v + 1) * 64 + u] >>> 24) < 128)) { pix[y * W + x] = rim; continue; }
      pix[y * W + x] = s.flash ? 0xffffffff : f === 1 ? c : fogShade(c, f);
    }
  }
}
function drawWeapon() {
  const p = player, g = vctx, w = p.cur;
  const bob = p.moving && !REDUCED_MOTION, bx = bob ? Math.cos(p.bob) * 5 : 0, by = bob ? Math.abs(Math.sin(p.bob)) * 5 : 0;
  const firing = p.fireT > 0, kick = firing ? 6 : 0;
  const cx = 160 + bx, base = H + by + kick;
  if (w === 0) {
    if (firing) { circle(g, cx, base - 62, 10, "rgba(125,255,155,.5)"); circle(g, cx, base - 62, 5, "#eaffef"); g.fillStyle = "rgba(125,255,155,.6)"; g.fillRect(cx - 1, base - 110, 2, 48); }
    g.fillStyle = "#39414d"; g.fillRect(cx - 18, base - 55, 36, 55);
    g.fillStyle = "#4b5563"; g.fillRect(cx - 18, base - 55, 36, 4);
    g.fillStyle = "#0e3b24"; g.fillRect(cx - 12, base - 46, 24, 16);
    g.fillStyle = "#4ade80"; g.fillRect(cx - 10, base - 40, 20, 1); g.fillRect(cx - 10, base - 36, 12, 1);
    g.fillStyle = "#94a3b8"; g.fillRect(cx - 4, base - 62, 8, 8);
    g.fillStyle = "#c79a6b"; g.fillRect(cx - 26, base - 22, 14, 22); g.fillRect(cx + 12, base - 22, 14, 22);
  } else if (w === 1) {
    if (firing) { circle(g, cx, base - 78, 16, "rgba(255,160,40,.7)"); circle(g, cx, base - 78, 8, "#fff1c2"); }
    g.fillStyle = "#23272e"; g.fillRect(cx - 12, base - 75, 10, 75); g.fillRect(cx + 2, base - 75, 10, 75);
    g.fillStyle = "#3b414b"; g.fillRect(cx - 12, base - 75, 3, 75); g.fillRect(cx + 2, base - 75, 3, 75);
    g.fillStyle = "#f97316"; g.fillRect(cx - 16, base - 40, 32, 12);
    g.fillStyle = "#1a1a1a"; g.font = "bold 7px monospace"; g.fillText("FILTER", cx - 13, base - 31);
    g.fillStyle = "#c79a6b"; g.fillRect(cx - 30, base - 20, 16, 20); g.fillRect(cx + 14, base - 26, 16, 26);
  } else {
    const glow = firing ? "#e0fdff" : "#67e8f9";
    if (firing) circle(g, cx, base - 70, 12, "rgba(103,232,249,.6)");
    g.fillStyle = "#1e3a8a"; g.fillRect(cx - 22, base - 62, 44, 62);
    g.fillStyle = "#1e40af"; g.fillRect(cx - 22, base - 62, 44, 5);
    for (let i = 0; i < 4; i++) { g.fillStyle = glow; g.fillRect(cx - 22, base - 52 + i * 11, 44, 3); }
    g.fillStyle = "#0f172a"; g.fillRect(cx - 7, base - 70, 14, 10);
    circle(g, cx, base - 66, 4, glow);
    g.fillStyle = "#c79a6b"; g.fillRect(cx - 34, base - 24, 14, 24); g.fillRect(cx + 20, base - 24, 14, 24);
  }
}

/* the neon weapons, held in dark gloves with a cyan seam */
function drawWeaponNeon() {
  const p = player, g = vctx, w = p.cur, C = FW_THEME.palette;
  const bob = p.moving && !REDUCED_MOTION, bx = bob ? Math.cos(p.bob) * 5 : 0, by = bob ? Math.abs(Math.sin(p.bob)) * 5 : 0;
  const firing = p.fireT > 0, kick = firing ? 6 : 0;
  const cx = 160 + bx, base = H + by + kick;
  const glove = (x, y, w2, h) => {
    g.fillStyle = "#151a33"; g.fillRect(x, y, w2, h);
    g.fillStyle = "#232b52"; g.fillRect(x, y, w2, 3);
    g.fillStyle = C.cyan; g.fillRect(x + 2, y + 6, w2 - 4, 1);
  };
  g.save();
  if (w === 0) {
    if (firing) { g.shadowColor = C.cyan; g.shadowBlur = 12; g.fillStyle = "rgba(34,229,255,.55)"; g.fillRect(cx - 1, base - 112, 2, 50); circle(g, cx, base - 62, 7, "#e6fdff"); g.shadowBlur = 0; }
    g.fillStyle = "#0f1530"; g.fillRect(cx - 18, base - 56, 36, 56);
    g.fillStyle = "#1c2550"; g.fillRect(cx - 18, base - 56, 36, 3);
    g.fillStyle = "#02060f"; g.fillRect(cx - 12, base - 47, 24, 16);
    g.shadowColor = C.cyan; g.shadowBlur = 6; g.fillStyle = C.cyan;
    g.fillRect(cx - 10, base - 42, 20, 1); g.fillRect(cx - 10, base - 38, 12, 1); g.fillRect(cx - 18, base - 26, 36, 1);
    g.fillRect(cx - 3, base - 63, 6, 7);
    g.shadowBlur = 0;
    glove(cx - 27, base - 22, 15, 22); glove(cx + 12, base - 22, 15, 22);
  } else if (w === 1) {
    if (firing) { g.shadowColor = C.amber; g.shadowBlur = 14; circle(g, cx, base - 78, 11, "rgba(255,176,32,.75)"); circle(g, cx, base - 78, 5, "#fff3d6"); g.shadowBlur = 0; }
    g.fillStyle = "#0e1229"; g.fillRect(cx - 12, base - 75, 10, 75); g.fillRect(cx + 2, base - 75, 10, 75);
    g.shadowColor = C.violet; g.shadowBlur = 6; g.fillStyle = C.violet;
    g.fillRect(cx - 12, base - 75, 2, 75); g.fillRect(cx + 10, base - 75, 2, 75);
    g.fillStyle = C.amber; g.shadowColor = C.amber; g.fillRect(cx - 16, base - 41, 32, 2);
    g.shadowBlur = 0;
    g.fillStyle = "#05070f"; g.fillRect(cx - 16, base - 39, 32, 10);
    g.fillStyle = C.amber; g.font = "bold 7px monospace"; g.fillText("FILTER", cx - 13, base - 31);
    glove(cx - 30, base - 20, 16, 20); glove(cx + 14, base - 26, 16, 26);
  } else {
    const on = firing ? "#e6fdff" : C.cyan;
    if (firing) { g.shadowColor = C.cyan; g.shadowBlur = 16; circle(g, cx, base - 70, 11, "rgba(34,229,255,.6)"); g.shadowBlur = 0; }
    g.fillStyle = "#0b1030"; g.fillRect(cx - 22, base - 62, 44, 62);
    g.fillStyle = "#1a2350"; g.fillRect(cx - 22, base - 62, 44, 4);
    g.shadowColor = C.cyan; g.shadowBlur = 8; g.fillStyle = on;
    for (let i = 0; i < 4; i++) g.fillRect(cx - 20, base - 52 + i * 11, 40, 2);
    g.fillStyle = "#05070f"; g.fillRect(cx - 7, base - 70, 14, 10);
    circle(g, cx, base - 66, 3.5, on);
    g.shadowBlur = 0;
    glove(cx - 34, base - 24, 14, 24); glove(cx + 20, base - 24, 14, 24);
  }
  g.restore();
}
/* small glyph-and-meter tags over identified threats, so a crowd reads at a glance */
function drawTags() {
  if (!tags.length) return;
  const aim = crosshairTarget(), k = SW / W;
  for (const t of tags) {
    if (t.e === aim || t.e.dead) continue;
    const t3 = FW_THEME.threats[t.e.def.key], fam = FW_THEME.families[t3.family], col = FW_THEME.palette[fam.color];
    const x = t.x * k, y = t.y * k - 8, a = clamp(1.4 - t.d / 7, 0.35, 1);
    sctx.globalAlpha = a;
    sctx.fillStyle = "rgba(4,7,18,.8)"; sctx.fillRect(x - 21, y - 11, 42, 14);
    sctx.font = `700 11px ${FONT_T}`; sctx.fillStyle = col; sctx.textAlign = "center"; sctx.fillText(fam.glyph, x - 13, y);
    sctx.textAlign = "left";
    for (let i = 0; i < 4; i++) { sctx.fillStyle = i < t3.level ? col : "#26335c"; sctx.fillRect(x - 5 + i * 6, y - 7, 4, 7); }
  }
  sctx.globalAlpha = 1;
}

/* ============================================================= art styles */
const STYLES = ["classic", "original", "lego", "cgi", "ps2", "comic", "anaglyph"];
let style = STYLES.includes(load("firewall3d.style", "classic")) ? load("firewall3d.style", "classic") : "classic";
applyTheme();
function setStyle(s) {
  style = s; save("firewall3d.style", s);
  applyTheme();
  lastFrameA = null;
  if (player && state === "play") say(T("styleNow", { s: T("st_" + s).split("|")[0] }));
  applyText();
}

/* 3D glasses: draw the scene from two eyes a few centimetres apart and put the
   left eye in the red channel, the right eye in green and blue */
const leftEye = new Uint32Array(W * H);
function renderStereo() {
  const p = player, ex = -Math.sin(p.a) * 0.045, ey = Math.cos(p.a) * 0.045;
  p.x -= ex; p.y -= ey; renderScene(); leftEye.set(pix);
  p.x += 2 * ex; p.y += 2 * ey; renderScene();
  p.x -= ex; p.y -= ey;
  for (let i = 0; i < pix.length; i++) {
    const L = leftEye[i], R = pix[i];
    const lum = ((L & 255) * 0.3 + ((L >> 8) & 255) * 0.59 + ((L >> 16) & 255) * 0.11) | 0;
    pix[i] = (R & 0xffffff00) | lum;
  }
}

/* comic: flat poster colours, then ink lines wherever brightness jumps */
const comicLum = new Uint8Array(W * H), comicOut = new Uint32Array(W * H);
function postComic(px) {
  for (let i = 0; i < px.length; i++) {
    const c = px[i];
    let r = Math.min(255, (c & 255) * 1.25), g = Math.min(255, ((c >> 8) & 255) * 1.25), b = Math.min(255, ((c >> 16) & 255) * 1.25);
    comicLum[i] = (r * 3 + g * 6 + b) / 10;
    const avg = (r + g + b) / 3;
    r = clamp(avg + (r - avg) * 1.5, 0, 255); g = clamp(avg + (g - avg) * 1.5, 0, 255); b = clamp(avg + (b - avg) * 1.5, 0, 255);
    r = Math.round(r / 64) * 64; g = Math.round(g / 64) * 64; b = Math.round(b / 64) * 64;
    comicOut[i] = 0xff000000 | (Math.min(255, b) << 16) | (Math.min(255, g) << 8) | Math.min(255, r);
  }
  for (let y = 0; y < H - 1; y++) {
    for (let x = 0; x < W - 1; x++) {
      const i = y * W + x, l = comicLum[i];
      if (Math.abs(l - comicLum[i + 1]) + Math.abs(l - comicLum[i + W]) > 46) comicOut[i] = 0xff141414;
    }
  }
  px.set(comicOut);
}

/* PS2: 15-bit colour with an ordered dither, like the console's frame buffer */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function postPS2(px) {
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x, c = px[i], d = (BAYER[(x & 3) + (y & 3) * 4] - 7.5) * 0.9;
      const r = clamp((c & 255) + d, 0, 255) & 0xf8, g = clamp(((c >> 8) & 255) + d, 0, 255) & 0xf8, b = clamp(((c >> 16) & 255) + d, 0, 255) & 0xf8;
      px[i] = 0xff000000 | (b << 16) | (g << 8) | r;
    }
  }
}
const PIXEL_POST = { comic: postComic, ps2: postPS2 };

/* LEGO: shrink the view to an 80x50 grid, match each cell to a brick colour
   and stamp a ready-made brick with its stud */
const LEGO_PAL = [
  [242, 243, 242], [161, 165, 162], [99, 95, 98], [27, 42, 52], [196, 40, 28], [13, 105, 172],
  [245, 205, 48], [40, 127, 71], [75, 151, 75], [218, 133, 65], [124, 92, 70], [215, 197, 154],
  [146, 57, 120], [110, 153, 202], [160, 188, 172], [91, 28, 12], [0, 32, 96], [255, 255, 255],
  [39, 70, 44], [32, 58, 86], [123, 46, 47], [62, 60, 57], [0, 143, 155], [254, 138, 24]
];
const BRICK = 8, LEGO_W = SW / BRICK, LEGO_H = VIEW_H / BRICK;
const legoSmall = makeCanvas(LEGO_W, LEGO_H), legoCtx = legoSmall.getContext("2d", { willReadFrequently: true });
const legoTiles = LEGO_PAL.map(([r, g, b]) => {
  const c = makeCanvas(BRICK, BRICK), g2 = c.getContext("2d");
  const col = (k) => `rgb(${clamp(r * k, 0, 255) | 0},${clamp(g * k, 0, 255) | 0},${clamp(b * k, 0, 255) | 0})`;
  g2.fillStyle = col(1); g2.fillRect(0, 0, BRICK, BRICK);
  g2.fillStyle = col(1.18); g2.fillRect(0, 0, BRICK, 1); g2.fillRect(0, 0, 1, BRICK);
  g2.fillStyle = col(0.62); g2.fillRect(0, BRICK - 1, BRICK, 1); g2.fillRect(BRICK - 1, 0, 1, BRICK);
  g2.fillStyle = col(0.7); g2.beginPath(); g2.arc(4.4, 4.4, 2.5, 0, TAU); g2.fill();        // stud shadow
  g2.fillStyle = col(1.08); g2.beginPath(); g2.arc(3.8, 3.8, 2.5, 0, TAU); g2.fill();       // stud
  g2.fillStyle = col(1.35); g2.fillRect(2.6, 2.6, 1.2, 1.2);                                  // highlight
  return c;
});
const legoMatch = new Int8Array(4096).fill(-1);
function legoIndex(r, g, b) {
  const key = (r >> 4) << 8 | (g >> 4) << 4 | (b >> 4);
  if (legoMatch[key] >= 0) return legoMatch[key];
  let best = 0, bestD = 1e9;
  LEGO_PAL.forEach(([pr, pg, pb], i) => {
    const d = (r - pr) ** 2 * 0.3 + (g - pg) ** 2 * 0.59 + (b - pb) ** 2 * 0.11;
    if (d < bestD) { bestD = d; best = i; }
  });
  return (legoMatch[key] = best);
}
function presentLego() {
  legoCtx.imageSmoothingEnabled = true;
  legoCtx.drawImage(view, 0, 0, LEGO_W, LEGO_H);
  const d = legoCtx.getImageData(0, 0, LEGO_W, LEGO_H).data;
  for (let y = 0; y < LEGO_H; y++) {
    for (let x = 0; x < LEGO_W; x++) {
      const i = (y * LEGO_W + x) * 4;
      // plastic is brighter than a dark server room: lift the shadows before matching
      const lift = v => Math.min(255, 30 + v * 1.45);
      sctx.drawImage(legoTiles[legoIndex(lift(d[i]), lift(d[i + 1]), lift(d[i + 2]))], x * BRICK, y * BRICK);
    }
  }
}

/* CGI: smooth scaling, motion blur that grows as you turn, a soft bloom and a vignette */
const cgiBuf = makeCanvas(SW, VIEW_H), cgiCtx = cgiBuf.getContext("2d");
const bloomBuf = makeCanvas(SW / 8, VIEW_H / 8), bloomCtx = bloomBuf.getContext("2d");
let lastFrameA = null, lastFrameT = 0;
function presentCGI() {
  const now = performance.now(), dt = Math.max(1, now - lastFrameT) / 1000;
  const spin = lastFrameA === null ? 0 : Math.abs(Math.atan2(Math.sin(player.a - lastFrameA), Math.cos(player.a - lastFrameA))) / dt;
  lastFrameA = player.a; lastFrameT = now;
  cgiCtx.imageSmoothingEnabled = true; cgiCtx.imageSmoothingQuality = "high";
  cgiCtx.globalAlpha = lastFrameT && spin > 0.2 ? clamp(1 - spin * 0.12, 0.35, 0.9) : 1;
  cgiCtx.drawImage(view, 0, 0, SW, VIEW_H);
  cgiCtx.globalAlpha = 1;
  sctx.imageSmoothingEnabled = true; sctx.imageSmoothingQuality = "high";
  sctx.drawImage(cgiBuf, 0, 0);
  bloomCtx.imageSmoothingEnabled = true;
  bloomCtx.drawImage(cgiBuf, 0, 0, bloomBuf.width, bloomBuf.height);
  sctx.save();
  sctx.globalCompositeOperation = "screen"; sctx.globalAlpha = 0.32;
  sctx.drawImage(bloomBuf, 0, 0, SW, VIEW_H);
  sctx.globalCompositeOperation = "overlay"; sctx.globalAlpha = 0.18;
  const grade = sctx.createLinearGradient(0, 0, 0, VIEW_H);
  grade.addColorStop(0, "#2dd4bf"); grade.addColorStop(1, "#fb923c");
  sctx.fillStyle = grade; sctx.fillRect(0, 0, SW, VIEW_H);
  sctx.restore();
  const vig = sctx.createRadialGradient(SW / 2, VIEW_H / 2, VIEW_H * 0.35, SW / 2, VIEW_H / 2, VIEW_H * 0.85);
  vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.55)");
  sctx.fillStyle = vig; sctx.fillRect(0, 0, SW, VIEW_H);
}

/* PS2: the console's soft bilinear output and its interlaced lines */
let interlace = 0;
function presentPS2() {
  sctx.imageSmoothingEnabled = true; sctx.imageSmoothingQuality = "low";
  sctx.drawImage(view, 0, 0, SW, VIEW_H);
  interlace ^= 1;
  sctx.fillStyle = "rgba(0,0,0,.16)";
  for (let y = interlace; y < VIEW_H; y += 2) sctx.fillRect(0, y, SW, 1);
}

/* comic: a halftone print texture over the inked frame, and sound-effect words */
const halftone = (() => {
  const c = makeCanvas(8, 8), g = c.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, 8, 8);
  g.fillStyle = "#555"; g.beginPath(); g.arc(4, 4, 1.4, 0, TAU); g.fill();
  return c;
})();
let comicPops = [];
const REDUCED_MOTION = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function comicPop(words, x, y, color) {
  if (style !== "comic") return;
  const list = T(words);
  comicPops.push({ text: list[Math.floor(Math.random() * list.length)], x, y, t: 0.7, rot: rand(-0.25, 0.25), color });
  if (comicPops.length > 5) comicPops.shift();
}
function presentComic() {
  sctx.imageSmoothingEnabled = false;
  sctx.drawImage(view, 0, 0, SW, VIEW_H);
  sctx.save();
  sctx.globalCompositeOperation = "multiply"; sctx.globalAlpha = 0.22;
  sctx.fillStyle = sctx.createPattern(halftone, "repeat"); sctx.fillRect(0, 0, SW, VIEW_H);
  sctx.restore();
  for (const p of comicPops) {
    sctx.save(); sctx.translate(p.x, p.y); sctx.rotate(p.rot);
    const s = 1 + (0.7 - p.t) * 0.6;
    sctx.scale(s, s);
    sctx.beginPath();                                        // a starburst behind the word
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU, r = i % 2 ? 34 : 54;
      sctx.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * 0.8);
    }
    sctx.closePath();
    sctx.fillStyle = p.color; sctx.fill();
    sctx.lineWidth = 3; sctx.strokeStyle = "#111"; sctx.stroke();
    sctx.font = "900 28px Impact, 'Arial Black', sans-serif"; sctx.textAlign = "center"; sctx.textBaseline = "middle";
    sctx.lineWidth = 5; sctx.strokeText(p.text, 0, 2);
    sctx.fillStyle = "#fff"; sctx.fillText(p.text, 0, 2);
    sctx.restore();
  }
}
const PRESENT = { lego: presentLego, cgi: presentCGI, ps2: presentPS2, comic: presentComic };

/* ============================================================ status bar */
function hudLabel(text, x, y) {
  sctx.fillStyle = "#8ea3bd"; sctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  sctx.textAlign = "center"; sctx.fillText(text, x, y);
}
function hudNumber(text, x, y, color = "#ef4444") {
  sctx.fillStyle = "#000"; sctx.font = "bold 30px ui-monospace, Consolas, monospace"; sctx.textAlign = "center";
  sctx.fillText(text, x + 2, y + 2);
  sctx.fillStyle = color; sctx.fillText(text, x, y);
}
function drawHud() {
  const p = player, y0 = VIEW_H;
  sctx.fillStyle = "#1a1f27"; sctx.fillRect(0, y0, SW, SH - y0);
  sctx.fillStyle = "#3d5171"; sctx.fillRect(0, y0, SW, 2);
  const cells = [0, 104, 214, 290, 350, 462, 540, 640];
  sctx.fillStyle = "#0f1319";
  for (const x of cells.slice(1, -1)) sctx.fillRect(x - 1, y0 + 6, 2, 68);

  const def = WEAPONS[p.cur];
  hudNumber(def.ammo ? String(p.ammo[def.ammo]) : "∞", 52, y0 + 46);
  hudLabel(T("hudAmmo"), 52, y0 + 70);
  hudNumber(p.hp + "%", 159, y0 + 46, p.hp > 30 ? "#ef4444" : "#ff8080");
  hudLabel(T("hudHealth"), 159, y0 + 70);

  sctx.font = "bold 18px ui-monospace, Consolas, monospace"; sctx.textAlign = "center";
  for (let i = 0; i < 3; i++) {
    sctx.fillStyle = p.cur === i ? "#facc15" : p.weapons[i] ? "#eaf1fb" : "#3d4756";
    sctx.fillText(String(i + 1), 230 + i * 22, y0 + 40);
  }
  hudLabel(T("hudArms"), 252, y0 + 70);

  drawFace(320, y0 + 40);

  hudNumber(p.armor + "%", 406, y0 + 46, "#f97316");
  hudLabel(T("hudArmor"), 406, y0 + 70);

  const kc = { k: "#e04a4a", b: "#3b82f6", y: "#facc15" };
  ["k", "b", "y"].forEach((k, i) => {
    sctx.fillStyle = p.keys[k] ? kc[k] : "#262e3a";
    sctx.fillRect(478 + i * 17, y0 + 22, 12, 22);
    if (p.keys[k]) { sctx.fillStyle = "#d8b24a"; sctx.fillRect(480 + i * 17, y0 + 26, 5, 4); }
  });
  hudLabel(T("hudKeys"), 501, y0 + 70);

  sctx.fillStyle = "#eaf1fb"; sctx.font = "bold 20px ui-monospace, Consolas, monospace"; sctx.textAlign = "center";
  sctx.fillText(mode === "survival" ? `${T("hudWave")} ${survival.wave}` : `${stats.kills}/${stats.total}`, 590, y0 + 36);
  sctx.fillStyle = "#45d0e0"; sctx.font = "600 10px ui-sans-serif, system-ui, sans-serif";
  sctx.fillText(mode === "survival" ? `${T("score")} ${survival.score}` : T("w_" + def.key), 590, y0 + 54, 92);
  hudLabel(mode === "survival" ? T("survival") : T("hudKills"), 590, y0 + 70);
  sctx.textAlign = "left";
}
/* the status-bar face is a CPU: it sweats, winces and grins like the original */
function drawFace(cx, cy) {
  const p = player, g = sctx;
  const col = gm ? "#facc15" : p.hp > 60 ? "#22c55e" : p.hp > 30 ? "#f5a524" : "#ef4444";
  g.fillStyle = "#9aa3ad";
  for (let i = 0; i < 5; i++) {
    g.fillRect(cx - 18 + i * 8, cy - 31, 4, 5); g.fillRect(cx - 18 + i * 8, cy + 26, 4, 5);
    g.fillRect(cx - 31, cy - 18 + i * 8, 5, 4); g.fillRect(cx + 26, cy - 18 + i * 8, 5, 4);
  }
  rrect(g, cx - 26, cy - 26, 52, 52, 5, "#161b22");
  g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(cx - 23, cy - 23, 46, 46);
  const ex = p.look * 3;
  g.fillStyle = col;
  if (p.hp <= 0) {
    g.lineWidth = 3; g.strokeStyle = col;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 10 - 4, cy - 10); g.lineTo(cx + s * 10 + 4, cy - 2); g.moveTo(cx + s * 10 + 4, cy - 10); g.lineTo(cx + s * 10 - 4, cy - 2); g.stroke(); }
  } else if (p.hurtT > 0) {
    g.fillRect(cx - 15, cy - 6, 10, 3); g.fillRect(cx + 5, cy - 6, 10, 3);
  } else {
    g.fillRect(cx - 13 + ex, cy - 10, 6, 7); g.fillRect(cx + 7 + ex, cy - 10, 6, 7);
  }
  g.lineWidth = 3; g.strokeStyle = col; g.beginPath();
  if (p.grinT > 0) { g.arc(cx, cy + 4, 10, 0.15 * Math.PI, 0.85 * Math.PI); }
  else if (p.hurtT > 0 || p.hp <= 30) { g.arc(cx, cy + 16, 8, 1.15 * Math.PI, 1.85 * Math.PI); }
  else { g.moveTo(cx - 8, cy + 10); g.lineTo(cx + 8, cy + 10); }
  g.stroke();
  if (p.hp <= 30 && p.hp > 0) { g.fillStyle = "#45d0e0"; g.fillRect(cx + 18, cy - 16, 3, 6); }   // sweat
}
/* name the malware under the crosshair, like a scanner identifying a sample */
function drawTarget() {
  if (popups.some(w => w.ransom)) return;
  const best = crosshairTarget();
  if (!best) return;
  const known = identified.has(best.def.key);
  const label = known ? `${best.hist.name} · ${best.hist.year}` : `??? · ${T("scanning")}`;
  sctx.font = "600 14px ui-monospace, Consolas, monospace"; sctx.textAlign = "center";
  const w = sctx.measureText(label).width + 16;
  sctx.fillStyle = "rgba(5,8,12,.7)"; sctx.fillRect(SW / 2 - w / 2, VIEW_H / 2 + 18, w, 22);
  sctx.fillStyle = "#ef4444"; sctx.fillRect(SW / 2 - w / 2, VIEW_H / 2 + 18, 3, 22);
  sctx.fillStyle = "#eaf1fb"; sctx.fillText(label, SW / 2, VIEW_H / 2 + 34);
  if (!known && scan.e === best) {
    sctx.fillStyle = "#45d0e0"; sctx.fillRect(SW / 2 - w / 2, VIEW_H / 2 + 40, w * Math.min(1, scan.t / SCAN_TIME), 3);
  }
  sctx.textAlign = "left";
}
/* a hint when you stand in front of something you can use */
function drawPrompt() {
  const hit = castRay(player.x, player.y, Math.cos(player.a), Math.sin(player.a));
  if (hit.dist > 1.6 || !"MXU".includes(hit.c)) return;
  const text = T(hit.c === "M" ? "promptMail" : hit.c === "U" ? "promptPatch" : "promptExit");
  sctx.font = "600 15px ui-sans-serif, system-ui, sans-serif"; sctx.textAlign = "center";
  const w = sctx.measureText(text).width + 24;
  sctx.fillStyle = "rgba(5,8,12,.8)"; sctx.fillRect(SW / 2 - w / 2, VIEW_H - 74, w, 28);
  sctx.fillStyle = "#facc15"; sctx.fillText(text, SW / 2, VIEW_H - 55);
  sctx.textAlign = "left";
}
function drawRansomNote(w) {
  const x = 70, y = 60, pw = SW - 140, ph = 250;
  sctx.fillStyle = "rgba(127,29,29,.94)"; sctx.fillRect(x, y, pw, ph);
  sctx.strokeStyle = "#fca5a5"; sctx.lineWidth = 3; sctx.strokeRect(x + 1.5, y + 1.5, pw - 3, ph - 3);
  sctx.textAlign = "center";
  sctx.fillStyle = "#facc15";                                                 // a padlock
  sctx.fillRect(SW / 2 - 22, y + 44, 44, 34);
  sctx.strokeStyle = "#facc15"; sctx.lineWidth = 7; sctx.beginPath(); sctx.arc(SW / 2, y + 44, 14, Math.PI, 0); sctx.stroke();
  sctx.fillStyle = "#fff"; sctx.font = "bold 24px ui-sans-serif, system-ui, sans-serif"; sctx.fillText(T("ransomTitle"), SW / 2, y + 120, pw - 30);
  sctx.fillStyle = "#fecaca"; sctx.font = "16px ui-sans-serif, system-ui, sans-serif"; sctx.fillText(T("ransomText"), SW / 2, y + 150, pw - 30);
  sctx.fillStyle = "#facc15"; sctx.font = "bold 30px ui-monospace, Consolas, monospace"; sctx.fillText(`00:0${Math.ceil(w.t)}`, SW / 2, y + 192);
  sctx.fillStyle = "#fecaca"; sctx.font = "13px ui-sans-serif, system-ui, sans-serif"; sctx.fillText(T("ransomHint"), SW / 2, y + 226, pw - 30);
  sctx.textAlign = "left";
}
function drawBossBar() {
  const b = enemies.find(e => e.def.boss && !e.dead && e.awake);
  if (!b) return;
  const w = 300, x = SW / 2 - w / 2, y = VIEW_H - 34, frac = clamp(b.hp / (b.def.hp * (b.hpScale || 1)), 0, 1);
  sctx.fillStyle = "rgba(5,8,12,.75)"; sctx.fillRect(x - 6, y - 4, w + 12, 30);
  sctx.fillStyle = "#3f1d1d"; sctx.fillRect(x, y + 14, w, 8);
  sctx.fillStyle = "#ef4444"; sctx.fillRect(x, y + 14, w * frac, 8);
  sctx.fillStyle = "#fde68a"; sctx.font = "600 12px ui-sans-serif, system-ui, sans-serif"; sctx.textAlign = "center";
  sctx.fillText(`${b.hist.name} \u00b7 ${b.hist.year}`, SW / 2, y + 10);
  sctx.textAlign = "left";
}
function drawHitMarkers() {             // red wedges pointing at whoever just hit you
  for (const h of player.hits) {
    const rel = Math.atan2(Math.sin(h.a - player.a), Math.cos(h.a - player.a));
    const cx = SW / 2 + Math.sin(rel) * 110, cy = VIEW_H / 2 - Math.cos(rel) * 110;
    sctx.save(); sctx.translate(cx, cy); sctx.rotate(rel);
    sctx.globalAlpha = Math.min(1, h.t * 1.5);
    sctx.fillStyle = "#ef4444"; sctx.beginPath(); sctx.moveTo(0, -16); sctx.lineTo(12, 6); sctx.lineTo(-12, 6); sctx.fill();
    sctx.restore();
  }
  sctx.globalAlpha = 1;
}
function drawPopup(w) {
  const x = w.x, y = w.y, pw = 260, ph = 140;
  sctx.fillStyle = "rgba(0,0,0,.35)"; sctx.fillRect(x + 5, y + 5, pw, ph);
  sctx.fillStyle = "#f8fafc"; sctx.fillRect(x, y, pw, ph);
  sctx.fillStyle = `hsl(${w.hue}, 80%, 45%)`; sctx.fillRect(x, y, pw, 22);
  sctx.fillStyle = "#fff"; sctx.fillRect(x + pw - 20, y + 4, 15, 14);
  sctx.fillStyle = "#b91c1c"; sctx.font = "bold 12px sans-serif"; sctx.textAlign = "center"; sctx.fillText("\u00d7", x + pw - 12.5, y + 15.5);
  sctx.fillStyle = `hsl(${(w.hue + 180) % 360}, 85%, 40%)`; sctx.font = "bold 17px ui-sans-serif, system-ui, sans-serif";
  sctx.fillText(w.text, x + pw / 2, y + 66, pw - 20);
  sctx.fillStyle = "#16a34a"; sctx.fillRect(x + pw / 2 - 60, y + 84, 120, 28);
  sctx.fillStyle = "#fff"; sctx.font = "bold 14px sans-serif"; sctx.fillText("OK!!!", x + pw / 2, y + 103);
  sctx.fillStyle = "#64748b"; sctx.font = "11px sans-serif"; sctx.fillText(T("popupClose", { s: Math.ceil(w.t) }), x + pw / 2, y + ph - 8);
  sctx.textAlign = "left";
}
function drawMessages() {
  sctx.font = "600 15px ui-sans-serif, system-ui, sans-serif"; sctx.textAlign = "left";
  messages.forEach((m, i) => {
    sctx.globalAlpha = Math.min(1, m.t * 2);
    sctx.fillStyle = "#000"; sctx.fillText(m.text, 13, 25 + i * 20);
    sctx.fillStyle = "#facc15"; sctx.fillText(m.text, 12, 24 + i * 20);
  });
  sctx.globalAlpha = 1;
}
function drawMap() {
  const size = Math.min(300 / mapW, 300 / mapH), ox = SW - mapW * size - 12, oy = 12;
  sctx.fillStyle = "rgba(5,8,12,.8)"; sctx.fillRect(ox - 6, oy - 6, mapW * size + 12, mapH * size + 12);
  const col = { R: "#e04a4a", B: "#3b82f6", Y: "#facc15", D: "#f5a524", X: "#4ade80", M: "#60a5fa", N: "#475569", U: "#ff4d4d", Q: "#15803d" };
  for (let y = 0; y < mapH; y++) {
    for (let x = 0; x < mapW; x++) {
      if (!seen[y * mapW + x]) continue;
      const c = map[y][x];
      sctx.fillStyle = c === "." ? "#1c2632" : col[c] || "#5b8db8";
      sctx.fillRect(ox + x * size, oy + y * size, size - 0.5, size - 0.5);
    }
  }
  const px = ox + player.x * size, py = oy + player.y * size;
  sctx.fillStyle = "#fff"; sctx.beginPath();
  sctx.moveTo(px + Math.cos(player.a) * size, py + Math.sin(player.a) * size);
  sctx.lineTo(px + Math.cos(player.a + 2.5) * size * 0.7, py + Math.sin(player.a + 2.5) * size * 0.7);
  sctx.lineTo(px + Math.cos(player.a - 2.5) * size * 0.7, py + Math.sin(player.a - 2.5) * size * 0.7);
  sctx.fill();
}

/* ===================================================== neon dashboard (redesign phase 2) */
const PAL = FW_THEME.palette;
const FONT_D = '"Chakra Petch", "IBM Plex Sans", system-ui, sans-serif';
const FONT_M = '"IBM Plex Mono", ui-monospace, Consolas, monospace';
const FONT_T = '"IBM Plex Sans", system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
function famOf(key) { const t = FW_THEME.threats[key]; return t ? FW_THEME.families[t.family] : null; }
function famColor(key) { const f = famOf(key); return f ? PAL[f.color] : PAL.mute; }
function kindColor(kind) {
  if (FW_THEME.families[kind]) return PAL[FW_THEME.families[kind].color];
  return { good: PAL.green, warn: PAL.amber, threat: PAL.red }[kind] || PAL.ink;
}
function neonGlow(color, blur, fn) { sctx.save(); sctx.shadowColor = color; sctx.shadowBlur = blur; fn(); sctx.restore(); }
function segments(x, y, n, on, color, w = 14, h = 11) {
  for (let i = 0; i < n; i++) {
    if (i < on) neonGlow(color, 6, () => { sctx.fillStyle = color; sctx.fillRect(x + i * (w + 3), y, w, h); });
    else { sctx.fillStyle = "#16214a"; sctx.fillRect(x + i * (w + 3), y, w, h); }
  }
}
function hudText(text, x, y, font, color, align = "left") { sctx.font = font; sctx.fillStyle = color; sctx.textAlign = align; sctx.fillText(text, x, y); sctx.textAlign = "left"; }
function drawHudNeon() {
  const p = player, y0 = VIEW_H, def = WEAPONS[p.cur];
  const bg = sctx.createLinearGradient(0, y0, 0, SH);
  bg.addColorStop(0, "#081028"); bg.addColorStop(1, "#03050c");
  sctx.fillStyle = bg; sctx.fillRect(0, y0, SW, SH - y0);
  neonGlow(PAL.cyan, 10, () => { sctx.fillStyle = PAL.cyan; sctx.fillRect(0, y0, SW, 2); });
  sctx.fillStyle = "#16214a"; for (const x of [252, 388, 516]) sctx.fillRect(x, y0 + 12, 1, 56);
  // integrity and firewall, as segmented meters
  const hpCol = gm ? PAL.amber : p.hp > 50 ? PAL.cyan : p.hp > 25 ? PAL.amber : PAL.red;
  hudText(T("hudHealth"), 16, y0 + 22, `500 10px ${FONT_M}`, PAL.mute);
  hudText(gm ? "GM" : p.hp + "%", 236, y0 + 23, `700 17px ${FONT_D}`, hpCol, "right");
  segments(16, y0 + 29, 12, Math.ceil(clamp(p.hp, 0, 100) / 100 * 12), hpCol);
  hudText(T("hudArmor"), 16, y0 + 56, `500 10px ${FONT_M}`, PAL.mute);
  hudText(p.armor + "%", 236, y0 + 57, `700 17px ${FONT_D}`, PAL.violet, "right");
  segments(16, y0 + 62, 12, Math.ceil(clamp(p.armor, 0, 200) / 200 * 12), PAL.violet, 14, 8);
  drawFaceNeon(320, y0 + 40);
  // weapon, ammo and slots
  hudText(T("w_" + def.key), 402, y0 + 22, `500 10px ${FONT_M}`, PAL.mute);
  hudText(def.ammo ? String(p.ammo[def.ammo]) : "∞", 402, y0 + 50, `700 26px ${FONT_D}`, PAL.ink);
  for (let i = 0; i < 3; i++) {
    const x = 460 + i * 17, on = p.cur === i, have = p.weapons[i];
    sctx.strokeStyle = on ? PAL.cyan : have ? "#2b3f7a" : "#16214a"; sctx.lineWidth = 1.5; sctx.strokeRect(x, y0 + 36, 13, 16);
    hudText(String(i + 1), x + 6.5, y0 + 48, `700 11px ${FONT_M}`, on ? PAL.cyan : have ? PAL.mute : "#2b3f7a", "center");
  }
  segments(402, y0 + 62, 8, def.ammo ? Math.ceil(clamp(p.ammo[def.ammo] / AMMO_MAX[def.ammo], 0, 1) * 8) : 8, PAL.blue, 10, 6);
  // keys, then threats removed (or the wave)
  const kc = { k: PAL.red, b: PAL.blue, y: PAL.amber };
  ["k", "b", "y"].forEach((k, i) => {
    const x = 530 + i * 16;
    sctx.strokeStyle = kc[k]; sctx.lineWidth = 1.5; sctx.strokeRect(x, y0 + 12, 11, 15);
    if (p.keys[k]) neonGlow(kc[k], 8, () => { sctx.fillStyle = kc[k]; sctx.fillRect(x + 2, y0 + 14, 7, 11); });
  });
  if (mode === "survival") {
    hudText(`${T("hudWave")} ${survival.wave}`, 530, y0 + 47, `700 15px ${FONT_D}`, PAL.ink);
    hudText(`${T("score")} ${survival.score}`, 530, y0 + 66, `500 10px ${FONT_M}`, PAL.amber);
  } else {
    hudText(T("hudKills"), 530, y0 + 44, `500 10px ${FONT_M}`, PAL.mute);
    hudText(`${stats.kills}/${stats.total}`, 626, y0 + 45, `700 14px ${FONT_D}`, PAL.ink, "right");
    segments(530, y0 + 52, 8, Math.round(stats.kills / Math.max(1, stats.total) * 8), PAL.amber, 9, 9);
  }
}
/* the CPU face, in neon: it still winces, grins and sweats */
function drawFaceNeon(cx, cy) {
  const p = player, g = sctx;
  const col = gm ? PAL.amber : p.hp > 50 ? PAL.cyan : p.hp > 25 ? PAL.amber : PAL.red;
  g.fillStyle = "#2b3f7a";
  for (let i = 0; i < 5; i++) {
    g.fillRect(cx - 18 + i * 8, cy - 33, 3, 5); g.fillRect(cx - 18 + i * 8, cy + 28, 3, 5);
    g.fillRect(cx - 33, cy - 18 + i * 8, 5, 3); g.fillRect(cx + 28, cy - 18 + i * 8, 5, 3);
  }
  g.fillStyle = "#0b1124"; g.fillRect(cx - 27, cy - 27, 54, 54);
  neonGlow(col, 12, () => {
    g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(cx - 24, cy - 24, 48, 48);
    g.fillStyle = col;
    const ex = p.look * 3;
    if (p.hp <= 0) {
      g.lineWidth = 3;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 10 - 4, cy - 10); g.lineTo(cx + s * 10 + 4, cy - 2); g.moveTo(cx + s * 10 + 4, cy - 10); g.lineTo(cx + s * 10 - 4, cy - 2); g.stroke(); }
    } else if (p.hurtT > 0) { g.fillRect(cx - 15, cy - 6, 10, 3); g.fillRect(cx + 5, cy - 6, 10, 3); }
    else { g.fillRect(cx - 13 + ex, cy - 10, 6, 7); g.fillRect(cx + 7 + ex, cy - 10, 6, 7); }
    g.lineWidth = 3; g.beginPath();
    if (p.grinT > 0) g.arc(cx, cy + 4, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    else if (p.hurtT > 0 || p.hp <= 30) g.arc(cx, cy + 16, 8, 1.15 * Math.PI, 1.85 * Math.PI);
    else { g.moveTo(cx - 8, cy + 10); g.lineTo(cx + 8, cy + 10); }
    g.stroke();
  });
  if (p.hp <= 30 && p.hp > 0) { g.fillStyle = PAL.cyan; g.fillRect(cx + 18, cy - 16, 3, 6); }
}
/* the threat log: timestamped lines, coloured by what happened */
function drawFeed() {
  if (!messages.length) return;
  const lines = messages.map(m => ({ m, time: `${String(Math.floor(m.at / 60)).padStart(2, "0")}:${String(Math.floor(m.at % 60)).padStart(2, "0")}` }));
  sctx.font = `500 12px ${FONT_M}`;
  const tw = sctx.measureText("00:00").width;
  sctx.font = `600 13px ${FONT_T}`;
  const w = Math.min(SW * 0.62, 24 + tw + Math.max(...lines.map(l => sctx.measureText(l.m.text).width)));
  const h = 12 + lines.length * 19;
  const alpha = Math.min(1, Math.max(...messages.map(m => m.t)) * 2);
  sctx.globalAlpha = alpha;
  sctx.fillStyle = "rgba(4,7,18,.78)"; sctx.fillRect(10, 10, w, h);
  sctx.fillStyle = PAL.cyan; sctx.fillRect(10, 10, 2, h);
  lines.forEach(({ m, time }, i) => {
    sctx.globalAlpha = Math.min(1, m.t * 2) * alpha;
    hudText(time, 20, 27 + i * 19, `500 12px ${FONT_M}`, "#5d6f99");
    hudText(m.text, 26 + tw, 27 + i * 19, `600 13px ${FONT_T}`, kindColor(m.kind));
  });
  sctx.globalAlpha = 1;
}
function drawCrosshair() {
  neonGlow(PAL.cyan, 6, () => {
    sctx.strokeStyle = PAL.cyan; sctx.lineWidth = 2;
    const cx = SW / 2, cy = VIEW_H / 2, c = 8;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      sctx.beginPath(); sctx.moveTo(cx + sx * c, cy + sy * 3); sctx.lineTo(cx + sx * c, cy + sy * c); sctx.lineTo(cx + sx * 3, cy + sy * c); sctx.stroke();
    }
  });
}
/* the scan label: family glyph and colour, name and year, threat meter */
function drawTargetNeon() {
  if (popups.some(w => w.ransom)) return;
  const best = crosshairTarget();
  if (!best) return;
  const known = identified.has(best.def.key), fam = famOf(best.def.key), col = known ? famColor(best.def.key) : PAL.mute;
  const label = known ? `${best.hist.name} · ${best.hist.year}` : `??? · ${T("scanning")}`;
  sctx.font = `600 13px ${FONT_M}`;
  const w = sctx.measureText(label).width + (known ? 72 : 34), x = SW / 2 - w / 2, y = VIEW_H / 2 + 18;
  sctx.fillStyle = "rgba(4,7,18,.85)"; sctx.fillRect(x, y, w, 24);
  sctx.strokeStyle = col; sctx.lineWidth = 1.5; sctx.strokeRect(x + 0.5, y + 0.5, w - 1, 23);
  hudText(known && fam ? fam.glyph : "?", x + 13, y + 17, `700 13px ${FONT_T}`, col, "center");
  hudText(label, x + 24, y + 17, `600 13px ${FONT_M}`, PAL.ink);
  if (known) {
    const lv = (FW_THEME.threats[best.def.key] || { level: 0 }).level;
    for (let i = 0; i < 4; i++) { sctx.fillStyle = i < lv ? col : "#26335c"; sctx.fillRect(x + w - 40 + i * 8, y + 8, 5, 9); }
  } else if (scan.e === best) {
    neonGlow(PAL.cyan, 6, () => { sctx.fillStyle = PAL.cyan; sctx.fillRect(x, y + 24, w * Math.min(1, scan.t / SCAN_TIME), 3); });
  }
}
function drawPromptNeon() {
  const hit = castRay(player.x, player.y, Math.cos(player.a), Math.sin(player.a));
  if (hit.dist > 1.6 || !"MXU".includes(hit.c)) return;
  const text = T(hit.c === "M" ? "promptMail" : hit.c === "U" ? "promptPatch" : "promptExit");
  sctx.font = `600 14px ${FONT_T}`;
  const w = sctx.measureText(text).width + 40, x = SW / 2 - w / 2, y = VIEW_H - 76;
  sctx.fillStyle = "rgba(4,7,18,.85)"; sctx.fillRect(x, y, w, 28);
  sctx.strokeStyle = PAL.amber; sctx.lineWidth = 1.5; sctx.strokeRect(x + 0.5, y + 0.5, w - 1, 27);
  hudText("E", x + 14, y + 19, `700 13px ${FONT_M}`, PAL.amber, "center");
  hudText(text, x + 26, y + 19, `600 14px ${FONT_T}`, PAL.ink);
}
function drawBossBarNeon() {
  const b = enemies.find(e => e.def.boss && !e.dead && e.awake);
  if (!b) return;
  const w = 320, x = SW / 2 - w / 2, y = VIEW_H - 36, frac = clamp(b.hp / (b.def.hp * (b.hpScale || 1)), 0, 1);
  sctx.fillStyle = "rgba(4,7,18,.85)"; sctx.fillRect(x - 8, y - 6, w + 16, 32);
  hudText(`▲ ${b.hist.name} · ${b.hist.year}`, x, y + 7, `700 12px ${FONT_D}`, PAL.red);
  hudText(FW_THEME.levels[4][lang] || FW_THEME.levels[4].en, x + w, y + 7, `500 10px ${FONT_M}`, PAL.mute, "right");
  sctx.fillStyle = "#2a0d18"; sctx.fillRect(x, y + 13, w, 7);
  neonGlow(PAL.red, 10, () => { sctx.fillStyle = PAL.red; sctx.fillRect(x, y + 13, w * frac, 7); });
}
function drawMapNeon() {
  const size = Math.min(300 / mapW, 300 / mapH), ox = SW - mapW * size - 12, oy = 12;
  sctx.fillStyle = "rgba(4,7,18,.85)"; sctx.fillRect(ox - 6, oy - 6, mapW * size + 12, mapH * size + 12);
  sctx.strokeStyle = PAL.line; sctx.lineWidth = 1; sctx.strokeRect(ox - 5.5, oy - 5.5, mapW * size + 11, mapH * size + 11);
  const col = { R: PAL.red, B: PAL.blue, Y: PAL.amber, D: "#4d6bb3", X: PAL.green, M: PAL.cyan, N: "#3a4a75", U: PAL.red, Q: PAL.green };
  for (let y = 0; y < mapH; y++) for (let x = 0; x < mapW; x++) {
    if (!seen[y * mapW + x]) continue;
    const c = map[y][x];
    sctx.fillStyle = c === "." ? "#0c1633" : col[c] || "#1f3a7a";
    sctx.fillRect(ox + x * size, oy + y * size, size - 0.5, size - 0.5);
  }
  const px = ox + player.x * size, py = oy + player.y * size;
  neonGlow(PAL.cyan, 8, () => {
    sctx.fillStyle = PAL.cyan; sctx.beginPath();
    sctx.moveTo(px + Math.cos(player.a) * size, py + Math.sin(player.a) * size);
    sctx.lineTo(px + Math.cos(player.a + 2.5) * size * 0.7, py + Math.sin(player.a + 2.5) * size * 0.7);
    sctx.lineTo(px + Math.cos(player.a - 2.5) * size * 0.7, py + Math.sin(player.a - 2.5) * size * 0.7);
    sctx.fill();
  });
}

function present() {
  render();
  if (PRESENT[style]) PRESENT[style]();
  else { sctx.imageSmoothingEnabled = false; sctx.drawImage(view, 0, 0, SW, VIEW_H); }
  sctx.imageSmoothingEnabled = false;
  if (screenFlash.t > 0) { sctx.fillStyle = screenFlash.color; sctx.fillRect(0, 0, SW, VIEW_H); }
  for (const w of popups) (w.ransom ? drawRansomNote : drawPopup)(w);
  const neonUI = theme === "neon";
  if (state === "play" && neonUI) drawTags();
  if (state === "play") { drawHitMarkers(); (neonUI ? drawBossBarNeon : drawBossBar)(); }
  if (state === "play" && neonUI) drawCrosshair();
  else if (state === "play") {
    sctx.fillStyle = "rgba(255,255,255,.7)";
    sctx.fillRect(SW / 2 - 1, VIEW_H / 2 - 6, 2, 4); sctx.fillRect(SW / 2 - 1, VIEW_H / 2 + 2, 2, 4);
    sctx.fillRect(SW / 2 - 6, VIEW_H / 2 - 1, 4, 2); sctx.fillRect(SW / 2 + 2, VIEW_H / 2 - 1, 4, 2);
  }
  if (state === "play") { (neonUI ? drawTargetNeon : drawTarget)(); (neonUI ? drawPromptNeon : drawPrompt)(); }
  if (showMap) (neonUI ? drawMapNeon : drawMap)();
  (neonUI ? drawFeed : drawMessages)();
  (neonUI ? drawHudNeon : drawHud)();
  if (gm) {
    sctx.font = "bold 12px ui-monospace, Consolas, monospace"; sctx.textAlign = "right";
    const t = T("gmBadge"), w = sctx.measureText(t).width + 14;
    sctx.fillStyle = "rgba(5,8,12,.75)"; sctx.fillRect(SW - w - 8, VIEW_H - 26, w, 20);
    sctx.fillStyle = theme === "neon" ? PAL.amber : "#facc15"; sctx.fillText(t, SW - 15, VIEW_H - 11);
    sctx.textAlign = "left";
  }
}

/* ================================================================ threats */
let cardTimer = 0;
function meetThreat(key, e) {
  if (!intel.has(key)) { intel.add(key); save(INTEL_KEY, [...intel]); }
  if (shownThisSession.has(key)) return;
  shownThisSession.add(key);
  const [name, text] = THREATS[key][lang];
  $("fw-card-kicker").textContent = T("newThreat");
  $("fw-card-name").textContent = name;
  $("fw-card-name").append(" ", threatBadge(key));
  const t3 = FW_THEME.threats[key];
  $("fw-card").style.setProperty("--fam", t3 ? FW_THEME.palette[FW_THEME.families[t3.family].color] : "");
  const names = FW_HISTORY.filter(h => h.kind === key).map(h => `${h.name} (${h.year})`).join(", ");
  $("fw-card-text").textContent = `${text} ${T("examples", { list: names })}`;
  const art = $("fw-card-art").getContext("2d"), ch = Object.keys(ENEMY).find(c => ENEMY[c].key === key);
  art.clearRect(0, 0, 64, 64); art.drawImage((e ? spritesFor(e) : SPR.enemy[ch])[0].canvas, 0, 0);
  $("fw-card").classList.remove("hidden");
  clearTimeout(cardTimer);
  cardTimer = setTimeout(() => $("fw-card").classList.add("hidden"), 8000);
}

/* ================================================================== flow */
function fmtTime(s) { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
function statsHtml() {
  return `<span>${T("kills")} <b>${stats.kills}/${stats.total}</b></span>` +
         `<span>${T("items")} <b>${stats.items}/${stats.itemTotal}</b></span>` +
         (stats.phishTotal ? `<span>${T("phishStat")} <b>${stats.phishOk}/${stats.phishTotal}</b></span>` : "") +
         (stats.quizTotal ? `<span>${T("quizStat")} <b>${stats.quizOk}/${stats.quizTotal}</b></span>` : "") +
         (stats.patchTotal ? `<span>${T("patchStat")} <b>${stats.patched}/${stats.patchTotal}</b></span>` : "") +
         `<span>${T("time")} <b>${fmtTime(stats.time)}</b></span>` +
         `<span>${T("difficulty")} <b>${T("d_" + difficulty).split("|")[0]}</b></span>`;
}
/* three stars: finish; remove 75%; judge every email right and pass the quiz */
function starChecks() {
  return [
    true,
    stats.kills >= Math.ceil(stats.total * 0.75),
    stats.phishOk === stats.phishTotal && stats.quizOk >= Math.min(2, stats.quizTotal)
  ];
}
function starsHtml() {
  const checks = starChecks(), n = checks.filter(Boolean).length;
  return `<p class="stars">${"\u2605".repeat(n)}${"\u2606".repeat(3 - n)}</p><ul class="fw-checks">` +
    checks.map((ok, i) => `<li class="${ok ? "ok" : ""}">${ok ? "\u2713" : "\u2717"} ${T("star" + (i + 1))}</li>`).join("") + "</ul>";
}

/* ---- Incident Response: endless waves, an upgrade between each */
const UPGRADES = {
  firewall: p => { p.armor = Math.min(200, p.armor + 75); },
  patch: p => { p.hp = Math.min(100, p.hp + 40); },
  sig: p => { p.dmgMul += 0.25; },
  clock: p => { p.coolMul *= 0.85; },
  ammo: p => { p.ammo.sig = Math.min(AMMO_MAX.sig, p.ammo.sig + 20); p.ammo.cells = Math.min(AMMO_MAX.cells, p.ammo.cells + 80); },
  backup: p => { p.backup = true; }
};
const WAVE_KINDS = ["v", "w", "s", "o", "t", "d", "n", "r", "l", "m", "x"];
function startSurvival() {
  lookIndex = 3;
  phoneFullscreen();
  loadMap(FW_ARENA, sectorLook(3), { hp: 100, armor: 50, weapons: [true, true, true], ammo: { sig: 20, cells: 80 }, cur: 1 });
  mode = "survival"; levelIndex = -1;
  survival = { wave: 0, score: 0, choices: [], best: survivalBest() };
  state = "play"; hideOverlay(); $("fw-card").classList.add("hidden");
  nextWave();
  grabPointer();
}
function randomFloor(minDist) {
  for (let k = 0; k < 300; k++) {
    const x = 1 + Math.floor(Math.random() * (mapW - 2)), y = 1 + Math.floor(Math.random() * (mapH - 2));
    if (tile(x, y) !== "." || Math.hypot(x + 0.5 - player.x, y + 0.5 - player.y) < minDist) continue;
    if (enemies.some(e => !e.dead && Math.hypot(e.x - x - 0.5, e.y - y - 0.5) < 0.8)) continue;
    return [x + 0.5, y + 0.5];
  }
  return null;
}
function nextWave() {
  const w = ++survival.wave;
  enemies = enemies.filter(e => !e.dead);              // clear the old remains
  const kinds = WAVE_KINDS.slice(0, Math.min(WAVE_KINDS.length, 2 + w));
  const count = 3 + w * 2;
  for (let i = 0; i < count; i++) {
    const spot = randomFloor(7); if (!spot) break;
    const e = spawnEnemy(kinds[Math.floor(Math.random() * kinds.length)], spot[0], spot[1]);
    e.awake = true; e.disguised = false;
  }
  if (w % 5 === 0) {                                  // a boss every fifth wave
    const spot = randomFloor(8);
    if (spot) { const b = spawnEnemy("LWK"[(w / 5 - 1) % 3], spot[0], spot[1]); b.hpScale = (0.5 + w * 0.02) * D().hp; b.hp = b.def.hp * b.hpScale; b.awake = true; }
  }
  for (let i = 0; i < 2; i++) {                       // a couple of supplies each wave
    const spot = randomFloor(3);
    if (spot) items.push({ ch: "hacH"[Math.floor(Math.random() * 4)], x: spot[0], y: spot[1], taken: false });
  }
  stats.total = enemies.length; stats.kills = 0;
  say(T("waveStart", { n: w })); Sound.play("wake");
}
function updateSurvival() {
  if (enemies.some(e => !e.dead)) return;
  survival.score += survival.wave * 50;
  survival.choices = Object.keys(UPGRADES).filter(k => k !== "backup" || !player.backup).sort(() => Math.random() - 0.5).slice(0, 3);
  state = "upgrade"; mouseDown = false; keys.clear();
  releasePointer(); Sound.play("exit"); showOverlay();
}
function pickUpgrade(k) {
  UPGRADES[k](player);
  state = "play"; hideOverlay(); grabPointer();
  nextWave();
}
const survivalKey = () => difficulty === "normal" ? "firewall3d.survival" : "firewall3d.survival." + difficulty;
function survivalBest() { return load(survivalKey(), { wave: 0, score: 0 }); }

/* ---- phishing terminals */
function openMail(mx, my) {
  mail = { mx, my, m: nextEmail(), answered: false };
  state = "mail"; keys.clear(); mouseDown = false; touch.fire = false;
  releasePointer(); showOverlay();
}
function judgeMail(saysPhish) {
  const m = mail.m;
  mail.answered = true;
  mail.right = saysPhish === m.phish;
  mail.opened = !saysPhish;
  map[mail.my][mail.mx] = "N";
  if (mail.right) { stats.phishOk++; Sound.play("weapon"); } else Sound.play("denied");
  state = "verdict"; showOverlay();
}
function closeMail() {
  const m = mail.m;
  state = "play"; hideOverlay(); grabPointer();
  if (mail.right) { player.armor = Math.min(200, player.armor + 25); player.grinT = 1.5; say(T("rewardRight"), "good"); flash("rgba(74,222,128,.25)", 0.2); }
  else if (m.phish) {                          // opened a phishing email: a Trojan walks in
    const spot = freeSpotNear(player.x, player.y);
    if (spot) { const t = spawnEnemy("t", spot[0], spot[1], true); t.disguised = false; t.awake = true; t.cd = 1; stats.total++; }
    say(T("phishOpened"), "threat"); Sound.play("reveal"); flash("rgba(220,30,30,.3)", 0.25);
  } else say(T("safeReported"), "warn");
  mail = null;
}
/* the words each clue points at, numbered to match the list under the email */
function markText(el, text, marks) {
  const hits = [];
  (marks || []).forEach((k, n) => {
    if (!k) return;
    for (let i = text.indexOf(k); i >= 0; i = text.indexOf(k, i + k.length)) hits.push([i, i + k.length, n]);
  });
  hits.sort((a, b) => a[0] - b[0]);
  let at = 0;
  for (const [s, e, n] of hits) {
    if (s < at) continue;
    el.append(text.slice(at, s));
    const mk = document.createElement("mark"); mk.dataset.n = n + 1; mk.textContent = text.slice(s, e);
    el.append(mk); at = e;
  }
  el.append(text.slice(at));
}
function mailHtml(m, marked) {
  const box = document.createElement("div"); box.className = "fw-mail";
  const head = document.createElement("div"); head.className = "fw-mail-head";
  const t = m[lang] || m.en, marks = marked && m.marks ? m.marks[lang] || m.marks.en : null;
  if (marks) box.classList.add(m.phish ? "mh-flagged" : "mh-safe");
  const put = (el, value) => marks ? markText(el, value, marks) : (el.textContent = value);
  const row = (label, value) => { const d = document.createElement("div"); const l = document.createElement("span"); l.textContent = label + ": "; const v = document.createElement("b"); put(v, value); d.append(l, v); return d; };
  head.append(row(T("mailFrom"), m.from), row(T("mailSubject"), t.subject));
  const body = document.createElement("p"); put(body, t.body);
  box.append(head, body);
  if (t.attach) { const a = document.createElement("div"); a.className = "fw-attach"; a.append("\ud83d\udcce " + T("mailAttach") + ": "); put(a, t.attach); box.append(a); }
  return box;
}

/* ---- the security check after each sector */
function startQuiz() {
  const here = [...new Set(enemies.map(e => e.def.key))].sort(() => Math.random() - 0.5);
  const all = Object.keys(QUIZ);
  const picks = here.slice(0, 3);
  for (const k of all.sort(() => Math.random() - 0.5)) if (picks.length < 3 && !picks.includes(k)) picks.push(k);
  quiz = {
    i: 0, answered: false,
    qs: picks.map(k => ({ k, options: [k, ...all.filter(o => o !== k).sort(() => Math.random() - 0.5).slice(0, 2)].sort(() => Math.random() - 0.5) }))
  };
  stats.quizOk = 0; stats.quizTotal = quiz.qs.length;
  state = "quiz"; showOverlay();
}
function answerQuiz(choice, buttons, replay = false) {
  if (quiz.answered && !replay) return;
  quiz.answered = true; quiz.choice = choice;
  const q = quiz.qs[quiz.i], right = choice === q.k;
  if (!replay) { if (right) { stats.quizOk++; Sound.play("pickup"); } else Sound.play("denied"); }
  for (const b of buttons) {
    b.disabled = true;
    if (b.dataset.k === q.k) b.classList.add("right");
    else if (b.dataset.k === choice) b.classList.add("wrong");
  }
  const note = document.createElement("p"); note.className = "fw-quiz-note " + (right ? "ok" : "bad");
  note.textContent = right ? T("quizRight") : T("quizWrong", { a: THREATS[q.k][lang][0] });
  $("fw-ov-extra").append(note);
  const b1 = $("fw-ov-primary");
  b1.hidden = false; b1.focus();
  b1.textContent = quiz.i < quiz.qs.length - 1 ? T("quizNext") : T("quizDone");
  b1.onclick = () => {
    if (quiz.i < quiz.qs.length - 1) { quiz.i++; quiz.answered = false; showOverlay(); }
    else finishResults();
  };
}
function finishResults() {
  const i = levelIndex, n = starChecks().filter(Boolean).length;
  if (!gm) {
    progress.stars = progress.stars || {};
    progress.stars[i] = Math.max(progress.stars[i] || 0, n);
    save(PROGRESS_KEY, progress);
  }
  quiz = null;
  state = i === FW_LEVELS.length - 1 ? "win" : "clear";
  showOverlay();
}
function finishLevel() {
  Sound.play("exit");
  const i = levelIndex;
  progress.unlocked = Math.max(progress.unlocked, Math.min(FW_LEVELS.length, i + 2));
  const prev = progress.best[i];
  if (!gm && (!prev || stats.time < prev)) progress.best[i] = Math.round(stats.time);
  save(PROGRESS_KEY, progress);
  releasePointer();
  startQuiz();
}
function die() {
  state = "dead";
  if (mode === "survival" && !gm) {
    const best = survivalBest();
    survival.best = { wave: Math.max(best.wave, survival.wave), score: Math.max(best.score, survival.score) };
    save(survivalKey(), survival.best);
  }
  releasePointer();
  setTimeout(showOverlay, 700);
}
const coarse = matchMedia("(pointer: coarse)");
/* On a phone, starting a game goes full screen and asks for landscape. Both
   are optional: a browser that refuses simply keeps the normal page. */
function phoneFullscreen() {
  if (!coarse.matches || document.fullscreenElement || document.webkitFullscreenElement) return;
  const root = document.documentElement, req = root.requestFullscreen || root.webkitRequestFullscreen;
  if (!req) return;
  document.body.classList.add("fs");
  try {
    const r = req.call(root, { navigationUI: "hide" });
    const lock = () => { try { const o = window.screen.orientation, l = o && o.lock && o.lock("landscape"); if (l && l.catch) l.catch(() => {}); } catch (e) { /* not supported */ } };
    if (r && r.then) r.then(lock, () => { document.body.classList.remove("fs"); applyText(); }); else lock();
  } catch (e) { document.body.classList.remove("fs"); }
  applyText();
}
function restartCurrent() {
  if (mode === "survival") startSurvival(); else startLevel(levelIndex, levelStart);
}
function startLevel(i, loadout) {
  phoneFullscreen();
  loadLevel(i, loadout || defaultLoadout(i));
  state = "play";
  hideOverlay();
  say(FW_LEVELS[i].name[lang]);
  $("fw-card").classList.add("hidden");
  grabPointer();
}
function pause() {
  if (state !== "play") return;
  state = "paused"; keys.clear(); mouseDown = false;
  showOverlay();
}
function resume() {
  if (state !== "paused") return;
  state = "play"; hideOverlay(); grabPointer();
}

function familyChips(keys) {
  const row = document.createElement("div"); row.className = "mh-fams";
  const fams = [...new Set(keys.map(k => FW_THEME.threats[k] && FW_THEME.threats[k].family).filter(Boolean))];
  for (const f of Object.keys(FW_THEME.families).filter(f => fams.includes(f))) {
    const fam = FW_THEME.families[f], chip = document.createElement("span");
    chip.className = "mh-chip"; chip.style.color = FW_THEME.palette[fam.color];
    chip.textContent = `${fam.glyph} ${fam[lang] || fam.en}`;
    row.append(chip);
  }
  return row;
}
function sectorKinds(i) {
  const kinds = new Set();
  for (const row of FW_LEVELS[i].map) for (const c of row) if (ENEMY[c]) kinds.add(ENEMY[c].key);
  return [...kinds];
}
function labelled(text, el) {
  const box = document.createElement("div"); box.className = "mh-section";
  const h = document.createElement("p"); h.className = "mh-label"; h.textContent = text;
  box.append(h, el); return box;
}
let extraAfter = null;
function showOverlay() {
  const ov = $("fw-overlay"), L = FW_LEVELS[levelIndex];
  const title = $("fw-ov-title"), text = $("fw-ov-text"), st = $("fw-ov-stats"), extra = $("fw-ov-extra");
  const b1 = $("fw-ov-primary"), b2 = $("fw-ov-secondary");
  st.innerHTML = ""; extra.innerHTML = ""; b1.hidden = false; b2.hidden = false;
  const after = $("fw-ov-after"); after.innerHTML = "";
  $("fw-ov-kicker").textContent = state === "menu" ? T("consoleKicker") : "";
  $("fw-overlay").dataset.state = state;
  if (state === "menu") {
    title.textContent = T("menuTitle");
    text.textContent = T("menuText");
    const i = Math.min(progress.unlocked, FW_LEVELS.length) - 1;
    const card = document.createElement("div"); card.className = "mh-mission";
    const k = document.createElement("p"); k.className = "mh-label"; k.textContent = T("nextMission", { n: i + 1 });
    const name = document.createElement("h3"); name.textContent = FW_LEVELS[i].name[lang];
    const brief = document.createElement("p"); brief.textContent = FW_LEVELS[i].brief[lang];
    card.append(k, name, brief, familyChips(sectorKinds(i)));
    extra.append(card);
    b1.textContent = T("start"); b1.onclick = () => startLevel(i);
    b2.textContent = T("pickLevel"); b2.onclick = openLevels;
    after.append(labelled(T("difficulty"), difficultyChips()));
    after.append(labelled(T("styleLabel"), styleChips()));
    const best = survivalBest();
    const sv = document.createElement("div"); sv.className = "fw-survival-pitch";
    const sp = document.createElement("p"); sp.className = "muted";
    sp.textContent = T("survivalText") + (best.wave ? " " + T("survivalBest", { w: best.wave, s: best.score }) : "");
    const sb = document.createElement("button"); sb.className = "btn"; sb.textContent = T("survivalStart"); sb.onclick = startSurvival;
    sv.append(sp, sb);
    after.append(labelled(T("endlessLabel"), sv));
  } else if (state === "mail") {
    title.textContent = T("mailTitle");
    text.textContent = T("mailText");
    extra.append(mailHtml(mail.m));
    b1.textContent = T("reportBtn"); b1.onclick = () => judgeMail(true);
    b2.textContent = T("openBtn"); b2.onclick = () => judgeMail(false);
  } else if (state === "verdict") {
    title.textContent = mail.right ? T("mailRight") : T("mailWrong");
    text.textContent = mail.m.phish ? T("wasPhish") : T("wasSafe");
    const ul = document.createElement("ol"); ul.className = "fw-clues mh-clues " + (mail.m.phish ? "mh-flagged" : "mh-safe");
    const marks = mail.m.marks ? mail.m.marks[lang] || mail.m.marks.en : [];
    (mail.m.clues[lang] || mail.m.clues.en).forEach((c, n) => {
      const li = document.createElement("li"); li.textContent = c;
      if (marks[n]) li.dataset.n = n + 1; else li.classList.add("nomark");
      ul.append(li);
    });
    const lab = document.createElement("p"); lab.className = "mh-label"; lab.textContent = T(mail.m.phish ? "redFlags" : "safeSigns");
    extra.append(mailHtml(mail.m, true), lab, ul);
    b1.textContent = T("carryOn"); b1.onclick = closeMail;
    b2.hidden = true;
  } else if (state === "quiz") {
    const q = quiz.qs[quiz.i];
    title.textContent = T("quizTitle", { n: quiz.i + 1, t: quiz.qs.length });
    text.textContent = T("quizAsk");
    const clue = document.createElement("p"); clue.className = "fw-clue"; clue.textContent = QUIZ[q.k][lang] || QUIZ[q.k].en;
    const opts = document.createElement("div"); opts.className = "fw-options";
    const buttons = q.options.map(k => {
      const b = document.createElement("button"); b.className = "btn fw-option"; b.dataset.k = k;
      b.textContent = THREATS[k][lang][0];
      b.onclick = () => answerQuiz(k, buttons);
      return b;
    });
    opts.append(...buttons);
    extra.append(clue, opts);
    b1.hidden = true; b2.hidden = true;
    if (quiz.answered) answerQuiz(quiz.choice, buttons, true);   // redrawn after a language switch
  } else if (state === "paused") {
    after.append(labelled(T("difficulty"), difficultyChips()));
    after.append(labelled(T("styleLabel"), styleChips()));
    title.textContent = T("paused");
    text.textContent = T(coarse.matches ? "pausedTouch" : "pausedText");
    st.innerHTML = statsHtml();
    b1.textContent = T("resume"); b1.onclick = resume;
    b2.textContent = T("restart"); b2.onclick = restartCurrent;
  } else if (state === "dead" && mode === "survival") {
    title.textContent = T("survivalOver");
    text.textContent = T("survivalOverText", { w: survival.wave, s: survival.score, bw: survival.best.wave, bs: survival.best.score });
    b1.textContent = T("retry"); b1.onclick = startSurvival;
    b2.textContent = T("backToMenu"); b2.onclick = () => { loadLevel(0, defaultLoadout(0)); state = "menu"; showOverlay(); };
  } else if (state === "upgrade") {
    title.textContent = T("waveClear", { n: survival.wave });
    text.textContent = T("chooseUpgrade");
    st.innerHTML = `<span>${T("score")} <b>${survival.score}</b></span>`;
    const opts = document.createElement("div"); opts.className = "fw-options fw-upgrades";
    for (const k of survival.choices) {
      const [name, desc] = T("up_" + k).split("|");
      const b = document.createElement("button"); b.className = "btn fw-option";
      const strong = document.createElement("strong"); strong.textContent = name;
      const small = document.createElement("span"); small.textContent = desc;
      b.append(strong, small); b.onclick = () => pickUpgrade(k);
      opts.append(b);
    }
    extra.append(opts);
    b1.hidden = true; b2.hidden = true;
  } else if (state === "dead") {
    title.textContent = T("dead");
    text.textContent = T("deadText");
    st.innerHTML = statsHtml();
    b1.textContent = T("retry"); b1.onclick = () => startLevel(levelIndex, levelStart);
    b2.textContent = T("pickLevel"); b2.onclick = openLevels;
  } else if (state === "clear") {
    const next = FW_LEVELS[levelIndex + 1];
    title.textContent = `${T("clear")} — ${L.name[lang]}`;
    text.textContent = `${T("level", { n: levelIndex + 2 })}: ${next.name[lang]}. ${next.brief[lang]}`;
    st.innerHTML = statsHtml();
    extra.innerHTML = starsHtml();
    const carry = snapshot(player);
    b1.textContent = T("next"); b1.onclick = () => startLevel(levelIndex + 1, carry);
    b2.textContent = T("pickLevel"); b2.onclick = openLevels;
  } else if (state === "win") {
    title.textContent = T("win");
    text.textContent = T("winText");
    st.innerHTML = statsHtml();
    extra.innerHTML = starsHtml();
    b1.textContent = T("intel"); b1.onclick = openIntel;
    b2.textContent = T("playAgain"); b2.onclick = () => startLevel(0);
  }
  if (extraAfter) { extra.append(extraAfter); extraAfter = null; }
  if (gm && (state === "clear" || state === "win" || state === "upgrade")) {
    const note = document.createElement("p"); note.className = "fw-gm-note"; note.textContent = T("gmNoRecord");
    extra.append(note);
  }
  if (state === "menu" || state === "dead" || state === "clear") {
    // the briefing for the level about to be played
    const i = -1;                            // the menu shows its briefing in the mission card
    if (i >= 0) { const brief = document.createElement("p"); brief.textContent = FW_LEVELS[i].brief[lang]; extra.append(brief); }
  }
  ov.classList.remove("hidden");
}
function hideOverlay() { $("fw-overlay").classList.add("hidden"); }

function styleChips() {                    // a row of style buttons, for menus and the pause screen
  const row = document.createElement("div"); row.className = "fw-style-chips";
  for (const s of STYLES) {
    const b = document.createElement("button");
    b.className = "btn fw-chip" + (s === style ? " on" : "");
    b.textContent = T("st_" + s).split("|")[0];
    b.setAttribute("aria-pressed", String(s === style));
    b.onclick = () => { setStyle(s); showOverlay(); };
    row.append(b);
  }
  return row;
}
function openStyles() {
  pause();
  const list = $("fw-style-list"); list.innerHTML = "";
  for (const s of STYLES) {
    const [name, desc] = T("st_" + s).split("|");
    const b = document.createElement("button");
    b.className = "level-card fw-style-card" + (s === style ? " on" : "");
    b.innerHTML = `<span class="t"></span><span class="best"></span>`;
    b.querySelector(".t").textContent = name; b.querySelector(".best").textContent = desc;
    b.onclick = () => { setStyle(s); $("fw-style-dialog").close(); if (state !== "play") showOverlay(); };
    list.append(b);
  }
  $("fw-style-title").textContent = T("styleTitle");
  $("fw-style-sub").textContent = T("styleSub");
  $("fw-style-dialog").showModal();
}
function openLevels() {
  const list = $("fw-level-list"); list.innerHTML = "";
  FW_LEVELS.forEach((L, i) => {
    const b = document.createElement("button");
    b.className = "level-card";
    b.disabled = i >= progress.unlocked;
    const best = progress.best[i] != null ? T("best", { t: fmtTime(progress.best[i]) }) : (b.disabled ? T("locked") : "");
    const got = (progress.stars || {})[i] || 0;
    const stars = got ? `<span class="stars">${"\u2605".repeat(got)}${"\u2606".repeat(3 - got)}</span>` : "";
    b.innerHTML = `<span class="n">${T("level", { n: i + 1 })}</span><span class="t">${L.name[lang]}</span>${stars}<span class="best">${best}</span>`;
    b.onclick = () => { $("fw-levels-dialog").close(); startLevel(i); };
    list.appendChild(b);
  });
  const sb = document.createElement("button"), best = survivalBest();
  sb.className = "level-card";
  sb.innerHTML = `<span class="n">${T("endless")}</span><span class="t">${T("survival")}</span><span class="best">${best.wave ? T("survivalBest", { w: best.wave, s: best.score }) : ""}</span>`;
  sb.onclick = () => { $("fw-levels-dialog").close(); startSurvival(); };
  list.appendChild(sb);
  $("fw-levels-dialog").showModal();
}
/* a family glyph chip and a four-step threat meter */
function threatBadge(key) {
  const t3 = FW_THEME.threats[key], span = document.createElement("span");
  span.className = "mh-badge";
  if (!t3) return span;
  const fam = FW_THEME.families[t3.family];
  span.style.color = FW_THEME.palette[fam.color];
  span.title = `${fam[lang] || fam.en} · ${T("threatLevel")}: ${FW_THEME.levels[t3.level][lang]}`;
  span.textContent = fam.glyph + " " + (fam[lang] || fam.en) + " ";
  const meter = document.createElement("i"); meter.className = "mh-meter"; meter.setAttribute("aria-label", `${T("threatLevel")} ${t3.level}/4`);
  for (let i = 0; i < 4; i++) { const pip = document.createElement("b"); if (i < t3.level) pip.className = "on"; meter.append(pip); }
  span.append(meter, " " + FW_THEME.levels[t3.level][lang]);
  return span;
}
/* the three comic panels: how it gets in, what it does, how to stop it */
function comicWay(g, way, col) {
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.lineJoin = "round"; g.lineCap = "round";
  const cx = 48, cy = 34;
  if (way === "mail") { g.strokeRect(cx - 22, cy - 14, 44, 30); g.beginPath(); g.moveTo(cx - 22, cy - 14); g.lineTo(cx, cy + 3); g.lineTo(cx + 22, cy - 14); g.stroke(); }
  else if (way === "web") { g.beginPath(); g.arc(cx, cy, 20, 0, TAU); g.moveTo(cx - 20, cy); g.lineTo(cx + 20, cy); g.ellipse(cx, cy, 9, 20, 0, 0, TAU); g.stroke(); }
  else if (way === "download") { g.beginPath(); g.moveTo(cx, cy - 22); g.lineTo(cx, cy + 6); g.moveTo(cx - 11, cy - 5); g.lineTo(cx, cy + 6); g.lineTo(cx + 11, cy - 5); g.moveTo(cx - 22, cy + 12); g.lineTo(cx - 22, cy + 20); g.lineTo(cx + 22, cy + 20); g.lineTo(cx + 22, cy + 12); g.stroke(); }
  else if (way === "network") { const n = [[cx - 26, cy - 14], [cx + 26, cy - 14], [cx, cy + 18], [cx, cy - 4]]; g.beginPath(); for (const [x, y] of n.slice(0, 3)) { g.moveTo(n[3][0], n[3][1]); g.lineTo(x, y); } g.stroke(); for (const [x, y] of n) { g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } }
  else if (way === "usb") { g.strokeRect(cx - 10, cy - 22, 20, 14); g.fillRect(cx - 14, cy - 8, 28, 30); g.fillStyle = "#05070f"; g.fillRect(cx - 6, cy - 18, 4, 4); g.fillRect(cx + 2, cy - 18, 4, 4); }
  else { g.strokeRect(cx - 14, cy - 24, 28, 48); g.fillRect(cx - 4, cy + 17, 8, 3); g.fillRect(cx - 8, cy - 14, 7, 7); g.fillRect(cx + 1, cy - 14, 7, 7); g.fillRect(cx - 8, cy - 5, 7, 7); }
}
function comicPanel(n, key, ch, col) {
  const c = makeCanvas(96, 72), g = c.getContext("2d");
  g.fillStyle = "#0b1124"; g.fillRect(0, 0, 96, 72);
  g.fillStyle = "rgba(255,255,255,.07)";
  for (let y = 3; y < 72; y += 6) for (let x = (y % 12 ? 3 : 0); x < 96; x += 6) { g.beginPath(); g.arc(x, y, 1.2, 0, TAU); g.fill(); }
  if (n === 0) comicWay(g, FW_COMICS[key].way, FW_THEME.palette.amber);
  else if (n === 1) {
    g.fillStyle = col; g.globalAlpha = 0.35; g.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 22 : 36; g.lineTo(48 + Math.cos(a) * r, 36 + Math.sin(a) * r * 0.8); }
    g.fill(); g.globalAlpha = 1;
    g.imageSmoothingEnabled = false; g.drawImage(SPR.enemy[ch][1].canvas, 22, 6, 52, 52);
  } else {
    const C = FW_THEME.palette.cyan;
    g.strokeStyle = C; g.lineWidth = 3; g.lineJoin = "round";
    g.beginPath(); g.moveTo(48, 10); g.lineTo(68, 18); g.lineTo(68, 36); g.quadraticCurveTo(68, 54, 48, 62); g.quadraticCurveTo(28, 54, 28, 36); g.lineTo(28, 18); g.closePath(); g.stroke();
    g.strokeStyle = FW_THEME.palette.green; g.beginPath(); g.moveTo(39, 36); g.lineTo(46, 43); g.lineTo(58, 29); g.stroke();
  }
  g.strokeStyle = "#e6f1ff"; g.lineWidth = 2; g.strokeRect(1, 1, 94, 70);
  return c;
}
function comicStrip(key, ch, col) {
  const strip = document.createElement("div"); strip.className = "mh-comic";
  const lines = FW_COMICS[key][lang] || FW_COMICS[key].en, heads = [T("comicIn"), T("comicDo"), T("comicStop")];
  lines.forEach((line, n) => {
    const fig = document.createElement("figure");
    const cap = document.createElement("figcaption");
    const h = document.createElement("b"); h.textContent = heads[n];
    cap.append(h, line);
    const art = comicPanel(n, key, ch, col); art.setAttribute("role", "img"); art.setAttribute("aria-label", `${heads[n]}: ${line}`);
    fig.append(art, cap);
    strip.append(fig);
  });
  return strip;
}
let intelFilter = "all";
function openIntel() {
  const list = $("fw-intel-list"); list.innerHTML = "";
  list.className = "fw-intel-list mh-intel";
  const filters = document.createElement("div"); filters.className = "mh-filters"; filters.setAttribute("role", "group");
  for (const f of ["all", ...Object.keys(FW_THEME.families)]) {
    const fam = FW_THEME.families[f], b = document.createElement("button");
    b.type = "button"; b.className = "mh-chip" + (intelFilter === f ? " on" : "");
    b.setAttribute("aria-pressed", intelFilter === f);
    if (fam) b.style.setProperty("--c", FW_THEME.palette[fam.color]);
    b.textContent = fam ? `${fam.glyph} ${fam[lang] || fam.en}` : T("intelAll");
    b.onclick = () => { intelFilter = f; openIntel(); };
    filters.append(b);
  }
  list.append(filters);
  const listed = new Set();
  for (const [ch, def] of Object.entries(ENEMY)) {
    if (listed.has(def.key)) continue;          // the bosses share a kind with an ordinary monster
    listed.add(def.key);
    const t3 = FW_THEME.threats[def.key];
    if (intelFilter !== "all" && (!t3 || t3.family !== intelFilter)) continue;
    const known = intel.has(def.key), col = t3 ? FW_THEME.palette[FW_THEME.families[t3.family].color] : "#9fb0d4";
    const card = document.createElement("article");
    card.className = "mh-intel-card" + (known ? "" : " locked");
    card.style.setProperty("--fam", col);
    const head = document.createElement("header");
    const c = makeCanvas(64, 64);
    if (known) c.getContext("2d").drawImage(SPR.enemy[ch][0].canvas, 0, 0);
    else { const g = c.getContext("2d"); g.fillStyle = "#3d5171"; g.font = "bold 36px sans-serif"; g.fillText("?", 22, 46); }
    const [name, text] = THREATS[def.key][lang];
    const titles = document.createElement("div");
    const h = document.createElement("h3"); h.textContent = known ? name : "???";
    titles.append(h, threatBadge(def.key));
    head.append(c, titles);
    const p = document.createElement("p"); p.textContent = known ? text : T("unknown");
    card.append(head, p);
    if (known && typeof FW_COMICS !== "undefined" && FW_COMICS[def.key]) card.append(comicStrip(def.key, ch, col));
    list.appendChild(card);
  }
  buildTimeline();
  if (!$("fw-intel-dialog").open) $("fw-intel-dialog").showModal();
}
function buildTimeline() {
  $("fw-timeline-count").textContent = T("removedCount", { n: FW_HISTORY.filter(h => removed.has(h.name)).length, t: FW_HISTORY.length });
  const list = $("fw-timeline"); list.innerHTML = "";
  for (const h of FW_HISTORY) {
    const li = document.createElement("li"), got = removed.has(h.name);
    if (got) li.className = "got";
    const year = document.createElement("span"); year.className = "yr"; year.textContent = h.year;
    const ch = Object.keys(ENEMY).find(c => ENEMY[c].key === h.kind);
    const pic = makeCanvas(64, 64); pic.className = "pic";
    const bossCh = Object.keys(ENEMY).find(c => ENEMY[c].specimen === h.name);
    pic.getContext("2d").drawImage((SPR.variant[h.name] || SPR.enemy[bossCh || ch])[0].canvas, 0, 0);
    const head = document.createElement("b"); head.textContent = h.name;
    const kind = document.createElement("span"); kind.className = "kind k-" + h.kind;
    const t3 = FW_THEME.threats[h.kind], fam = t3 && FW_THEME.families[t3.family];
    kind.textContent = (fam ? fam.glyph + " " : "") + THREATS[h.kind][lang][0];
    if (fam) kind.style.color = FW_THEME.palette[fam.color];
    head.append(" ", kind);
    if (got) { const tick = document.createElement("span"); tick.className = "tick"; tick.textContent = "✓ " + T("removedMark"); head.append(" ", tick); }
    const text = document.createElement("p"); text.textContent = h[lang] || h.en;
    const body = document.createElement("div"); body.append(head, text);
    li.append(year, pic, body);
    list.appendChild(li);
  }
}

/* ================================================================== input */
function grabPointer() {
  if (matchMedia("(pointer: coarse)").matches) return;
  try { const r = screen.requestPointerLock && screen.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* not allowed here */ }
}
function releasePointer() { if (document.pointerLockElement) document.exitPointerLock(); }
const locked = () => document.pointerLockElement === screen;

document.addEventListener("pointerlockchange", () => {
  if (!locked()) { mouseDown = false; if (state === "play") pause(); }
});
document.addEventListener("mousemove", e => {
  if (locked() && state === "play") player.a += e.movementX * 0.0026;
});
screen.addEventListener("mousedown", e => {
  if (e.button !== 0 || state !== "play") return;
  if (!locked() && document.pointerLockElement === null && "requestPointerLock" in screen) {
    grabPointer();
    if (!locked()) mouseDown = true;       // pointer lock refused (an iframe, say): the click still fires
    return;
  }
  mouseDown = true;
});
window.addEventListener("mouseup", () => { mouseDown = false; });
screen.addEventListener("wheel", e => {
  if (state !== "play") return;
  e.preventDefault(); cycleWeapon(e.deltaY > 0 ? 1 : -1);
}, { passive: false });

const GAME_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"]);
window.addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]")) return;
  if (e.code === "KeyF" && !e.ctrlKey && !e.metaKey) { toggleFullscreen(); return; }
  if (state !== "play") {
    const choosing = state === "mail" || state === "upgrade" || (state === "quiz" && !quiz.answered);
    if ((e.code === "Enter" || e.code === "Space") && !choosing && !$("fw-ov-primary").hidden && !$("fw-overlay").classList.contains("hidden")) { e.preventDefault(); $("fw-ov-primary").click(); }
    else if (e.code === "KeyP" && state === "paused") resume();
    return;
  }
  if (GAME_KEYS.has(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.code === "KeyE" || e.code === "Enter") use();
  else if (e.code === "Digit1") selectWeapon(0);
  else if (e.code === "Digit2") selectWeapon(1);
  else if (e.code === "Digit3") selectWeapon(2);
  else if (e.code === "KeyQ") cycleWeapon(1);
  else if (e.code === "KeyM" || e.code === "Tab") showMap = !showMap;
  else if (e.code === "KeyV") setStyle(STYLES[(STYLES.indexOf(style) + 1) % STYLES.length]);
  else if (e.code === "KeyP" || e.code === "Escape") { releasePointer(); pause(); }
});
window.addEventListener("keyup", e => keys.delete(e.code));
window.addEventListener("blur", () => { keys.clear(); mouseDown = false; pause(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });

/* touch: a stick on the left, drag anywhere else on the view to turn */
(function touchControls() {
  const stick = $("fw-stick"), knob = stick.querySelector("span");
  let stickId = null, turnId = null, lastX = 0, lastY = 0;
  stick.addEventListener("touchstart", e => { e.preventDefault(); stickId = e.changedTouches[0].identifier; moveStick(e.changedTouches[0]); }, { passive: false });
  stick.addEventListener("touchmove", e => {
    e.preventDefault();
    for (const t of e.changedTouches) if (t.identifier === stickId) moveStick(t);
  }, { passive: false });
  const endStick = e => {
    for (const t of e.changedTouches) if (t.identifier === stickId) { stickId = null; touch.mx = touch.my = 0; knob.style.transform = ""; }
  };
  stick.addEventListener("touchend", endStick); stick.addEventListener("touchcancel", endStick);
  function moveStick(t) {
    const r = stick.getBoundingClientRect();
    let dx = (t.clientX - r.left - r.width / 2) / (r.width / 2), dy = (t.clientY - r.top - r.height / 2) / (r.height / 2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    touch.mx = Math.abs(dx) > 0.2 ? dx : 0; touch.my = Math.abs(dy) > 0.2 ? dy : 0;
    knob.style.transform = `translate(${dx * 36}px, ${dy * 36}px)`;
  }
  // drag anywhere on the view to turn; the speed is relative to the view's
  // width, so it feels the same on a small phone and a large tablet
  screen.addEventListener("touchstart", e => {
    if (turnId !== null) return;
    const t = e.changedTouches[0]; turnId = t.identifier; lastX = t.clientX; lastY = t.clientY;
  }, { passive: true });
  screen.addEventListener("touchmove", e => {
    if (state === "play") e.preventDefault();            // no page scroll or pull-to-refresh mid-fight
    const w = screen.getBoundingClientRect().width || 400;
    for (const t of e.changedTouches) if (t.identifier === turnId) { touch.turn += (t.clientX - lastX) / w * 3.2; lastX = t.clientX; lastY = t.clientY; }
  }, { passive: false });
  const endTurn = e => { for (const t of e.changedTouches) if (t.identifier === turnId) turnId = null; };
  screen.addEventListener("touchend", endTurn); screen.addEventListener("touchcancel", endTurn);
  for (const b of document.querySelectorAll(".fw-touch-buttons button")) {
    const act = b.dataset.act;
    b.addEventListener("touchstart", e => {
      e.preventDefault(); Sound.ensure();
      if (state !== "play") return;
      b.classList.add("down");
      if (act === "fire") touch.fire = true;
      else if (act === "use") use();
      else if (act === "map") showMap = !showMap;
      else if (act === "pause") pause();
      else cycleWeapon(1);
    }, { passive: false });
    const up = () => { b.classList.remove("down"); if (act === "fire") touch.fire = false; };
    b.addEventListener("touchend", up); b.addEventListener("touchcancel", up);
    b.addEventListener("contextmenu", e => e.preventDefault());
  }
})();

/* ============================================================ game master */
async function sha256(text) {
  if (!(window.crypto && crypto.subtle)) return null;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function setGM(on) {
  gm = on; save(GM_KEY, on);
  if (player && state !== "menu") say(T(on ? "gmOnMsg" : "gmOffMsg"), "warn");
  if (on) Sound.play("weapon");
  applyText();
}
function openGM() {
  pause();
  const d = $("fw-gm-dialog"), err = $("fw-gm-error");
  err.textContent = "";
  $("fw-gm-title").textContent = T(gm ? "gmOnTitle" : "gmTitle");
  $("fw-gm-text").textContent = T(gm ? "gmOnText" : "gmText");
  $("fw-gm-pass").placeholder = T("gmPass");
  $("fw-gm-pass").value = "";
  $("fw-gm-pass").hidden = gm;
  $("fw-gm-ok").textContent = T(gm ? "gmLogout" : "gmLogin");
  $("fw-gm-cancel").textContent = T(gm ? "close" : "gmCancel");
  d.showModal();
  if (!gm) $("fw-gm-pass").focus();
}
$("fw-gm-form").addEventListener("submit", async e => {
  e.preventDefault();
  if (gm) { setGM(false); $("fw-gm-dialog").close(); return; }
  const hash = await sha256($("fw-gm-pass").value);
  if (hash === null) { $("fw-gm-error").textContent = T("gmInsecure"); return; }
  if (hash !== GM_HASH) { $("fw-gm-error").textContent = T("gmWrong"); $("fw-gm-pass").select(); Sound.play("denied"); return; }
  $("fw-gm-dialog").close();
  setGM(true);
});
$("fw-gm-cancel").onclick = () => $("fw-gm-dialog").close();
$("fw-gm").onclick = openGM;
let typed = "";                              // typing "gmlogin" anywhere also opens it
window.addEventListener("keydown", e => {
  if (e.target && /input|textarea/i.test(e.target.tagName)) return;
  if (e.key.length === 1) typed = (typed + e.key.toLowerCase()).slice(-7);
  if (typed === "gmlogin") { typed = ""; openGM(); }
});
if (location.hash === "#gm") setTimeout(openGM, 300);

/* ============================================================ page chrome */
function fullscreenOn() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || document.body.classList.contains("fs"); }
function toggleFullscreen() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    return;
  }
  const root = document.documentElement, req = root.requestFullscreen || root.webkitRequestFullscreen;
  document.body.classList.add("fs");
  if (req) { const r = req.call(root); if (r && r.catch) r.catch(() => {}); }
  applyText();
}
for (const ev of ["fullscreenchange", "webkitfullscreenchange"]) {
  document.addEventListener(ev, () => {
    if (!(document.fullscreenElement || document.webkitFullscreenElement)) document.body.classList.remove("fs");
    applyText();
  });
}
function applyText() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  $("fw-tagline").textContent = T("tagline");
  $("fw-brand").textContent = T("brand");
  $("fw-learn-label").textContent = T("learn");
  $("fw-system-label").textContent = T("system");
  $("fw-back").textContent = T("back");
  $("fw-lang").textContent = T("other");
  $("fw-levels").textContent = T("levels");
  $("fw-intel").textContent = T("intel");
  $("fw-sound").textContent = T(Sound.on ? "soundOn" : "soundOff");
  $("fw-sound").setAttribute("aria-pressed", String(Sound.on));
  $("fw-music").textContent = T(Music.on ? "musicOn" : "musicOff");
  $("fw-style").textContent = T("styleBtn", { s: T("st_" + style).split("|")[0] });
  $("fw-music").setAttribute("aria-pressed", String(Music.on));
  $("fw-full").textContent = T(fullscreenOn() ? "exitFull" : "full");
  $("fw-help").textContent = T("help");
  $("fw-keys").textContent = T(coarse.matches ? "touchKeys" : "keys");
  $("fw-rotate").textContent = T("rotate");
  $("fw-foot").textContent = T("foot");
  $("fw-gm").textContent = gm ? "GM \u2713" : T("gmFooter");
  $("fw-gm").classList.toggle("on", gm);
  $("fw-disclaimer").innerHTML = `<strong>${T("disclaimerTitle")}</strong> ${T("disclaimer")}`;
  $("fw-levels-title").textContent = T("levels");
  $("fw-intel-title").textContent = T("intel");
  $("fw-intel-sub").textContent = T("intelSub");
  $("fw-timeline-btn").textContent = T("timeline");
  $("fw-timeline-title").textContent = T("timelineTitle");
  $("fw-timeline-sub").textContent = T("timelineSub");
  $("fw-source").textContent = T("source");
  $("fw-help-title").textContent = T("help");
  $("fw-help-body").innerHTML = T("helpHtml") + T("helpMore") + `<p class="fw-disclaimer"><strong>${T("disclaimerTitle")}</strong> ${T("disclaimer")}</p>`;
  for (const b of document.querySelectorAll(".fw-close")) b.textContent = T("close");
  if (state !== "play") showOverlay();
}
$("fw-lang").onclick = () => {
  lang = lang === "zh" ? "en" : "zh";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage disabled */ }
  applyText();
};
$("fw-sound").onclick = () => { Sound.on = !Sound.on; save(SOUND_KEY, Sound.on); applyText(); if (Sound.on) Sound.play("pickup"); };
$("fw-full").onclick = toggleFullscreen;
for (const menu of document.querySelectorAll(".mh-menu")) {
  menu.addEventListener("toggle", () => { if (menu.open) for (const o of document.querySelectorAll(".mh-menu")) if (o !== menu) o.open = false; });
  menu.querySelector(".mh-drop").addEventListener("click", e => { if (e.target.closest("button, a") && e.target.id !== "fw-lang") menu.open = false; });
}
document.addEventListener("click", e => { if (!e.target.closest(".mh-menu")) for (const o of document.querySelectorAll(".mh-menu")) o.open = false; });
document.addEventListener("keydown", e => { if (e.key === "Escape") for (const o of document.querySelectorAll(".mh-menu")) if (o.open) { o.open = false; o.querySelector("summary").focus(); } });
$("fw-style").onclick = openStyles;
$("fw-music").onclick = () => { Music.on = !Music.on; save("firewall3d.music", Music.on); applyText(); };
$("fw-levels").onclick = () => { pause(); openLevels(); };
$("fw-intel").onclick = () => { pause(); openIntel(); };
$("fw-timeline-btn").onclick = () => { pause(); openIntel(); $("fw-timeline-title").scrollIntoView(); };
$("fw-help").onclick = () => { pause(); $("fw-help-dialog").showModal(); };
document.addEventListener("click", () => Sound.ensure(), { once: true });
try { if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("theme-dark"); } catch (e) { /* storage disabled */ }

/* ================================================================== start */
loadLevel(Math.min(progress.unlocked, FW_LEVELS.length) - 1, defaultLoadout(0));
state = "menu";
applyText();

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state === "play") update(dt);
  else if (state === "menu") player.a += dt * 0.15;   // a slow look around behind the title
  Music.set(state === "play" && Sound.on && Music.on);
  document.body.classList.toggle("playing", state === "play");
  present();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// handy when poking at the game from the console or a test
window.FW = { get state() { return state; }, get player() { return player; }, get enemies() { return enemies; }, get map() { return map; }, get style() { return style; }, get difficulty() { return difficulty; }, setDifficulty, identified, setStyle, startLevel, startSurvival, update, present };
})();
