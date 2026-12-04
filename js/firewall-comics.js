/* Firewall 3D — three-panel comic strips for the threat database.
 *
 * One strip per kind of malware: how it gets in, what it does, how to stop it.
 * `way` picks the picture in the first panel: mail, web, download, network,
 * usb or app. tools/check-firewall.js makes sure every kind has a strip in
 * both languages.
 */
const FW_COMICS = {
  virus: { way: "download",
    en: ["It rides inside a normal-looking program.", "When that program runs, it copies itself into other files.", "Run only trusted software and keep antivirus up to date."],
    zh: ["它藏在看起来正常的程序里。", "程序一运行，它就把自己复制进其他文件。", "只运行可信的软件，并保持杀毒软件更新。"] },
  worm: { way: "network",
    en: ["It finds an unpatched machine on the network.", "It copies itself to the next machine on its own: no click needed.", "Patch quickly and close ports you do not use."],
    zh: ["它在网络上找到一台没打补丁的机器。", "它不需要任何人点击，就自己复制到下一台机器。", "及时打补丁，关闭用不到的端口。"] },
  trojan: { way: "download",
    en: ["It looks like a free game or a handy tool.", "Once installed, it opens a back door for the attacker.", "Download only from official stores and websites."],
    zh: ["它伪装成免费游戏或好用的工具。", "一旦安装，它就为攻击者打开后门。", "只从官方商店和官网下载。"] },
  spyware: { way: "web",
    en: ["It comes bundled with free software.", "It quietly records what you do and sends it away.", "Read installers carefully and review app permissions."],
    zh: ["它和免费软件捆绑在一起。", "它悄悄记录你的操作并发送出去。", "安装时看清楚每一步，定期检查应用权限。"] },
  ransomware: { way: "mail",
    en: ["A booby-trapped attachment or an unpatched server.", "It encrypts your files and demands payment.", "Keep offline backups, then you never have to pay."],
    zh: ["一个带陷阱的附件，或一台没打补丁的服务器。", "它加密你的文件并索要赎金。", "保留离线备份，就永远不必付钱。"] },
  rootkit: { way: "download",
    en: ["Other malware installs it with administrator rights.", "It hides deep in the system and hides other malware too.", "Use secure boot; if infected, reinstall from a clean copy."],
    zh: ["其他恶意软件以管理员权限安装了它。", "它藏在系统深处，还帮其他恶意软件隐身。", "启用安全启动；一旦感染，用干净的副本重装。"] },
  adware: { way: "web",
    en: ["It sneaks in with free downloads or browser add-ons.", "It floods you with pop-ups and redirects.", "Remove add-ons you do not know and block pop-ups."],
    zh: ["它随免费下载或浏览器插件混进来。", "它用弹窗和跳转淹没你。", "删掉不认识的插件，拦截弹窗。"] },
  keylogger: { way: "usb",
    en: ["A malicious download, or a tiny device on the keyboard cable.", "It records every key you press, passwords included.", "Use multi-factor sign-in, so a password alone is not enough."],
    zh: ["一个恶意下载，或接在键盘线上的小设备。", "它记录你按下的每个键，包括密码。", "启用多因素认证，光有密码也进不了账户。"] },
  bot: { way: "network",
    en: ["Weak default passwords on cameras and routers.", "Thousands of hijacked devices attack on command.", "Change default passwords and update device firmware."],
    zh: ["摄像头和路由器上薄弱的默认密码。", "成千上万台被劫持的设备听命发起攻击。", "修改默认密码，更新设备固件。"] },
  fileless: { way: "mail",
    en: ["A link or a document starts a script in memory.", "It lives in RAM and uses the system's own tools.", "Limit scripting tools and watch for odd behaviour."],
    zh: ["一个链接或文档在内存里启动脚本。", "它只活在内存里，借用系统自带的工具。", "限制脚本工具，留意异常行为。"] },
  wiper: { way: "network",
    en: ["Attackers break in, often posing as ransomware.", "It destroys data for good: there is no key to buy.", "Offline backups and a recovery plan you have practised."],
    zh: ["攻击者入侵，常常伪装成勒索软件。", "它永久销毁数据：根本没有密钥可买。", "离线备份，加上演练过的恢复计划。"] },
  mobile: { way: "app",
    en: ["A fake app, or a link in a text message.", "It reads your messages, steals codes or runs up charges.", "Install apps only from the official store and check permissions."],
    zh: ["一个假应用，或短信里的链接。", "它读取你的短信、偷验证码或乱扣费。", "只从官方商店安装应用，并检查权限。"] }
};

if (typeof module !== "undefined") { module.exports = { FW_COMICS }; }
