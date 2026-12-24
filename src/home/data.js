/* 首頁的內容都在這裡。

   換封面：把圖放進 public/home/，改那款的 pic 和 look。
     pic   圖檔名，或影片的第一格
     look  '左右 上下 放大'，決定看圖的哪一塊。圖上有標題字就放大切到外面，沒有就寫 '50% 50% 1'
     video 橫式影片，tall 直式影片（手機用）。沒有影片就不用寫。影片要有同檔名的 .webp 第一格
   前三款會出現在最上面的大橫幅。加新作品就多加一行，版面會自己排。 */
export const WORKS = [
  { name: '總之先找到鹿再說', year: 2026, kind: '聖誕小遊戲', say: '你有看到我的鹿嗎？', at: 'christmas2026.cook1470.com', url: 'https://christmas2026.cook1470.com/?from=web',
    pic: 'deer_pic.webp', look: '66% 50% 1', video: 'deer_h.mp4', tall: 'deer_v.mp4' },
  { name: '深夜怪食堂', year: 2026, kind: '怪物餐廳經營', say: '可不要被吃掉了。', at: '網頁、Windows、Mac', url: 'https://midnight-monster-diner.cook1470.com',
    pic: 'diner1.webp', look: '58% 50% 1', video: 'diner_h.mp4', tall: 'diner_v.mp4' },
  { name: '酷可的光暈同人陣', year: 2026, kind: '光暈戰記同人', say: '多人合作殭屍生存、塔防、料理。', at: 'Gamelet', url: 'https://cooktwgame.gamelet.online/',
    pic: 'kitchen.webp', look: '62% 100% 1.52' },
  { name: 'Ryvexia II', year: 2026, kind: '音樂遊戲', say: '我也沒想到這麼快就有第二代了。', at: 'Gamelet', url: 'https://ryvexia2.gamelet.online/',
    pic: 'ryv.webp', look: '78% 100% 2.3' },
  { name: 'Dunjo', year: 2023, kind: '平台跳躍', say: '最酷的是玩家居然可以自製關卡！', at: 'Gamelet', url: 'https://dunjo.gamelet.online/',
    pic: 'dunjo_play.webp', look: '50% 50% 1' },
  { name: '五十音 BINGO', year: 2025, kind: '日文小品', say: '連線之前，先認得它們。', at: 'Gamelet', url: 'https://gojuuonbingo.gamelet.online/',
    pic: 'goj_play.webp', look: '50% 50% 1' },
];
export const TEXTS = [
  { year: 2025, name: '用 PixiJS 寫遊戲！', at: 'iThome 鐵人賽', url: 'https://ithelp.ithome.com.tw/users/20152368/ironman/8417' },
  { year: 2023, name: '什麼！在網頁上也可以寫遊戲？', at: 'iThome 鐵人賽', url: 'https://ithelp.ithome.com.tw/users/20152368/ironman/6932' },
  { year: 2023, name: '嘎姆期刊第八期', at: '受訪', url: 'https://haskasu.com/gamelet/gamelet_periodical_8/' },
];
export const BRICKS = [
  { year: 2018, name: '阿呆的大冒險', at: '劇情地圖', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=874743' },
  { year: 2018, name: '獄牢', at: '恐怖解謎', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=875924' },
  { year: 2018, name: '轟炸超人', at: '和朋友互丟炸彈', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=876780' },
];
export const LINKS = [
  ['YouTube', 'https://www.youtube.com/@cook1470'], ['X', 'https://x.com/cook1470'], ['GitHub', 'https://github.com/cook1470'],
  ['pixiv', 'https://www.pixiv.net/users/18579339'], ['巴哈姆特', 'https://home.gamer.com.tw/profile/index.php?owner=cook1470'],
];
export const ABOUT = '平時的興趣就是做遊戲，常常做一些讓別人也可以做遊戲的東西。';

/* 搜尋標籤。title 和 description 是現在線上那版的，forge/seo 分支有寫過的以那邊為準 */
export const SEO = { url: 'https://cook1470.com/', title: '酷可 cook — 遊戲開發與繪畫', description: '酷可(cook)的作品檔案庫：遊戲、引擎、工具與畫。', image: '/home/og.jpg' };
