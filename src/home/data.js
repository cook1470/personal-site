/* 首頁的內容都在這裡。

   換封面：把圖放進 public/home/，改那款的 pic 和 look。
     pic   圖檔名，或影片的第一格
     look  '左右 上下 放大'，決定看圖的哪一塊。圖上有標題字就放大切到外面，沒有就寫 '50% 50% 1'
     video 橫式影片，tall 直式影片（手機用）。沒有影片就不用寫。影片要有同檔名的 .webp 第一格
   前三款會出現在最上面的大橫幅。加新作品就多加一行，版面會自己排。
   en、ja 是英文和日文，寫跟中文不一樣的就好，沒寫的會直接用中文。裡面的 | 是可以換行的地方，畫面上看不到。 */
export const WORKS = [
  { name: '這是 CPR 嗎？', year: 2026, kind: '十秒小遊戲', say: '有沒有人會 CPR？', at: 'is-this-cpr.cook1470.com', url: 'https://is-this-cpr.cook1470.com/?from=web',
    pic: 'cpr_pic.webp', look: '50% 50% 1', video: 'cpr_h.mp4', tall: 'cpr_v.mp4',
    en: { name: 'Is This CPR?', kind: 'Ten-second game', say: 'Does anyone know CPR?', url: 'https://is-this-cpr.cook1470.com/?from=web&lang=en' },
    ja: { name: 'これって |CPR？', kind: 'ドタバタ|ミニゲーム', say: 'CPRできる人、|いませんか？', url: 'https://is-this-cpr.cook1470.com/?from=web&lang=ja' } },
  { name: '總之先找到鹿再說', year: 2026, kind: '聖誕小遊戲', say: '你有看到我的鹿嗎？', at: 'christmas2026.cook1470.com', url: 'https://christmas2026.cook1470.com/?from=web',
    pic: 'deer_pic.webp', look: '66% 50% 1', video: 'deer_h.mp4', tall: 'deer_v.mp4',
    en: { name: 'Deer First, |Questions Later', kind: 'Small Christmas game', say: 'Have you seen my deer?', url: 'https://christmas2026.cook1470.com/?from=web&lang=en' },
    ja: { name: '話はトナカイを|見つけてから', kind: 'クリスマスのミニゲーム', say: 'うちのトナカイ、|見ません|でしたか？', url: 'https://christmas2026.cook1470.com/?from=web&lang=ja' } },
  { name: '深夜怪食堂', year: 2026, kind: '怪物餐廳經營', say: '可不要被吃掉了。', at: '網頁、Windows、Mac', url: 'https://midnight-monster-diner.cook1470.com',
    pic: 'diner1.webp', look: '58% 50% 1', video: 'diner_h.mp4', tall: 'diner_v.mp4',
    en: { name: 'Midnight |Monster Diner', kind: 'Running a monster diner', say: 'Try not to get eaten.', at: 'Browser, Windows, Mac' },
    ja: { kind: '怪物食堂の経営', say: '食べられない|ようにね。', at: 'ブラウザ、|Windows、|Mac' } },
  { name: '酷可的光暈同人陣', year: 2026, kind: '光暈戰記同人', say: '多人合作殭屍生存、塔防、料理。', at: 'Gamelet', url: 'https://cooktwgame.gamelet.online/',
    pic: 'kitchen.webp', look: '62% 100% 1.52',
    en: { name: 'CookTWGame', kind: 'Twilight Wars fan game', say: 'Co-op zombie survival, tower defense, cooking.' },
    ja: { name: 'CookTWGame', kind: 'Twilight Warsの|ファンゲーム', say: 'みんなで|協力する|ゾンビ|サバイバル、|タワー|ディフェンス、|料理。' } },
  { name: 'Ryvexia II', year: 2026, kind: '音樂遊戲', say: '我也沒想到這麼快就有第二代了。', at: 'Gamelet', url: 'https://ryvexia2.gamelet.online/',
    pic: 'ryv.webp', look: '78% 100% 2.3',
    en: { kind: 'Rhythm game', say: "I didn't expect a second one this soon either." },
    ja: { kind: '音楽ゲーム', say: 'こんなに早く|2作目が|出るとは、|自分でも|思いません|でした。' } },
  { name: 'Dunjo', year: 2023, kind: '平台跳躍', say: '最酷的是玩家居然可以自製關卡！', at: 'Gamelet', url: 'https://dunjo.gamelet.online/',
    pic: 'dunjo_play.webp', look: '50% 50% 1',
    en: { kind: 'Platformer', say: 'The coolest part? Players can make their own levels!' },
    ja: { kind: 'ジャンプアクション', say: 'いちばん|すごいのは、|なんと|プレイヤーが|自分で|ステージを|作れるところ！' } },
  { name: '五十音 BINGO', year: 2025, kind: '日文小品', say: '連線之前，先認得它們。', at: 'Gamelet', url: 'https://gojuuonbingo.gamelet.online/',
    pic: 'goj_play.webp', look: '50% 50% 1',
    en: { name: 'Gojuuon Bingo', kind: 'Little kana game', say: 'Get to know them before you line them up.' },
    ja: { kind: '日本語のミニゲーム', say: 'そろえる前に、|まずは|覚える|ところから。' } },
];
export const TEXTS = [
  { year: 2025, name: '用 PixiJS 寫遊戲！', at: 'iThome 鐵人賽', url: 'https://ithelp.ithome.com.tw/users/20152368/ironman/8417',
    en: { name: 'Making Games with PixiJS!', at: 'iThome Ironman' },
    ja: { name: 'PixiJSで|ゲームを作ろう！', at: 'iThome Ironman' } },
  { year: 2023, name: '什麼！在網頁上也可以寫遊戲？', at: 'iThome 鐵人賽', url: 'https://ithelp.ithome.com.tw/users/20152368/ironman/6932',
    en: { name: 'What! You can make games on a web page too?', at: 'iThome Ironman' },
    ja: { name: 'えっ！|ウェブページでも|ゲームが|作れるの？', at: 'iThome Ironman' } },
  { year: 2023, name: '嘎姆期刊第八期', at: '受訪', url: 'https://haskasu.com/gamelet/gamelet_periodical_8/',
    en: { name: 'Gamelet Periodical, Issue 8', at: 'Interview' },
    ja: { name: 'Gamelet Periodical |第8号', at: 'インタビュー' } },
];
export const BRICKS = [
  { year: 2018, name: '阿呆的大冒險', at: '劇情地圖', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=874743',
    en: { name: "Ah-Dai's Big Adventure", at: 'Story map' },
    ja: { name: '阿呆の|大冒険', at: 'ストーリーマップ' } },
  { year: 2018, name: '獄牢', at: '恐怖解謎', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=875924',
    en: { name: 'Prison', at: 'Horror puzzle' },
    ja: { name: '牢獄', at: 'ホラー謎解き' } },
  { year: 2018, name: '轟炸超人', at: '和朋友互丟炸彈', url: 'https://forum.gamer.com.tw/Co.php?bsn=18673&sn=876780',
    en: { name: 'Bomberman', at: 'Throwing bombs at friends' },
    ja: { name: 'ボンバーマン', at: '友達と|爆弾の|投げ合い' } },
];
export const LINKS = [
  ['YouTube', 'https://www.youtube.com/@cook1470'], ['X', 'https://x.com/cook1470'], ['GitHub', 'https://github.com/cook1470'],
  ['pixiv', 'https://www.pixiv.net/users/18579339'], ['巴哈姆特', 'https://home.gamer.com.tw/profile/index.php?owner=cook1470', 'Bahamut'],
];
/* 贊助小單子上的兩個選項，三種語言一樣：第一個台灣用，第二個國外用。字在 words.js 的 tip 和 pay */
export const TIP = ['https://cook1470.bobaboba.me', 'https://ko-fi.com/cook1470'];
/* 自我介紹、按鈕、網頁標題和搜尋說明都在 words.js，三種語言放在一起 */
export const SEO = { url: 'https://cook1470.com/', image: '/home/og.jpg' };

/* 換成那個語言的版本 */
export const said = (list, l) => list.map(w => ({ ...w, ...w[l] }));
