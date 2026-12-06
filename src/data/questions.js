export const CLASS_SIZE = 17;

export const UNITS = [
  '全部題目',
  '4.3 降水的變化與分佈',
  '降水量柱狀圖練習（綜合概念題）',
  '4.4 世界的氣候'
];

// 嚴格按照 4.3 工作紙各題型 → 4.3 降水量柱狀圖綜合概念題 → 4.4 工作紙各題型 的教學順序
export const SECTION_ORDER = [
  '4.3-fill',
  '4.3-choice',
  '4.3-short',
  '4.3-map-fill',
  '4.3-map-read',
  '4.3-draw',
  '4.3-chart-concept',
  '4.4-fill',
  '4.4-short',
  '4.4-choice'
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
  // ==================== 工作紙(3) 4.3 降水的變化與分佈（16 題） ====================
  // 4.3 填空題（4 題，組內隨機打亂）
  {
    id: 'w3-f1',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-fill',
    sectionLabel: '4.3 填空題',
    type: 'choice',
    prompt: '【填空題 1】從大氣中降落的雨、雪、冰雹等，統稱為（　），而降水的主要形式分別為降雨和（　）。',
    options: ['降水；降雪', '等降水量線；雨量器', '降雪；降水', '相等；降雪'],
    answer: 0,
    explain: '從大氣中降落的雨、雪、冰雹等統稱為「降水」，主要形式為降雨和「降雪」。'
  },
  {
    id: 'w3-f2',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-fill',
    sectionLabel: '4.3 填空題',
    type: 'choice',
    prompt: '【填空題 2】測量降水量的基本儀器是（　）。',
    options: ['雨量器', '溫度計', '等降水量線', '風向標'],
    answer: 0,
    explain: '測量降水量的基本儀器是「雨量器」。'
  },
  {
    id: 'w3-f3',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-fill',
    sectionLabel: '4.3 填空題',
    type: 'choice',
    prompt: '【填空題 3】在地圖上把降水量相同的點依次連接成線，就是（　）。',
    options: ['等降水量線', '等溫線', '雨量器', '等高線'],
    answer: 0,
    explain: '在地圖上把降水量相同的點依次連接成線，稱為「等降水量線」。'
  },
  {
    id: 'w3-f4',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-fill',
    sectionLabel: '4.3 填空題',
    type: 'choice',
    prompt: '【填空題 4】同一條等降水量線上各點的降水量（　）。',
    options: ['相等', '不同', '隨季節變化', '隨海拔升高而增加'],
    answer: 0,
    explain: '同一條等降水量線上各點的降水量「相等」。'
  },

  // 4.3 選擇題（3 題，組內隨機打亂）
  {
    id: 'w3-c1',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-choice',
    sectionLabel: '4.3 選擇題',
    type: 'choice',
    prompt: '【選擇題 1】下列現象中，哪一種不屬於降水？',
    options: ['A. 雨', 'B. 雪', 'C. 冰雹', 'D. 風'],
    answer: 3,
    explain: '雨、雪、冰雹都屬於降水，「風」是空氣的水平運動，不屬於降水。'
  },
  {
    id: 'w3-c2',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-choice',
    sectionLabel: '4.3 選擇題',
    type: 'choice',
    prompt: '【選擇題 2】世界上降水量最豐富的地區是？',
    options: ['A. 兩極地區', 'B. 南北回歸線附近地區', 'C. 赤道附近地區', 'D. 溫帶的大陸東岸地區'],
    answer: 2,
    explain: '赤道附近地帶降水最豐富。'
  },
  {
    id: 'w3-c3',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-choice',
    sectionLabel: '4.3 選擇題',
    type: 'choice',
    prompt: '【選擇題 3】下圖所示地區「降水最少」的月份是？',
    image: './images/w3-p1-q3-chart.png',
    imageCaption: '某地氣溫曲線與降水量柱狀圖',
    options: ['A. 1 月', 'B. 5 月', 'C. 7 月', 'D. 12 月'],
    answer: 2,
    explain: '觀察降水量柱狀圖，7 月的柱子最矮（降水最少），呈現夏季少雨、冬季多雨的特徵。'
  },

  // 4.3 簡答題（1 題）
  {
    id: 'w3-s1',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-short',
    sectionLabel: '4.3 簡答題',
    type: 'choice',
    prompt: '【簡答題 1】世界年降水量分佈的總體規律之一：由（　），大體的趨勢是年降水量逐漸（　）。',
    options: ['赤道向兩極；減少', '兩極向赤道；減少', '赤道向兩極；增多', '東岸向西岸；增多'],
    answer: 0,
    explain: '世界年降水量大體趨勢是由「赤道向兩極」逐漸「減少」。'
  },

  // 4.3 看圖填空（3 題，組內隨機打亂）
  {
    id: 'w3-m1',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-map-fill',
    sectionLabel: '4.3 看圖填空',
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
    section: '4.3-map-fill',
    sectionLabel: '4.3 看圖填空',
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
    section: '4.3-map-fill',
    sectionLabel: '4.3 看圖填空',
    type: 'choice',
    prompt: '【看圖填空 3】觀察世界年降水量分佈圖：中緯度（　）地區降水多，（　）地區降水少。',
    image: './images/w3-p2-world-map.png',
    imageCaption: '世界年降水量分佈圖',
    options: ['沿海；內陸', '內陸；沿海', '東岸；西岸', '兩極；赤道'],
    answer: 0,
    explain: '中緯度沿海地區受海洋水汽影響降水較多，內陸地區降水較少。'
  },

  // 4.3 讀圖題（4 題，組內隨機打亂）
  {
    id: 'w3-m4',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-map-read',
    sectionLabel: '4.3 讀圖題',
    type: 'choice',
    prompt: '【讀圖題 4】讀世界年降水量分佈圖：從 A 向 B 年降水量逐漸（　），導致這種變化的主要原因是（　）的影響。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['減少；緯度', '增多；緯度', '減少；經度', '增多；經度'],
    answer: 0,
    explain: '由赤道（A）向高緯度（B）年降水量逐漸減少，主要受緯度因素影響。'
  },
  {
    id: 'w3-m5',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-map-read',
    sectionLabel: '4.3 讀圖題',
    type: 'choice',
    prompt: '【讀圖題 5】讀世界年降水量分佈圖：從 C 向 D 降水量逐漸（　），引起這種差異的主要影響因素是（　）。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['減少；海陸因素', '增多；海陸因素', '減少；緯度因素', '增多；緯度因素'],
    answer: 0,
    explain: '由中緯度沿海（C）向內陸（D）降水量逐漸減少，主要受海陸因素影響。'
  },
  {
    id: 'w3-m6',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-map-read',
    sectionLabel: '4.3 讀圖題',
    type: 'choice',
    prompt: '【讀圖題 6】讀世界年降水量分佈圖：E、F 相比，降水較多的是（　），降水較少的是（　）；這說明南北回歸線附近，大陸東岸降水較多、西岸較少。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['F 較多；E 較少', 'E 較多；F 較少', 'E、F 降水量相等', '兩地全年均無降水'],
    answer: 0,
    explain: '圖中 F 位於南回歸線附近的大陸東岸（降水較多），E 位於大陸西岸（降水較少）。'
  },
  {
    id: 'w3-m7',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-map-read',
    sectionLabel: '4.3 讀圖題',
    type: 'choice',
    prompt: '【讀圖題 7】讀世界年降水量分佈圖：赤道附近降水比兩極地區降水（　）。',
    image: './images/w3-p3-abcdef-map.png',
    imageCaption: '世界年降水量分佈圖（標示 A–F 地點）',
    options: ['多', '少', '一樣多', '無法比較'],
    answer: 0,
    explain: '赤道附近地帶降水豐富，明顯比兩極地區降水「多」。'
  },

  // 4.3 繪圖題（1 題）
  {
    id: 'w3-draw',
    unit: '4.3 降水的變化與分佈',
    section: '4.3-draw',
    sectionLabel: '4.3 繪圖題',
    type: 'chart',
    prompt: '【繪圖題】根據表格數據：1月10、2月5、3月22、4月75、5月100、6月125、7月175、8月200、9月150、10月75、11月50、12月25（毫米），請問該地哪個月份降水量最多？哪個月份最少？年降水量大約是多少毫米？',
    data: [10, 5, 22, 75, 100, 125, 175, 200, 150, 75, 50, 25],
    options: ['8月最多；2月最少；年降水量 1012 mm', '7月最多；1月最少；年降水量 980 mm', '8月最多；1月最少；年降水量 1000 mm', '9月最多；2月最少；年降水量 1050 mm'],
    answer: 0,
    explain: '8月最高（200mm），2月最低（5mm），12個月總和 = 10+5+22+75+100+125+175+200+150+75+50+25 = 1012 mm。'
  },

  // ==================== 課上練習(4) 降水量柱狀圖練習（綜合概念題，4 題，組內隨機打亂） ====================
  {
    id: 'w4p-c1',
    unit: '降水量柱狀圖練習（綜合概念題）',
    section: '4.3-chart-concept',
    sectionLabel: '降水量柱狀圖綜合概念題',
    type: 'choice',
    prompt: '【綜合概念題 1】觀察「圖一」：最高月降水量 170mm（8月）、最低 5mm（2月），夏季（7–9月）均超過 100mm（多雨），冬季（12–2月）均低於 50mm（少雨），這個地區屬於哪種降水類型？',
    image: './images/w4p-c1.png',
    imageCaption: '圖一：某地多年月平均降水量柱狀圖',
    options: ['夏季多雨型（夏季多雨，冬季少雨）', '冬季多雨型', '全年多雨型', '全年少雨型'],
    answer: 0,
    explain: '夏季（7、8、9月）柱子超過 100mm（多雨），冬季（12、1、2月）低於 50mm（少雨），屬於「夏季多雨型」。'
  },
  {
    id: 'w4p-c2',
    unit: '降水量柱狀圖練習（綜合概念題）',
    section: '4.3-chart-concept',
    sectionLabel: '降水量柱狀圖綜合概念題',
    type: 'choice',
    prompt: '【綜合概念題 2】觀察「圖二（地點 B）」：全年 1 至 12 月柱子都很矮（最高僅 18mm、最低 4mm，均未超過 50mm），這個地區屬於哪種降水類型？',
    image: './images/w4p-c2.png',
    imageCaption: '圖二：地點 B 多年平均各月降水量柱狀圖',
    options: ['全年少雨型', '全年濕潤型', '全年多雨型', '冬季多雨型'],
    answer: 0,
    explain: '全年各月柱子都很矮且均低於 50mm（少雨），呈現全年少雨，屬於「全年少雨型」。'
  },
  {
    id: 'w4p-c3',
    unit: '降水量柱狀圖練習（綜合概念題）',
    section: '4.3-chart-concept',
    sectionLabel: '降水量柱狀圖綜合概念題',
    type: 'choice',
    prompt: '【綜合概念題 3】觀察「圖三（地點 C）」：各月柱子高度變化平穩（最高約 90mm、最低約 60mm），大多維持在 50 至 100 毫米之間，屬於哪種降水類型？',
    image: './images/w4p-c3.png',
    imageCaption: '圖三：地點 C 多年平均各月降水量柱狀圖',
    options: ['全年濕潤型', '全年多雨型', '全年少雨型', '夏季多雨型'],
    answer: 0,
    explain: '全年各月柱子維持在 50–100mm（濕潤）之間且變化平穩，屬於「全年濕潤型」。'
  },
  {
    id: 'w4p-c4',
    unit: '降水量柱狀圖練習（綜合概念題）',
    section: '4.3-chart-concept',
    sectionLabel: '降水量柱狀圖綜合概念題',
    type: 'choice',
    prompt: '【綜合概念題 4】觀察「圖四（地點 D）」：最高月降水量 280mm（7月），夏季（6–8月）均超過 100mm（多雨），冬季（12–2月）均低於 50mm（少雨），這個地區屬於哪種降水類型？',
    image: './images/w4p-c4.png',
    imageCaption: '圖四：地點 D 多年平均各月降水量柱狀圖',
    options: ['夏季多雨型（夏季多雨，冬季少雨）', '冬季多雨型', '全年多雨型', '全年濕潤型'],
    answer: 0,
    explain: '地點 D 夏季（6、7、8月）超過 100mm（多雨），冬季（12、1、2月）低於 50mm（少雨），屬於「夏季多雨型」。'
  },

  // ==================== 工作紙(4) 4.4 世界的氣候（20 題） ====================
  // 4.4 填空題（6 題，組內隨機打亂）
  {
    id: 'w4-f1',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '【填空題 1】（　）和（　）是氣候的兩大要素。',
    options: ['氣溫；降水', '緯度；海陸', '迎風坡；背風坡', '溫度；農業'],
    answer: 0,
    explain: '「氣溫」和「降水」是氣候的兩大要素。'
  },
  {
    id: 'w4-f2',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '【填空題 2】一個地方的氣候受該地（　）位置、（　）位置及地形等因素的影響。',
    options: ['緯度；海陸', '經度；海陸', '緯度；農業', '迎風坡；背風坡'],
    answer: 0,
    explain: '一個地方的氣候主要受「緯度」位置、「海陸」位置及地形等因素影響。'
  },
  {
    id: 'w4-f3',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '【填空題 3】氣候對（　）生產的影響最顯著。',
    options: ['農業', '災害', '海陸', '緯度'],
    answer: 0,
    explain: '氣候對「農業」生產的影響最顯著。'
  },
  {
    id: 'w4-f4',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '【填空題 4】氣候異常變化會給人類生產和生活帶來危害，甚至造成（　）；同時大量使用煤炭、過度砍伐森林，會導致（　）的惡化。',
    options: ['災害；全球氣候', '農業；全球氣候', '降水；迎風坡', '水分；溫度'],
    answer: 0,
    explain: '氣候異常可能造成「災害」，人類不當活動會導致「全球氣候」惡化。'
  },
  {
    id: 'w4-f5',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '【填空題 5】山地（　）多雨，（　）少雨。',
    options: ['迎風坡；背風坡', '背風坡；迎風坡', '高緯度；低緯度', '內陸；沿海'],
    answer: 0,
    explain: '山地「迎風坡」多雨，「背風坡」少雨。'
  },
  {
    id: 'w4-f6',
    unit: '4.4 世界的氣候',
    section: '4.4-fill',
    sectionLabel: '4.4 填空題',
    type: 'choice',
    prompt: '★【填空題 6】農作物的生長需要一定的（　）和（　），不同地區的氣溫和降水條件不同，所以同一種農作物在不同地區生長情況不同。',
    options: ['溫度；水分', '緯度；海陸', '迎風坡；背風坡', '災害；農業'],
    answer: 0,
    explain: '農作物生長需要一定的「溫度」和「水分」。'
  },

  // 4.4 簡答題（1 題）
  {
    id: 'w4-s1',
    unit: '4.4 世界的氣候',
    section: '4.4-short',
    sectionLabel: '4.4 簡答題',
    type: 'choice',
    prompt: '【簡答題 1】哪些因素會影響一個地方的氣候？一個地方的氣候受該地的（　）、（　）和（　）等因素所影響。',
    options: ['緯度位置、海陸位置、地形', '經度位置、農業、災害', '氣溫、降水、風力', '光照、氣壓、海陸位置'],
    answer: 0,
    explain: '影響氣候的三大主要自然因素是：緯度位置、海陸位置和地形。'
  },

  // 4.4 選擇題（13 題，組內隨機打亂）
  {
    id: 'w4-c1',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 1】組成氣候的兩個基本要素是？',
    options: ['A. 光照、降水', 'B. 氣溫、降水', 'C. 氣壓、降水', 'D. 氣壓、風力'],
    answer: 1,
    explain: '「氣溫」和「降水」是氣候的兩大基本要素。'
  },
  {
    id: 'w4-c2',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 2】天氣和氣候的差異是？',
    options: ['A. 天氣是經常變化的，氣候是相對穩定的', 'B. 天氣天天變，氣候永遠不變', 'C. 氣候是經常變化的，天氣是相對穩定的', 'D. 天氣和氣候是一樣的'],
    answer: 0,
    explain: '天氣是短時間內經常變化的，氣候是多年的平均狀況、相對穩定。'
  },
  {
    id: 'w4-c3',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 4】以下符合節能減排的措施是？',
    options: ['A. 購置大排量汽車上下班', 'B. 使用太陽能熱水器', 'C. 開「白晝燈」「長明燈」', 'D. 超市恢復免費提供一次性購物塑膠袋'],
    answer: 1,
    explain: '使用太陽能熱水器屬於清潔能源利用，符合節能減排。'
  },
  {
    id: 'w4-c5',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 5】11月22日小雪當天深圳20°C~28°C，哈爾濱-14°C~-6°C。造成兩地溫度差異的最主要因素是？',
    options: ['A. 海陸位置', 'B. 地形地勢', 'C. 緯度位置', 'D. 人類活動'],
    answer: 2,
    explain: '深圳緯度低、哈爾濱緯度高，南北溫差主要受「緯度位置」影響。'
  },
  {
    id: 'w4-c6',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 8】近一個世紀以來，全球氣候呈變暖趨勢。其主要原因是？',
    options: ['A. 地球距離太陽越來越近', 'B. 局部不斷發生戰爭', 'C. 各地頻繁發生森林火災', 'D. 人類活動大量排放二氧化碳'],
    answer: 3,
    explain: '人類大量燃燒化石燃料排放二氧化碳等溫室氣體，導致全球變暖。'
  },
  {
    id: 'w4-c9',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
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
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 12】熱帶雨林氣候對應典型自然景觀特點為？',
    options: ['A. 全年乾燥、荒漠廣佈', 'B. 全年高溫多雨、多層次茂密雨林植被', 'C. 夏季高溫少雨、冬季溫和多雨', 'D. 冬冷夏熱、草原稀疏分佈'],
    answer: 1,
    explain: '熱帶雨林氣候全年高溫多雨，植被為多層次茂密雨林。'
  },
  {
    id: 'w4-c13',
    unit: '4.4 世界的氣候',
    section: '4.4-choice',
    sectionLabel: '4.4 選擇題',
    type: 'choice',
    prompt: '【選擇題 13】澳門屬於哪一種主要的氣候類型？',
    options: ['A. 熱帶雨林氣候', 'B. 溫帶季風氣候', 'C. 亞熱帶海洋性季風氣候', 'D. 高山高原氣候'],
    answer: 2,
    explain: '澳門位於北回歸線以南沿海，屬於亞熱帶海洋性季風氣候。'
  }
];

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 嚴格維持「工作紙 4.3 各題型 → 4.3 柱狀圖綜合概念題 → 工作紙 4.4 各題型」的大順序，
 * 並將每個題型內部的題目順序隨機打亂（例如：4.3 填空題打亂 → 4.3 選擇題打亂 → ...）。
 */
export function buildShuffledQuestions(unitFilter = '全部題目') {
  const base =
    unitFilter === '全部題目'
      ? QUESTIONS
      : QUESTIONS.filter(q => q.unit === unitFilter);

  const grouped = new Map();
  base.forEach(q => {
    const key = q.section || q.unit;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(q);
  });

  const result = [];
  SECTION_ORDER.forEach(secKey => {
    if (grouped.has(secKey)) {
      result.push(...shuffleArray(grouped.get(secKey)));
      grouped.delete(secKey);
    }
  });
  grouped.forEach(items => {
    result.push(...shuffleArray(items));
  });
  return result;
}
