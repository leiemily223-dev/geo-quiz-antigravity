import React, { useState, useEffect, useMemo } from 'react';
import {
  Trophy, Users, QrCode, Play, CheckCircle2, XCircle,
  Calculator, Shuffle, BookOpen, Volume2, VolumeX,
  RotateCcw, ArrowRight, Sparkles, Copy, Check, Download, Maximize2, X
} from 'lucide-react';

const CLASS_SIZE = 17;

const QUESTIONS = [
  // 工作紙(3) 4.3 降水的變化與分佈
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
    id: 'w3-m1',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 1】世界年降水量分佈：（　）附近地區降水多，（　）地區降水少。',
    options: ['赤道；兩極', '兩極；赤道', '赤道；赤道', '兩極；兩極'],
    answer: 0,
    explain: '赤道附近降水多，兩極地區降水少。'
  },
  {
    id: 'w3-m2',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 2】南、北回歸線兩側，大陸（　）降水少，大陸（　）降水多。',
    options: ['西岸；東岸', '東岸；西岸', '內陸；沿海', '沿海；內陸'],
    answer: 0,
    explain: '南北回歸線附近，大陸東岸降水多，大陸西岸降水少。'
  },
  {
    id: 'w3-m3',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【看圖填空 3】中緯度（　）地區降水多，（　）地區降水少。',
    options: ['沿海；內陸', '內陸；沿海', '東岸；西岸', '兩極；赤道'],
    answer: 0,
    explain: '中緯度沿海地區受海洋水汽影響降水較多，內陸地區降水較少。'
  },
  {
    id: 'w3-m4',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【讀圖題 4】從A（赤道附近）向B（高緯度）年降水量逐漸（　），導致這種變化的主要原因是（　）的影響。',
    options: ['減少；緯度', '增多；緯度', '減少；經度', '增多；經度'],
    answer: 0,
    explain: '由赤道向兩極年降水量逐漸減少，主要受緯度因素影響。'
  },
  {
    id: 'w3-m5',
    unit: '4.3 降水的變化與分佈',
    type: 'choice',
    prompt: '【讀圖題 5】從C（中緯度沿海）向D（中緯度內陸）降水量逐漸（　），主要影響因素是（　）。',
    options: ['減少；海陸因素', '增多；海陸因素', '減少；緯度因素', '增多；緯度因素'],
    answer: 0,
    explain: '由沿海向內陸降水量逐漸減少，主要受海陸因素影響。'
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

  // 課上練習(4) 降水量柱狀圖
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

  // 工作紙(4) 4.4 世界的氣候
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
    prompt: '【選擇題 6】地形對降水的影響，描述正確的是？（山地迎風坡與背風坡）',
    options: ['A. 南坡是背風坡，降水多', 'B. 南坡是迎風坡，降水多', 'C. 北坡是背風坡，降水多', 'D. 北坡是迎風坡，降水多'],
    answer: 1,
    explain: '山地迎風坡暖濕氣流被迫抬升容易成雲致雨，因此迎風坡降水多、背風坡降水少。'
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
    prompt: '★【選擇題 9】義大利西西里島的氣候特徵是？',
    options: ['A. 夏季炎熱乾燥，冬季溫和多雨', 'B. 全年高溫多雨', 'C. 夏季高溫多雨，雨熱同期', 'D. 夏熱冬寒，全年降水少'],
    answer: 0,
    explain: '西西里島位於地中海地區，屬於地中海氣候：夏季炎熱乾燥，冬季溫和多雨。'
  },
  {
    id: 'w4-c10',
    unit: '4.4 世界的氣候',
    type: 'choice',
    prompt: '【選擇題 10】西西里島血橙3月進入中國市場（我國血橙一般12月上市）的優勢是？',
    options: ['A. 運費低，血橙價格低', 'B. 品質好，市場認可度高', 'C. 錯開我國血橙上市高峰，經濟效益高', 'D. 節日多，市場需求量大'],
    answer: 2,
    explain: '錯開中國本土血橙的上市高峰期，市場競爭小，經濟效益高。'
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

const COLORS = [
  'bg-rose-500 hover:bg-rose-600',
  'bg-blue-500 hover:bg-blue-600',
  'bg-amber-500 hover:bg-amber-600',
  'bg-emerald-500 hover:bg-emerald-600'
];

export default function App() {
  const [role, setRole] = useState('home'); // home | host | student | review
  const [unitFilter, setUnitFilter] = useState('全部題目');
  const [pin, setPin] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [studentPin, setStudentPin] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentNo, setStudentNo] = useState('1');
  const [joinedStudents, setJoinedStudents] = useState([]);
  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Tools
  const [showQR, setShowQR] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [pickedNo, setPickedNo] = useState(null);
  const [showCalc, setShowCalc] = useState(false);
  const [calcExpr, setCalcExpr] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const [copied, setCopied] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const urlPin = params.get('pin');
    if (mode === 'student') {
      setRole('student');
      if (urlPin) setStudentPin(urlPin);
    }
    if (window.location.origin && !window.location.origin.includes('null') && !window.location.hostname.includes('example')) {
      setCustomUrl(window.location.origin + window.location.pathname);
    }
  }, []);

  const filteredQuestions = useMemo(() => {
    if (unitFilter === '全部題目') return QUESTIONS;
    return QUESTIONS.filter(q => q.unit === unitFilter);
  }, [unitFilter]);

  const currentQ = filteredQuestions[qIndex];

  const baseShareUrl = customUrl.trim() || (window.location.origin + window.location.pathname);
  const studentJoinUrl = `${baseShareUrl.replace(/\/$/, '')}/?mode=student&pin=${pin}`;
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(studentJoinUrl)}`;

  const playBeep = (ok) => {
    if (!soundOn) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = ok ? 'sine' : 'sawtooth';
      osc.frequency.value = ok ? 660 : 220;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch {}
  };

  const handleSelectOption = (idx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const isCorrect = idx === currentQ.answer;
    playBeep(isCorrect);
    if (isCorrect) setScore(s => s + 100);
  };

  const handleNext = () => {
    if (qIndex + 1 < filteredQuestions.length) {
      setQIndex(qIndex + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
    setStarted(false);
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(studentJoinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const evalCalc = () => {
    try {
      // safe basic math eval
      if (!/^[0-9+\-*/().\s]+$/.test(calcExpr)) return;
      // eslint-disable-next-line no-new-func
      const res = Function(`"use strict"; return (${calcExpr})`)();
      setCalcExpr(String(res));
    } catch {
      setCalcExpr('錯誤');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => { setRole('home'); resetQuiz(); }}
            className="flex items-center gap-2 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow">
              地
            </div>
            <div>
              <div className="font-bold text-slate-800 text-sm sm:text-base leading-tight">
                中葡職業技術學校｜初二級地理
              </div>
              <div className="text-xs text-slate-500">2026-2027學年上學期 · 17人班級互動溫習</div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button onClick={() => setShowQR(true)} className="px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold flex items-center gap-1">
              <QrCode className="w-4 h-4" /> 學生QR
            </button>
            <button onClick={() => setShowTips(true)} className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> 讀圖秘訣
            </button>
            <button onClick={() => setShowPicker(true)} className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold flex items-center gap-1">
              <Shuffle className="w-4 h-4" /> 抽籤(1-17)
            </button>
            <button onClick={() => setShowCalc(true)} className="px-2.5 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-semibold flex items-center gap-1">
              <Calculator className="w-4 h-4" /> 計算機
            </button>
            <button onClick={() => setSoundOn(!soundOn)} className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200">
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        {role === 'home' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Kahoot 風格課堂測驗
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                4.3 降水與 4.4 世界的氣候 互動溫習平台
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                完整收錄三份工作紙題目，支援老師大螢幕投影、17位同學 iPad 掃碼登入及自主溫習。
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['全部題目', '4.3 降水的變化與分佈', '降水量柱狀圖練習', '4.4 世界的氣候'].map(u => (
                  <button
                    key={u}
                    onClick={() => setUnitFilter(u)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                      unitFilter === u ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mt-7">
                <button
                  onClick={() => { setRole('host'); resetQuiz(); }}
                  className="p-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-left shadow-md transition"
                >
                  <Users className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">教師主控台</div>
                  <div className="text-xs text-indigo-100 mt-1">產生房間 PIN、17人入房進度條與投影 QR Code</div>
                </button>

                <button
                  onClick={() => { setRole('student'); resetQuiz(); }}
                  className="p-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-left shadow-md transition"
                >
                  <Play className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">學生 iPad 登入</div>
                  <div className="text-xs text-emerald-100 mt-1">輸入 PIN 碼與學號姓名，即時搶答計分</div>
                </button>

                <button
                  onClick={() => { setRole('review'); resetQuiz(); setStarted(true); }}
                  className="p-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-left shadow-md transition"
                >
                  <Trophy className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">單機溫習模式</div>
                  <div className="text-xs text-amber-50 mt-1">免開房直接練習全部 {filteredQuestions.length} 題與詳解</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Host Lobby */}
        {role === 'host' && !started && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 text-center md:text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">房間 PIN 碼</div>
                <div className="text-5xl sm:text-6xl font-black tracking-widest text-slate-900">{pin}</div>
                <div className="text-sm text-slate-600">
                  已選單元：<span className="font-bold text-slate-800">{unitFilter}</span>（共 {filteredQuestions.length} 題）
                </div>
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span>初二級入房進度</span>
                    <span className="text-indigo-600">{joinedStudents.length} / {CLASS_SIZE} 人</span>
                  </div>
                  <div className="w-64 h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all"
                      style={{ width: `${Math.min(100, (joinedStudents.length / CLASS_SIZE) * 100)}%` }}
                    />
                  </div>
                  {joinedStudents.length >= CLASS_SIZE && (
                    <div className="text-xs text-emerald-600 font-bold mt-1">🎉 全員到齊！可以開始測驗</div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
                  <button
                    onClick={() => setStarted(true)}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-2 shadow"
                  >
                    <Play className="w-5 h-5" /> 開始測驗
                  </button>
                  <button
                    onClick={() => setShowQR(true)}
                    className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-2"
                  >
                    <Maximize2 className="w-4 h-4" /> 放大投影 QR Code
                  </button>
                  <button
                    onClick={() => setJoinedStudents(prev => prev.length < CLASS_SIZE ? [...prev, `學生 ${prev.length + 1}號`] : prev)}
                    className="px-3 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold"
                  >
                    + 模擬學生加入
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <img src={qrImgUrl} alt="學生版 QR Code" className="w-48 h-48 mx-auto rounded-xl bg-white p-2 shadow-sm" />
                <div className="text-xs text-slate-500 mt-2">iPad 掃碼直接進入學生版</div>
              </div>
            </div>
          </div>
        )}

        {/* Student Login */}
        {role === 'student' && !started && (
          <div className="max-w-md mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-extrabold text-slate-900 text-center">學生 iPad 登入</h2>
            <p className="text-xs text-slate-500 text-center mt-1">中葡職業技術學校 · 初二級地理</p>
            <div className="space-y-4 mt-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">房間 PIN 碼</label>
                <input
                  value={studentPin}
                  onChange={e => setStudentPin(e.target.value)}
                  placeholder="例如：1234"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center text-xl font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">學號 (1-17)</label>
                  <select
                    value={studentNo}
                    onChange={e => setStudentNo(e.target.value)}
                    className="w-full px-3 py-3 rounded-xl border border-slate-300 font-bold"
                  >
                    {Array.from({ length: CLASS_SIZE }, (_, i) => i + 1).map(n => (
                      <option key={n} value={n}>{n} 號</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">姓名</label>
                  <input
                    value={studentName}
                    onChange={e => setStudentName(e.target.value)}
                    placeholder="請輸入姓名"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <button
                onClick={() => setStarted(true)}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow"
              >
                進入測驗！
              </button>
            </div>
          </div>
        )}

        {/* Quiz Screen */}
        {started && !finished && currentQ && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">{currentQ.unit}</span>
              <span>第 {qIndex + 1} / {filteredQuestions.length} 題</span>
              <span className="text-amber-600">得分：{score}</span>
            </div>

            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-relaxed">
              {currentQ.prompt}
            </h2>

            {currentQ.type === 'chart' && currentQ.data && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="text-xs font-bold text-slate-500 mb-3">各月降水量柱狀圖（單位：mm）</div>
                <div className="flex items-end justify-between gap-1.5 h-44 pt-4 px-2 border-b border-l border-slate-300">
                  {currentQ.data.map((val, idx) => {
                    const maxVal = Math.max(...currentQ.data, 100);
                    const pct = Math.max(4, Math.round((val / maxVal) * 100));
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                        <span className="text-[10px] font-bold text-slate-600 mb-1">{val}</span>
                        <div
                          className="w-full max-w-[28px] bg-sky-500 rounded-t-md transition-all"
                          style={{ height: `${pct}%` }}
                        />
                        <span className="text-[10px] text-slate-500 mt-1">{idx + 1}月</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => {
                let stateClass = COLORS[idx % 4] + ' text-white';
                if (selectedOpt !== null) {
                  if (idx === currentQ.answer) {
                    stateClass = 'bg-emerald-600 text-white ring-4 ring-emerald-200';
                  } else if (idx === selectedOpt) {
                    stateClass = 'bg-rose-600 text-white opacity-90';
                  } else {
                    stateClass = 'bg-slate-100 text-slate-400';
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOpt !== null}
                    className={`p-4 sm:p-5 rounded-2xl font-bold text-left text-base sm:text-lg transition shadow-sm flex items-center justify-between ${stateClass}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && idx === currentQ.answer && <CheckCircle2 className="w-6 h-6 shrink-0" />}
                    {selectedOpt === idx && idx !== currentQ.answer && <XCircle className="w-6 h-6 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-sm text-indigo-900">
                  <span className="font-bold">解析：</span>{currentQ.explain}
                </div>
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-1.5 shrink-0"
                >
                  {qIndex + 1 < filteredQuestions.length ? '下一題' : '查看成績'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Result Screen */}
        {finished && (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
            <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
            <h2 className="text-3xl font-extrabold text-slate-900">測驗完成！</h2>
            {studentName && (
              <div className="text-slate-600 font-semibold">{studentNo} 號 {studentName}</div>
            )}
            <div className="text-5xl font-black text-indigo-600">{score} 分</div>
            <div className="text-sm text-slate-500">
              滿分 {filteredQuestions.length * 100} 分（答對 {score / 100} / {filteredQuestions.length} 題）
            </div>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={resetQuiz}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> 再玩一次
              </button>
            </div>
          </div>
        )}
      </main>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 relative space-y-4 shadow-2xl">
            <button onClick={() => setShowQR(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-slate-900">學生版 iPad 掃碼登入</h3>
            <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-200">
              <img src={qrImgUrl} alt="QR Code" className="w-60 h-60 mx-auto rounded-xl bg-white p-2 shadow" />
              <div className="text-xs font-bold text-indigo-600 mt-2">房間 PIN：{pin}</div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">網站公開網址（發佈到 GitHub 後貼上此處）：</label>
              <input
                value={customUrl}
                onChange={e => setCustomUrl(e.target.value)}
                placeholder="https://你的帳號.github.io/geo-quiz/"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={copyLink} className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center gap-1.5">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? '已複製連結' : '複製學生版連結'}
              </button>
              <a href={qrImgUrl} download="geo-quiz-qr.png" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-1">
                <Download className="w-4 h-4" /> 圖片
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tips Modal */}
      {showTips && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative space-y-3 shadow-2xl">
            <button onClick={() => setShowTips(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
            <h3 className="text-lg font-extrabold text-emerald-700">📖 降水量柱狀圖 讀圖小秘訣</h3>
            <ul className="text-sm text-slate-700 space-y-2 list-disc pl-5">
              <li><b>縱軸</b>代表降水量（單位：毫米 / mm），<b>橫軸</b>代表月份（1至12月）。</li>
              <li><b>多雨</b>：&gt; 100mm ｜ <b>濕潤</b>：50–100mm ｜ <b>少雨</b>：&lt; 50mm。</li>
              <li><b>全年多雨型</b>：每月柱子都很高（&gt;100mm）。</li>
              <li><b>全年少雨型</b>：每月柱子都很矮（&lt;50mm）。</li>
              <li><b>全年濕潤型</b>：每月柱子中等平穩（50–100mm）。</li>
              <li><b>夏季多雨型</b>：中間（6–8月）柱子特別高。</li>
              <li><b>冬季多雨型</b>：兩端（12–2月）柱子特別高。</li>
            </ul>
          </div>
        </div>
      )}

      {/* Random Picker Modal */}
      {showPicker && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xs w-full p-6 relative text-center space-y-4 shadow-2xl">
            <button onClick={() => setShowPicker(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
            <h3 className="text-lg font-extrabold text-slate-900">隨機抽籤（1–17號）</h3>
            <div className="text-6xl font-black text-amber-500 py-4">{pickedNo ?? '?'}</div>
            <button
              onClick={() => setPickedNo(Math.floor(1 + Math.random() * CLASS_SIZE))}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
            >
              抽一位同學回答！
            </button>
          </div>
        </div>
      )}

      {/* Calculator Modal */}
      {showCalc && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xs w-full p-5 relative space-y-3 shadow-2xl">
            <button onClick={() => setShowCalc(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-extrabold text-slate-900">年降水量小計算機</h3>
            <input
              value={calcExpr}
              onChange={e => setCalcExpr(e.target.value)}
              placeholder="例如：50+50+100..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-100 text-right font-mono text-lg font-bold"
            />
            <div className="grid grid-cols-4 gap-2">
              {['7','8','9','+','4','5','6','-','1','2','3','*','0','C','=','/'].map(k => (
                <button
                  key={k}
                  onClick={() => {
                    if (k === 'C') setCalcExpr('');
                    else if (k === '=') evalCalc();
                    else setCalcExpr(prev => prev + k);
                  }}
                  className={`py-2.5 rounded-xl font-bold ${k === '=' ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200'}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
