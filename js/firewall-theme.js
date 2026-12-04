/* Firewall 3D — the visual design system, shared by the game and the checks.
 *
 * Colour has a fixed meaning everywhere (see the redesign proposal):
 *   cyan   you, your tools, focus          violet  firewall, system, stealth
 *   amber  keys, hints, learning           green   patched, correct, safe
 *   red    threats, damage, critical alerts ONLY
 *
 * Every kind of malware belongs to one of four families and has a threat level
 * from 1 (low) to 4 (critical). The family shows as a colour AND a glyph, so
 * players who cannot tell the colours apart still see the difference.
 * tools/check-firewall.js makes sure every monster kind is listed here.
 */
const FW_THEME = {
  palette: {
    void: "#05070f", panel: "#0b1124", panel2: "#111a36", line: "#1f2d55",
    ink: "#e6f1ff", mute: "#9fb0d4",
    cyan: "#22e5ff", blue: "#3b82f6", violet: "#b26bff", amber: "#ffb020",
    green: "#34f5a1", lime: "#a3ff3c", red: "#ff3b5c"
  },
  families: {
    spreading:   { color: "lime",   glyph: "◆", en: "Spreading",   zh: "自我传播", note: { en: "Copies itself to new machines.", zh: "会把自己复制到新的机器上。" } },
    deception:   { color: "amber",  glyph: "◈", en: "Deception",   zh: "欺骗",     note: { en: "Tricks you into letting it in.", zh: "骗你亲手把它放进来。" } },
    stealth:     { color: "violet", glyph: "◐", en: "Stealth",     zh: "隐蔽",     note: { en: "Hides and watches.", zh: "藏起来并监视你。" } },
    destructive: { color: "red",    glyph: "▲", en: "Destructive", zh: "破坏",     note: { en: "Locks or wipes your data.", zh: "锁住或清除你的数据。" } }
  },
  threats: {
    virus:      { family: "spreading",   level: 2 },
    worm:       { family: "spreading",   level: 3 },
    bot:        { family: "spreading",   level: 3 },
    trojan:     { family: "deception",   level: 3 },
    adware:     { family: "deception",   level: 1 },
    mobile:     { family: "deception",   level: 2 },
    spyware:    { family: "stealth",     level: 2 },
    keylogger:  { family: "stealth",     level: 3 },
    fileless:   { family: "stealth",     level: 3 },
    rootkit:    { family: "stealth",     level: 4 },
    ransomware: { family: "destructive", level: 4 },
    wiper:      { family: "destructive", level: 4 }
  },
  levels: {
    1: { en: "Low", zh: "低" },
    2: { en: "Medium", zh: "中" },
    3: { en: "High", zh: "高" },
    4: { en: "Critical", zh: "严重" }
  },
  /* one identity per map, in level order, then the endless-mode arena */
  sectors: [
    { id: "mail",   en: "Mail relay",   zh: "邮件中继", fog: [10, 20, 52] },
    { id: "switch", en: "Core switch",  zh: "核心交换机", fog: [24, 12, 52] },
    { id: "kernel", en: "Kernel core",  zh: "内核核心", fog: [18, 7, 30] },
    { id: "soc",    en: "SOC war room", zh: "安全运营中心", fog: [8, 20, 42] }
  ]
};

if (typeof module !== "undefined") { module.exports = { FW_THEME }; }
