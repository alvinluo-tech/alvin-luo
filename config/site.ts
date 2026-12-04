/* ============================================================
   站点配置：把需要你个人信息的地方都集中在这里，改这一个文件即可
   （项目数据在 data/projects.ts，书架在 data/books.ts，旅行在 data/trips.ts）
   ============================================================ */

export const SITE_URL = "https://alvin-luo.me";

/** GitHub 用户名 —— 控制 GitHub 热力图瓷砖；保持占位值则显示提示框 */
export const GITHUB_USER: string = "alvinluo-tech";

/** GitHub 主页链接 —— 导航 / ⌘K 面板 / Hero 按钮统一从这里取 */
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

/** 联系邮箱 —— Bento 的 SAY HELLO 瓷砖 / 终端瓷砖 contact 命令 */
export const EMAIL = "luoyaosheng123@gmail.com";

/** 年度报告年份 —— /year 页、OG 海报、终端命令共用这一个常量 */
export const REPORT_YEAR = "2026";

/** 常驻城市与时区 —— 导航时钟、/room 天空与天气、终端 whoami/date 统一从这里取。
 *  换城市只改这一处；天气坐标用 [经度, 纬度]。 */
export const LIVE_STATUS = {
  city: "GUANGZHOU",
  cityZh: "广州",
  cityEn: "Guangzhou",
  timeZone: "Asia/Shanghai",
  coord: [113.2518, 23.1167] as [number, number],
};

/** 网易云 NOW PLAYING 数据源（netease-now-playing 项目部署后的地址）
 *  base 和 key 都填上才启用；留空则音乐瓷砖整体隐藏。
 *  base 用自定义域名 netease-api.alvin-luo.me：*.vercel.app 后缀在国内
 *  被 DNS 污染（解析到假 IP，全部超时），自定义域名走 Vercel 边缘不受影响 */
export const NETEASE_API = {
  base: "https://netease-api.alvin-luo.me", // 如 "https://你的项目.vercel.app"（不带末尾斜杠）
  key: "1722aaefad7e456c4091617bbd21f43e", // 服务端 API_KEY 环境变量的值
};
