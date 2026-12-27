/* 介面上的字，三種語言。改字改這裡就好；作品、文章的翻譯在 data.js 每一款自己那一行。
   字裡的 | 是「可以在這裡換行」的記號，畫面上看不到。不寫也可以，只是日文可能會從字的中間換行。 */
export const LANGS = [
  { id: 'zh', tag: 'zh-Hant', path: '/', label: '中文', og: 'zh_TW' },
  { id: 'en', tag: 'en', path: '/en/', label: 'EN', og: 'en_US', full: 'English' },
  { id: 'ja', tag: 'ja', path: '/ja/', label: '日本語', og: 'ja_JP' },
];
export const WORDS = {
  zh: {
    name: '酷可', alt: ['cook', 'cook1470'],
    title: '酷可 cook — 遊戲開發與繪畫', description: '酷可(cook)的作品檔案庫：遊戲、引擎、工具與畫。',
    hi: '早安、午安、晚上好。', his: ['早安。', '午安。', '晚上好。'],
    about: '平時的興趣就是做遊戲，常常做一些讓別人也可以做遊戲的東西。',
    play: '開始玩', shut: '收起來', up: '回到最上面',
    works: '作品', texts: '文章', bricks: 'Minecraft', note: '',
    kind: '類型', year: '年份', by: '經手人', at: '在哪玩', say: '備註',
    pick: '推薦的作品', face: '酷可的頭像', keys: '酷可的其他地方', links: '連結', lang: '語言', tip: '請我喝杯珍奶', pay: [['台灣', 'BobaMe，信用卡'], ['國外', 'Ko-fi，PayPal']],
  },
  en: {
    name: 'Cook', alt: ['酷可', 'cook1470'],
    title: 'Cook (酷可) — Games and drawings', description: "Cook's archive of games, engines, tools and drawings.",
    hi: 'Good morning, good afternoon, good evening.', his: ['Good morning.', 'Good afternoon.', 'Good evening.'],
    about: 'I make games for fun. A lot of the time, I make things so other people can make games too.',
    play: 'Play', shut: 'Close', up: 'Back to top',
    works: 'Games', texts: 'Articles', bricks: 'Minecraft', note: 'in Chinese',
    kind: 'Type', year: 'Year', by: 'By', at: 'Play on', say: 'Notes',
    pick: 'Featured games', face: "Cook's avatar", keys: 'More places to find Cook', links: 'Links', lang: 'Language', tip: 'Buy me a coffee', pay: [['Taiwan', 'BobaMe, credit card'], ['Outside Taiwan', 'Ko-fi, PayPal']],
  },
  ja: {
    name: 'Cook', alt: ['酷可', 'cook1470'],
    title: 'Cook（酷可） — ゲームとイラスト', description: 'Cook（酷可）の作品置き場。ゲーム、エンジン、ツール、イラスト。',
    hi: 'おはようございます、|こんにちは、|こんばんは。', his: ['おはようございます。', 'こんにちは。', 'こんばんは。'],
    about: '趣味で|ゲームを|作っています。|ほかの人が|ゲームを|作れるように|なるものも、|よく|作っています。',
    play: '遊ぶ', shut: 'とじる', up: '上に戻る',
    works: '作品', texts: '記事', bricks: 'Minecraft', note: '中国語',
    kind: 'ジャンル', year: '制作年', by: '担当', at: '遊ぶ場所', say: '備考',
    pick: 'おすすめの作品', face: 'Cookのアイコン', keys: 'Cookのリンク', links: 'リンク', lang: '言語', tip: 'コーヒーをおごる', pay: [['台湾', 'BobaMe、カード払い'], ['台湾以外', 'Ko-fi、PayPal']],
  },
};
