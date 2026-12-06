export const CLASS_SIZE = 17;

export const UNITS = [
  '全部題目',
  '4.3 降水的變化與分佈',
  '降水量柱狀圖練習',
  '4.4 世界的氣候'
];

export const AVATARS = [
  '🐼', '🦊', '🐯', '🦁', '🐸', '🐧',
  '🐙', '🦄', '🦖', '🐝', '🦉', '🐬',
  '🌍', '🌋', '⛅', '🧭', '🚀', '⭐'
];

export const AVATAR_COLORS = [
  { id: 'indigo', label: '靛藍', bg: 'bg-indigo-500', light: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { id: 'rose', label: '珊瑚紅', bg: 'bg-rose-500', light: 'bg-rose-100 text-rose-800 border-rose-200' },
  { id: 'emerald', label: '翡翠綠', bg: 'bg-emerald-500', light: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { id: 'amber', label: '陽光黃', bg: 'bg-amber-500', light: 'bg-amber-100 text-amber-800 border-amber-200' },
  { id: 'sky', label: '天空藍', bg: 'bg-sky-500', light: 'bg-sky-100 text-sky-800 border-sky-200' },
  { id: 'violet', label: '紫羅蘭', bg: 'bg-violet-500', light: 'bg-violet-100 text-violet-800 border-violet-200' }
];

export const OPTION_STYLES = [
  { shape: '▲', bg: 'bg-rose-500 hover:bg-rose-600', bar: 'bg-rose-500' },
  { shape: '◆', bg: 'bg-blue-500 hover:bg-blue-600', bar: 'bg-blue-500' },
  { shape: '●', bg: 'bg-amber-500 hover:bg-amber-600', bar: 'bg-amber-500' },
  { shape: '■', bg: 'bg-emerald-500 hover:bg-emerald-600', bar: 'bg-emerald-500' }
];

export const TIME_OPTIONS = [
  { label: '15秒', value: 15 },
  { label: '20秒', value: 20 },
  { label: '30秒', value: 30 },
  { label: '45秒', value: 45 },
  { label: '不限時', value: 0 }
];

export const QUESTIONS = [
  // ==================== 工作紙(3) 4.3 降水的變化與分佈 ====================
  {
    id: 'w3-f1',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【填空題 1】從大氣中降落的雨、雪、冰雹等，統稱為（　），而降水的主要形式分別為降雨和（　）。',
    options: ['降水；降雪', '等降水量線；雨量器', '降雪；降水', '相等；降雪'],
    answer: 0,
    explain: '從大氣中降落的雨、雪、冰雹等統稱為「降水」，主要形式為降雨和「降雪」。'
  },
  {
    id: 'w3-f2',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【填空題 2】測量降水量的基本儀器是（　）。',
    options: ['雨量器', '溫度計', '等降水量線', '風向標'],
    answer: 0,
    explain: '測量降水量的基本儀器是「雨量器」。'
  },
  {
    id: 'w3-f3',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【填空題 3-4】在地圖上把降水量相同的點依次連接成線，就是（　）；同一條等降水量線上各點的降水量（　）。',
    options: ['等降水量線；相等', '等溫線；相等', '等降水量線；不同', '雨量器；相等'],
    answer: 0,
    explain: '降水量相同的點連成「等降水量線」，同一條線上各點降水量「相等」。'
  },
  {
    id: 'w3-c1',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【選擇題 1】下列現象中，哪一種不屬於降水？',
    options: ['A. 雨', 'B. 雪', 'C. 冰雹', 'D. 風'],
    answer: 3,
    explain: '雨、雪、冰雹都屬於降水，「風」是空氣的水平運動，不屬於降水。'
  },
  {
    id: 'w3-c2',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【選擇題 2】世界上降水量最豐富的地區是？',
    options: ['A. 兩極地區', 'B. 南北回歸線附近地區', 'C. 赤道附近地區', 'D. 溫帶的大陸東岸地區'],
    answer: 2,
    explain: '赤道附近地帶降水最豐富。'
  },
  {
    id: 'w3-c3',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【選擇題 3】下圖所示地區「降水最少」的月份是？',
    image: './images/w3-p1-q3-chart.png',
    imageCaption: '某地氣溫曲線與降水量柱狀圖',
    options: ['A. 1 月', 'B. 5 月', 'C. 7 月', 'D. 12 月'],
    answer: 2,
    explain: '觀察降水量柱狀圖，7 月的柱子最矮（降水最少），呈現夏季少雨、冬季多雨的特徵。'
  },
  {
    id: 'w3-m1',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 1】觀察世界年降水量分佈圖：（　）附近地區降水多，（　）地區降水少。',
    image: './images/w3-p2-world-map.png',
    imageCaption: '世界年降水量分佈圖',
    options: ['赤道；兩極', '兩極；赤道', '赤道；赤道', '兩極；兩極'],
    answer: 0,
    explain: '赤道附近降水多，兩極地區降水少。'
  },
  {
    id: 'w3-m2',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 2】觀察世界年降水量分佈圖：南、北回歸線兩側，大陸（　）降水少，大陸（　）降水多。',
    image: './images/w3-p2-world-map.png',
    imageCaption: '世界年降水量分佈圖',
    options: ['西岸；東岸', '東岸；西岸', '內陸；沿海', '沿海；內陸'],
    answer: 0,
    explain: '南北回歸線附近，大陸東岸降水多，大陸西岸降水少。'
  },
  {
    id: 'w3-m3',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 3】觀察世界年降水量分佈圖：中緯度（　）地區降水多，（　）地區降水少。',
    image: './images/w3-p2-world-map.png',
    imageCaption: '世界年降水量分佈圖',
    options: ['沿海；內陸', '內陸；沿海', '東岸；西岸', '兩極；赤道'],
    answer: 0,
    explain: '中緯度沿海地區受海洋水汽影響降水較多，內陸地區降水較少。'
  },
  {
    id: 'w3-m4',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【讀圖題 4】讀世界年降水量分佈圖：從 A（赤道附近）向 B（高緯度）年降水量逐漸（　），導致這種變化的主要原因是（　）的影響。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['減少；緯度', '增多；緯度', '減少；經度', '增多；經度'],
    answer: 0,
    explain: '由赤道向兩極年降水量逐漸減少，主要受緯度因素影響。'
  },
  {
    id: 'w3-m5',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【讀圖題 5】讀世界年降水量分佈圖：從 C（中緯度沿海）向 D（中緯度內陸）降水量逐漸（　），引起這種差異的主要影響因素是（　）。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['減少；海陸因素', '增多；海陸因素', '減少；緯度因素', '增多；緯度因素'],
    answer: 0,
    explain: '由沿海向內陸降水量逐漸減少，主要受海陸因素影響。'
  },
  {
    id: 'w3-m6',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【讀圖題 6】讀世界年降水量分佈圖：E、F 兩地相比，降水較多與較少的分別是？（南北回歸線附近大陸兩岸）',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['F 降水較多；E 降水較少（大陸東岸多、西岸少）', 'E 降水較多；F 降水較少（大陸西岸多、東岸少）', 'E、F 兩地降水量相等', '兩地全年均無降水'],
    answer: 0,
    explain: '圖中 F 位於南回歸線附近的大陸東岸（降水多），E 位於大陸西岸（降水少）。'
  },
  {
    id: 'w3-draw',
    unit: '4.3 降水的變化與分佈',
    type: 'chart',
    prompt: '【繪圖題】根據表格數據：1月10、2月5、3月22、4月75、5月100、6月125、7月175、8月200、9月150、10月75、11月50、12月25（毫米），請問該地哪個月份降水量最多？哪個月份最少？年降水量大約是多少毫米？',
    data: [10, 5, 22, 75, 100, 125, 175, 200, 150, 75, 50, 25],
    options: ['8月最多；2月最少；年降水量 1012 mm', '7月最多；1月最少；年降水量 980 mm', '8月最多；1月最少；年降水量 1000 mm', '9月最多；2月最少；年降水量 1050 mm'],
    answer: 0,
    explain: '8月最高（200mm），2月最低（5mm），12個月總和 = 10+5+22+75+100+125+175+200+150+75+50+25 = 1012 mm。'
  },

  // ==================== 課上練習(4) 降水量柱狀圖練習 ====================
  {
    id: 'w4p-1',
    unit: '降水量柱狀圖練習',
    type: 'chart',
    prompt: '【柱狀圖 題目1】觀察下圖：最高月降水量與月份、最低月降水量分別是多少？',
    data: [50, 50, 100, 150, 250, 300, 250, 250, 200, 100, 50, 50],
    options: ['最高 300mm (6月)；最低 50mm (1,2,11,12月)', '最高 250mm (7月)；最低 50mm (1月)', '最高 300mm (7月)；最低 100mm (3月)', '最高 200mm (9月)；最低 50mm (12月)'],
    answer: 0,
    explain: '6月最高為 300mm，1、2、11、12月最低為 50mm，年降水量為 1800mm。'
  },
  {
    id: 'w4p-c1',
    unit: '降水量柱狀圖練習',
    type: 'chart',
    prompt: '【綜合概念題 1】7、8、9月柱子均超過100毫米，12、1、2月均低於50毫米，這個地區屬於哪種降水類型？',
    data: [10, 5, 22, 47, 71, 81, 135, 170, 112, 57, 24, 12],
    options: ['夏季多雨型（夏季多雨，冬季少雨）', '冬季多雨型', '全年多雨型', '全年少雨型'],
    answer: 0,
    explain: '夏季超過100mm（多雨），冬季低於50mm（少雨），屬於「夏季多雨型」。'
  },
  {
    id: 'w4p-c2',
    unit: '降水量柱狀圖練習',
    type: 'chart',
    prompt: '【綜合概念題 2】地點B全年1至12月柱子都很矮，均低於50毫米，屬於哪種降水類型？',
    data: [10, 8, 4, 12, 18, 10, 8, 12, 11, 15, 12, 10],
    options: ['全年少雨型', '全年濕潤型', '全年多雨型', '冬季多雨型'],
    answer: 0,
    explain: '全年各月均低於50mm，屬於「全年少雨型」。'
  },
  {
    id: 'w4p-c3',
    unit: '降水量柱狀圖練習',
    type: 'chart',
    prompt: '【綜合概念題 3】地點C全年各月柱子高度平穩，大多維持在50至100毫米之間，屬於哪種降水類型？',
    data: [75, 85, 90, 80, 70, 60, 71, 75, 80, 85, 90, 95],
    options: ['全年濕潤型', '全年多雨型', '全年少雨型', '夏季多雨型'],
    answer: 0,
    explain: '全年各月維持在50-100mm之間且變化平穩，屬於「全年濕潤型」。'
  },

  // ==================== 工作紙(4) 4.4 世界的氣候 ====================
  {
    id: 'w4-c1',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 1】組成氣候的兩個基本要素是？',
    options: ['A. 光照、降水', 'B. 氣溫、降水', 'C. 氣壓、降水', 'D. 氣壓、風力'],
    answer: 1,
    explain: '「氣溫」和「降水」是氣候的兩大基本要素。'
  },
  {
    id: 'w4-c2',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 2】天氣和氣候的差異是？',
    options: ['A. 天氣是經常變化的，氣候是相對穩定的', 'B. 天氣天天變，氣候永遠不變', 'C. 氣候是經常變化的，天氣是相對穩定的', 'D. 天氣和氣候是一樣的'],
    answer: 0,
    explain: '天氣是短時間內經常變化的，氣候是多年的平均狀況、相對穩定。'
  },
  {
    id: 'w4-c3',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 3】下列圖片能反映出「炎熱乾旱」氣候特徵的是？',
    image: './images/w4-p2-q3-photos.png',
    imageCaption: '四種不同氣候景觀圖片（A、B、C、D）',
    options: ['A. 圖 A', 'B. 圖 B', 'C. 圖 C', 'D. 圖 D'],
    answer: 3,
    explain: '圖 D 為沙漠地區人們騎乘駱駝出行，反映炎熱乾旱的沙漠氣候特徵。'
  },
  {
    id: 'w4-c4',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 4】以下符合節能減排的措施是？',
    options: ['A. 購置大排量汽車上下班', 'B. 使用太陽能熱水器', 'C. 開「白晝燈」「長明燈」', 'D. 超市恢復免費提供一次性購物塑膠袋'],
    answer: 1,
    explain: '使用太陽能熱水器屬於清潔能源利用，符合節能減排。'
  },
  {
    id: 'w4-c5',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 5】11月22日小雪當天深圳20°C~28°C，哈爾濱-14°C~-6°C。造成兩地溫度差異的最主要因素是？',
    options: ['A. 海陸位置', 'B. 地形地勢', 'C. 緯度位置', 'D. 人類活動'],
    answer: 2,
    explain: '深圳緯度低、哈爾濱緯度高，南北溫差主要受「緯度位置」影響。'
  },
  {
    id: 'w4-c6',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 6】下圖是地形對降水的影響，描述正確的是？',
    image: './images/w4-p3-q6-terrain.png',
    imageCaption: '地形對降水的影響示意圖（迎風坡與背風坡）',
    options: ['A. 南坡是背風坡，降水多', 'B. 南坡是迎風坡，降水多', 'C. 北坡是背風坡，降水多', 'D. 北坡是迎風坡，降水多'],
    answer: 1,
    explain: '山地南坡（S 側）面向海洋為迎風坡，暖濕氣流被迫抬升容易成雲致雨，因此迎風坡降水多、背風坡降水少。'
  },
  {
    id: 'w4-c7',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 7】下圖漫畫反映的環境問題，其產生的主要原因是？',
    image: './images/w4-p3-q7-sos.png',
    imageCaption: '企鵝呼救（SOS）漫畫',
    options: ['A. 人工造林、修建水庫使當地氣溫的變化趨於緩和', 'B. 人類生產生活過程中排出的二氧化碳氣體增多', 'C. 動物排出的二氧化碳破壞臭氧層，導致臭氧空洞', 'D. 北半球冬季嚴寒'],
    answer: 1,
    explain: '漫畫描繪冰川融化、企鵝在地球上呼救（SOS），反映全球氣候變暖問題，主因是人類大量排放二氧化碳。'
  },
  {
    id: 'w4-c8',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 8】近一個世紀以來，全球氣候呈變暖趨勢。其主要原因是？',
    options: ['A. 地球距離太陽越來越近', 'B. 局部不斷發生戰爭', 'C. 各地頻繁發生森林火災', 'D. 人類活動大量排放二氧化碳'],
    answer: 3,
    explain: '人類大量燃燒化石燃料排放二氧化碳等溫室氣體，導致全球變暖。'
  },
  {
    id: 'w4-c9',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '★【選擇題 9】根據西西里島氣候資料圖，義大利西西里島的氣候特徵是？',
    image: './images/w4-p3-q9-sicily.png',
    imageCaption: '義大利西西里島氣候資料圖',
    options: ['A. 夏季炎熱乾燥，冬季溫和多雨', 'B. 全年高溫多雨', 'C. 夏季高溫多雨，雨熱同期', 'D. 夏熱冬寒，全年降水少'],
    answer: 0,
    explain: '西西里島位於地中海地區，屬於地中海氣候：夏季炎熱乾燥，冬季溫和多雨。'
  },
  {
    id: 'w4-c10',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '★【選擇題 10】義大利西西里島血橙一般 2 月初上市（我國血橙一般 12 月上市），3 月進入中國市場的優勢是？',
    image: './images/w4-p3-q9-sicily.png',
    imageCaption: '義大利西西里島氣候資料圖',
    options: ['A. 運費低，血橙價格低', 'B. 品質好，市場認可度高', 'C. 錯開我國血橙上市高峰，經濟效益高', 'D. 節日多，市場需求量大'],
    answer: 2,
    explain: '錯開中國本土血橙的上市高峰期，市場競爭小，經濟效益高。'
  },
  {
    id: 'w4-c11',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '★★【選擇題 11】菲律賓薄荷島「巧克力山」的草在雨季呈綠色、旱季被太陽曬乾變成咖啡色。根據下圖氣候資料，能夠欣賞到咖啡色「巧克力山」的最佳時間是？',
    image: './images/w4-p4-q11-choco.png',
    imageCaption: '菲律賓薄荷島「巧克力山」與氣候資料圖',
    options: ['A. 2–4 月', 'B. 5–6 月', 'C. 7–8 月', 'D. 10–11 月'],
    answer: 0,
    explain: '由氣候資料圖可見，2–4 月降水量最少（旱季）且氣溫高，草會被曬乾呈咖啡色，是欣賞「巧克力山」的最佳時間。'
  },
  {
    id: 'w4-c12',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 12】熱帶雨林氣候對應典型自然景觀特點為？',
    options: ['A. 全年乾燥、荒漠廣佈', 'B. 全年高溫多雨、多層次茂密雨林植被', 'C. 夏季高溫少雨、冬季溫和多雨', 'D. 冬冷夏熱、草原稀疏分佈'],
    answer: 1,
    explain: '熱帶雨林氣候全年高溫多雨，植被為多層次茂密雨林。'
  },
  {
    id: 'w4-c13',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 13】澳門屬於哪一種主要的氣候類型？',
    options: ['A. 熱帶雨林氣候', 'B. 溫帶季風氣候', 'C. 亞熱帶海洋性季風氣候', 'D. 高山高原氣候'],
    answer: 2,
    explain: '澳門位於北回歸線以南沿海，屬於亞熱帶海洋性季風氣候。'
  }
];
