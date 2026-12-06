import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Trophy, Users, QrCode, Play, CheckCircle2, XCircle,
  Calculator, Shuffle, BookOpen, Volume2, VolumeX,
  RotateCcw, ArrowRight, Sparkles, Copy, Check, Download,
  Maximize2, X, Wifi, WifiOff, Clock, Award, LogOut, RefreshCw,
  Music, ZoomIn
} from 'lucide-react';
import {
  CLASS_SIZE,
  UNITS,
  AVATARS,
  AVATAR_COLORS,
  OPTION_STYLES,
  TIME_OPTIONS,
  QUESTIONS,
  buildShuffledQuestions
} from './data/questions';
import {
  BROKERS,
  getStateTopic,
  getClientTopic,
  createMqttClient
} from './lib/realtime';
import { soundEngine } from './lib/audio';

const QUESTION_MAP = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));

function getColorMeta(colorId) {
  return AVATAR_COLORS.find(c => c.id === colorId) || AVATAR_COLORS[0];
}

function getOrCreateStudentId() {
  try {
    const key = 'geo_student_id_v2';
    let id = sessionStorage.getItem(key);
    if (!id) {
      id = `stu-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return `stu-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function PrecipitationChart({ data }) {
  if (!data || !data.length) return null;
  const maxVal = Math.max(...data, 100);
  return (
    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
      <div className="text-xs font-bold text-slate-500 mb-3">各月降水量柱狀圖（單位：毫米 / mm）</div>
      <div className="flex items-end justify-between gap-1.5 h-44 pt-4 px-2 border-b border-l border-slate-300">
        {data.map((val, idx) => {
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
  );
}

function QuestionImage({ src, caption, compact = false, onZoom }) {
  if (!src) return null;
  return (
    <div className="bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200 text-center space-y-2">
      <button
        type="button"
        onClick={() => onZoom?.({ src, caption })}
        className="group relative inline-block mx-auto rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm p-1.5 hover:border-indigo-400 transition"
        title="點擊放大圖片"
      >
        <img
          src={src}
          alt={caption || '題目附圖'}
          className={`${compact ? 'max-h-44' : 'max-h-72 sm:max-h-80'} w-auto max-w-full object-contain mx-auto rounded-lg`}
        />
        <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-bold flex items-center gap-1 opacity-90 group-hover:bg-indigo-600 transition">
          <ZoomIn className="w-3.5 h-3.5" /> 點擊放大
        </span>
      </button>
      {caption && <div className="text-xs font-bold text-slate-500">{caption}</div>}
    </div>
  );
}

function AvatarBadge({ avatar, color, size = 'md' }) {
  const colorMeta = getColorMeta(color);
  const sizeClass =
    size === 'xl'
      ? 'w-20 h-20 text-4xl'
      : size === 'lg'
        ? 'w-14 h-14 text-3xl'
        : size === 'sm'
          ? 'w-9 h-9 text-lg'
          : 'w-11 h-11 text-2xl';
  return (
    <div
      className={`${sizeClass} ${colorMeta.bg} rounded-full flex items-center justify-center shadow-sm shrink-0 select-none border-2 border-white`}
    >
      <span>{avatar || '🐼'}</span>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState('home'); // home | host | student | review
  const [unitFilter, setUnitFilter] = useState('全部題目');
  const [timeLimitSec, setTimeLimitSec] = useState(20);

  // 教師端狀態
  const [pin, setPin] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [hostBrokerIdx, setHostBrokerIdx] = useState(0);
  const [hostConnStatus, setHostConnStatus] = useState('idle'); // idle | connecting | connected | disconnected
  const [hostState, setHostState] = useState(null);
  const [hostTimeLeft, setHostTimeLeft] = useState(0);
  const hostStateRef = useRef(null);
  const hostMqttRef = useRef(null);
  const autoRevealTimerRef = useRef(null);

  // 學生端狀態
  const [studentId] = useState(() => getOrCreateStudentId());
  const [studentPin, setStudentPin] = useState('');
  const [studentBrokerIdx, setStudentBrokerIdx] = useState(0);
  const [urlHasBroker, setUrlHasBroker] = useState(false);
  const [studentNo, setStudentNo] = useState('1');
  const [studentName, setStudentName] = useState('');
  const [studentAvatar, setStudentAvatar] = useState(() => AVATARS[Math.floor(Math.random() * AVATARS.length)]);
  const [studentColor, setStudentColor] = useState(() => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)].id);
  const [studentJoined, setStudentJoined] = useState(false);
  const [studentConfirmed, setStudentConfirmed] = useState(false);
  const [studentConnStatus, setStudentConnStatus] = useState('idle'); // idle | connecting | connected | disconnected
  const [studentError, setStudentError] = useState('');
  const [roomState, setRoomState] = useState(null);
  const [studentTimeLeft, setStudentTimeLeft] = useState(0);
  const [studentPickedOpt, setStudentPickedOpt] = useState(null);
  const [studentKicked, setStudentKicked] = useState(false);
  const studentMqttRef = useRef(null);
  const studentConfirmedRef = useRef(false);
  const studentRoomStateRef = useRef(null);

  // 單機溫習模式狀態
  const [reviewQuestions, setReviewQuestions] = useState(() => buildShuffledQuestions('全部題目'));
  const [reviewQIndex, setReviewQIndex] = useState(0);
  const [reviewSelectedOpt, setReviewSelectedOpt] = useState(null);
  const [reviewScore, setReviewScore] = useState(0);
  const [reviewFinished, setReviewFinished] = useState(false);

  // 課堂工具彈窗
  const [showQR, setShowQR] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [pickedNo, setPickedNo] = useState(null);
  const [showCalc, setShowCalc] = useState(false);
  const [calcExpr, setCalcExpr] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const [bgmOn, setBgmOn] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('mode') !== 'student';
    } catch {
      return true;
    }
  });
  const [bgmActive, setBgmActive] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

  // 初始化：解析網址參數
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const urlPin = params.get('pin');
    const urlBroker = params.get('b');
    if (mode === 'student') {
      setRole('student');
      if (urlPin) setStudentPin(urlPin);
      if (urlBroker !== null && (urlBroker === '0' || urlBroker === '1')) {
        setStudentBrokerIdx(Number(urlBroker));
        setUrlHasBroker(true);
      }
    }
    if (
      window.location.origin &&
      !window.location.origin.includes('null') &&
      !window.location.hostname.includes('example')
    ) {
      setCustomUrl(window.location.origin + window.location.pathname);
    }
  }, []);

  const filteredQuestions = useMemo(() => {
    if (unitFilter === '全部題目') return QUESTIONS;
    return QUESTIONS.filter(q => q.unit === unitFilter);
  }, [unitFilter]);

  const baseShareUrl = customUrl.trim() || (window.location.origin + window.location.pathname);
  const activePin = role === 'host' ? pin : (studentPin || pin);
  const studentJoinUrl = `${baseShareUrl.replace(/\/$/, '')}/?mode=student&pin=${activePin}&b=${hostBrokerIdx}`;
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(studentJoinUrl)}`;

  // 同步音效開關與背景輕音樂（符合瀏覽器首次互動後播放政策）
  useEffect(() => {
    soundEngine.setSfxEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    if (!bgmOn) {
      soundEngine.stopBgm();
      setBgmActive(false);
      return;
    }
    const tryStart = (e) => {
      if (!bgmOn) return;
      if (e?.target?.closest?.('[data-bgm-toggle]')) return;
      soundEngine.startBgm();
      setBgmActive(true);
    };
    window.addEventListener('pointerdown', tryStart, { once: true });
    window.addEventListener('keydown', tryStart, { once: true });
    return () => {
      window.removeEventListener('pointerdown', tryStart);
      window.removeEventListener('keydown', tryStart);
    };
  }, [bgmOn]);

  useEffect(() => {
    return () => {
      soundEngine.stopBgm();
    };
  }, []);

  const toggleBgm = () => {
    if (bgmOn && bgmActive) {
      soundEngine.stopBgm();
      setBgmOn(false);
      setBgmActive(false);
    } else {
      setBgmOn(true);
      soundEngine.startBgm();
      setBgmActive(true);
    }
  };

  const ensureBgmIfEnabled = () => {
    if (bgmOn && !soundEngine.isBgmPlaying()) {
      soundEngine.startBgm();
      setBgmActive(true);
    }
  };

  // ==================== 教師端即時連線與控場 ====================

  const publishHostState = (nextState) => {
    const stamped = { ...nextState, updatedAt: Date.now() };
    hostStateRef.current = stamped;
    setHostState(stamped);
    hostMqttRef.current?.publishJson(getStateTopic(stamped.pin), stamped, { qos: 1, retain: true });
  };

  const clearAutoRevealTimer = () => {
    if (autoRevealTimerRef.current) {
      clearTimeout(autoRevealTimerRef.current);
      autoRevealTimerRef.current = null;
    }
  };

  const handleHostIncoming = (msg) => {
    const current = hostStateRef.current;
    if (!current || !msg || !msg.type) return;

    if (msg.type === 'join') {
      const existsIdx = current.players.findIndex(p => p.id === msg.studentId);
      const existing = existsIdx >= 0 ? current.players[existsIdx] : null;
      const cleanName = String(msg.name || '').trim().slice(0, 20);
      const playerObj = {
        id: msg.studentId,
        no: Number(msg.no) || 1,
        name: cleanName,
        avatar: msg.avatar || '🐼',
        color: msg.color || 'indigo',
        score: existing?.score ?? 0,
        correctCount: existing?.correctCount ?? 0,
        streak: existing?.streak ?? 0,
        lastEarned: existing?.lastEarned ?? 0,
        lastCorrect: existing?.lastCorrect ?? null,
        lastOption: existing?.lastOption ?? null
      };
      const nextPlayers = [...current.players];
      if (existsIdx >= 0) {
        nextPlayers[existsIdx] = playerObj;
      } else {
        nextPlayers.push(playerObj);
        soundEngine.playJoin();
      }
      publishHostState({ ...current, players: nextPlayers });
      return;
    }

    if (msg.type === 'update_profile') {
      const existsIdx = current.players.findIndex(p => p.id === msg.studentId);
      if (existsIdx < 0) return;
      const nextPlayers = current.players.map(p =>
        p.id === msg.studentId
          ? {
              ...p,
              avatar: msg.avatar || p.avatar,
              color: msg.color || p.color,
              name: msg.name ? String(msg.name).trim().slice(0, 20) : p.name,
              no: msg.no ? Number(msg.no) : p.no
            }
          : p
      );
      publishHostState({ ...current, players: nextPlayers });
      return;
    }

    if (msg.type === 'leave') {
      if (current.phase !== 'lobby') return;
      const nextPlayers = current.players.filter(p => p.id !== msg.studentId);
      publishHostState({ ...current, players: nextPlayers });
      return;
    }

    if (msg.type === 'answer') {
      if (current.phase !== 'question') return;
      if (msg.qIndex !== current.qIndex) return;
      if (current.answeredIds.includes(msg.studentId)) return;

      const qId = current.questionIds[current.qIndex];
      const q = QUESTION_MAP[qId];
      if (!q) return;

      const optIdx = Number(msg.optionIdx);
      if (Number.isNaN(optIdx) || optIdx < 0 || optIdx > 3) return;

      const isCorrect = optIdx === q.answer;
      const elapsedMs = Math.max(0, Date.now() - (current.questionStartedAt || Date.now()));
      const limitMs = (current.timeLimitSec || 0) * 1000;
      const earned = isCorrect
        ? (limitMs > 0
            ? Math.round(600 + 400 * Math.max(0, 1 - elapsedMs / limitMs))
            : 1000)
        : 0;

      const nextCounts = [...current.answerCounts];
      nextCounts[optIdx] = (nextCounts[optIdx] || 0) + 1;
      const nextAnsweredIds = [...current.answeredIds, msg.studentId];

      const nextPlayers = current.players.map(p => {
        if (p.id !== msg.studentId) return p;
        return {
          ...p,
          score: p.score + earned,
          correctCount: p.correctCount + (isCorrect ? 1 : 0),
          streak: isCorrect ? p.streak + 1 : 0,
          lastEarned: earned,
          lastCorrect: isCorrect,
          lastOption: optIdx
        };
      });

      const nextState = {
        ...current,
        players: nextPlayers,
        answerCounts: nextCounts,
        answeredIds: nextAnsweredIds
      };
      publishHostState(nextState);

      if (nextPlayers.length > 0 && nextAnsweredIds.length >= nextPlayers.length) {
        clearAutoRevealTimer();
        autoRevealTimerRef.current = setTimeout(() => {
          const latest = hostStateRef.current;
          if (latest && latest.phase === 'question' && latest.qIndex === current.qIndex) {
            publishHostState({ ...latest, phase: 'reveal' });
          }
        }, 600);
      }
    }
  };

  // 當教師切換至 host 角色時建立 MQTT 連線
  useEffect(() => {
    if (role !== 'host') {
      clearAutoRevealTimer();
      hostMqttRef.current?.end();
      hostMqttRef.current = null;
      hostStateRef.current = null;
      setHostState(null);
      setHostConnStatus('idle');
      return;
    }

    const qIds = (unitFilter === '全部題目' ? QUESTIONS : QUESTIONS.filter(q => q.unit === unitFilter)).map(q => q.id);
    const existingPlayers = hostStateRef.current?.pin === pin ? hostStateRef.current.players : [];
    const initial = hostStateRef.current?.pin === pin
      ? { ...hostStateRef.current, brokerIndex: hostBrokerIdx }
      : {
          hostId: Math.random().toString(36).slice(2, 10),
          pin,
          brokerIndex: hostBrokerIdx,
          phase: 'lobby',
          unitFilter,
          questionIds: qIds,
          qIndex: 0,
          timeLimitSec,
          questionStartedAt: null,
          players: existingPlayers,
          answerCounts: [0, 0, 0, 0],
          answeredIds: [],
          updatedAt: Date.now()
        };

    hostStateRef.current = initial;
    setHostState(initial);
    setHostConnStatus('connecting');

    let didConnect = false;
    const mqttWrapper = createMqttClient({
      brokerIndex: hostBrokerIdx,
      clientIdPrefix: 'geo-host',
      onConnect: () => {
        didConnect = true;
        setHostConnStatus('connected');
        mqttWrapper.subscribe(getClientTopic(pin), { qos: 1 });
        if (hostStateRef.current) {
          const synced = { ...hostStateRef.current, brokerIndex: hostBrokerIdx, updatedAt: Date.now() };
          hostStateRef.current = synced;
          setHostState(synced);
          mqttWrapper.publishJson(getStateTopic(pin), synced, { qos: 1, retain: true });
        }
      },
      onDisconnect: () => {
        setHostConnStatus('disconnected');
      },
      onMessage: (_topic, data) => {
        handleHostIncoming(data);
      }
    });
    hostMqttRef.current = mqttWrapper;

    // 若 6 秒內無法連上主伺服器，自動切換備援伺服器
    const fallbackTimer = setTimeout(() => {
      if (!didConnect && hostBrokerIdx === 0) {
        setHostBrokerIdx(1);
      }
    }, 6000);

    return () => {
      clearTimeout(fallbackTimer);
      clearAutoRevealTimer();
      mqttWrapper.end();
      if (hostMqttRef.current === mqttWrapper) {
        hostMqttRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, pin, hostBrokerIdx]);

  // 教師在大廳更改單元或作答秒數時，同步更新房間狀態
  useEffect(() => {
    if (role !== 'host') return;
    const current = hostStateRef.current;
    if (!current || current.phase !== 'lobby') return;
    const qIds = filteredQuestions.map(q => q.id);
    if (
      current.unitFilter === unitFilter &&
      current.timeLimitSec === timeLimitSec &&
      current.questionIds.length === qIds.length
    ) {
      return;
    }
    publishHostState({
      ...current,
      unitFilter,
      timeLimitSec,
      questionIds: qIds
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitFilter, timeLimitSec, filteredQuestions]);

  // 教師端倒數計時器
  useEffect(() => {
    if (role !== 'host' || !hostState || hostState.phase !== 'question') return;
    if (!hostState.timeLimitSec || hostState.timeLimitSec <= 0) {
      setHostTimeLeft(0);
      return;
    }

    const tick = () => {
      const current = hostStateRef.current;
      if (!current || current.phase !== 'question') return;
      const elapsedSec = (Date.now() - (current.questionStartedAt || Date.now())) / 1000;
      const rem = Math.max(0, Math.ceil(current.timeLimitSec - elapsedSec));
      setHostTimeLeft(rem);
      if (rem <= 0) {
        clearAutoRevealTimer();
        publishHostState({ ...current, phase: 'reveal' });
      }
    };

    tick();
    const iv = setInterval(tick, 200);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, hostState?.phase, hostState?.qIndex, hostState?.questionStartedAt, hostState?.timeLimitSec]);

  const hostStartQuiz = () => {
    const current = hostStateRef.current;
    if (!current || current.questionIds.length === 0) return;
    clearAutoRevealTimer();
    const shuffledIds = buildShuffledQuestions(current.unitFilter).map(q => q.id);
    const resetPlayers = current.players.map(p => ({
      ...p,
      score: 0,
      correctCount: 0,
      streak: 0,
      lastEarned: 0,
      lastCorrect: null,
      lastOption: null
    }));
    soundEngine.playStart();
    ensureBgmIfEnabled();
    publishHostState({
      ...current,
      questionIds: shuffledIds,
      phase: 'question',
      qIndex: 0,
      questionStartedAt: Date.now(),
      players: resetPlayers,
      answerCounts: [0, 0, 0, 0],
      answeredIds: []
    });
  };

  const hostRevealNow = () => {
    const current = hostStateRef.current;
    if (!current || current.phase !== 'question') return;
    clearAutoRevealTimer();
    publishHostState({ ...current, phase: 'reveal' });
  };

  const hostShowLeaderboard = () => {
    const current = hostStateRef.current;
    if (!current) return;
    publishHostState({ ...current, phase: 'leaderboard' });
  };

  const hostNextQuestion = () => {
    const current = hostStateRef.current;
    if (!current) return;
    clearAutoRevealTimer();
    if (current.qIndex + 1 < current.questionIds.length) {
      const clearedPlayers = current.players.map(p => ({
        ...p,
        lastEarned: 0,
        lastCorrect: null,
        lastOption: null
      }));
      soundEngine.playStart();
      publishHostState({
        ...current,
        phase: 'question',
        qIndex: current.qIndex + 1,
        questionStartedAt: Date.now(),
        players: clearedPlayers,
        answerCounts: [0, 0, 0, 0],
        answeredIds: []
      });
    } else {
      soundEngine.playFanfare();
      publishHostState({ ...current, phase: 'finished' });
    }
  };

  const hostRemovePlayer = (id) => {
    const current = hostStateRef.current;
    if (!current) return;
    publishHostState({
      ...current,
      players: current.players.filter(p => p.id !== id)
    });
  };

  const hostBackToLobby = () => {
    const current = hostStateRef.current;
    if (!current) return;
    clearAutoRevealTimer();
    const resetPlayers = current.players.map(p => ({
      ...p,
      score: 0,
      correctCount: 0,
      streak: 0,
      lastEarned: 0,
      lastCorrect: null,
      lastOption: null
    }));
    publishHostState({
      ...current,
      phase: 'lobby',
      qIndex: 0,
      questionStartedAt: null,
      players: resetPlayers,
      answerCounts: [0, 0, 0, 0],
      answeredIds: []
    });
  };

  const hostRegeneratePin = () => {
    clearAutoRevealTimer();
    hostStateRef.current = null;
    setPin(String(Math.floor(1000 + Math.random() * 9000)));
  };

  const exportCsv = () => {
    if (!hostState) return;
    const sorted = [...hostState.players].sort((a, b) => b.score - a.score || a.no - b.no);
    const lines = ['名次,學號,姓名,答對題數,總分'];
    sorted.forEach((p, idx) => {
      const safeName = `"${String(p.name).replace(/"/g, '""')}"`;
      lines.push(`${idx + 1},${p.no},${safeName},${p.correctCount},${p.score}`);
    });
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `初二地理測驗成績_房間${hostState.pin}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ==================== 學生端即時連線與同步 ====================

  const disconnectStudent = (sendLeave = false) => {
    if (sendLeave && studentMqttRef.current && studentPin) {
      studentMqttRef.current.publishJson(
        getClientTopic(studentPin.trim()),
        { type: 'leave', studentId },
        { qos: 1 }
      );
    }
    studentMqttRef.current?.end();
    studentMqttRef.current = null;
    studentConfirmedRef.current = false;
    studentRoomStateRef.current = null;
    setStudentJoined(false);
    setStudentConfirmed(false);
    setStudentConnStatus('idle');
    setRoomState(null);
    setStudentPickedOpt(null);
  };

  const connectStudentToRoom = (targetPin, brokerIdxToUse) => {
    studentMqttRef.current?.end();
    studentConfirmedRef.current = false;
    studentRoomStateRef.current = null;
    setStudentConfirmed(false);
    setStudentKicked(false);
    setStudentError('');
    setStudentConnStatus('connecting');

    const cleanPin = targetPin.trim();
    const cleanName = studentName.trim();
    const joinPayload = {
      type: 'join',
      studentId,
      no: Number(studentNo),
      name: cleanName,
      avatar: studentAvatar,
      color: studentColor
    };

    const wrapper = createMqttClient({
      brokerIndex: brokerIdxToUse,
      clientIdPrefix: 'geo-stu',
      onConnect: () => {
        setStudentConnStatus('connected');
        wrapper.subscribe(getStateTopic(cleanPin), { qos: 1 });
        wrapper.publishJson(getClientTopic(cleanPin), joinPayload, { qos: 1 });
      },
      onDisconnect: () => {
        setStudentConnStatus('disconnected');
      },
      onMessage: (_topic, data) => {
        if (!data || data.pin !== cleanPin) return;
        studentRoomStateRef.current = data;
        setRoomState(data);
        const meInRoom = Array.isArray(data.players)
          ? data.players.find(p => p.id === studentId)
          : null;
        if (meInRoom) {
          studentConfirmedRef.current = true;
          setStudentConfirmed(true);
          setStudentError('');
        } else if (studentConfirmedRef.current) {
          // 曾經在房間內但現在被移除或房間已重置
          setStudentKicked(true);
          setStudentJoined(false);
          studentConfirmedRef.current = false;
          setStudentConfirmed(false);
          wrapper.end();
        }
      }
    });
    studentMqttRef.current = wrapper;
    return wrapper;
  };

  // 當學生端處於已加入但尚未被教師確認時，定期重送 join；若找不到房間則自動切換備援或提示錯誤
  useEffect(() => {
    if (role !== 'student' || !studentJoined) return;
    const cleanPin = studentPin.trim();
    if (!cleanPin) return;

    const retryIv = setInterval(() => {
      if (!studentConfirmedRef.current && studentMqttRef.current) {
        studentMqttRef.current.publishJson(
          getClientTopic(cleanPin),
          {
            type: 'join',
            studentId,
            no: Number(studentNo),
            name: studentName.trim(),
            avatar: studentAvatar,
            color: studentColor
          },
          { qos: 1 }
        );
      }
    }, 2000);

    let switchedBroker = false;
    const altTimer = setTimeout(() => {
      if (!studentRoomStateRef.current && !urlHasBroker && studentBrokerIdx === 0 && !switchedBroker) {
        switchedBroker = true;
        setStudentBrokerIdx(1);
        connectStudentToRoom(cleanPin, 1);
      }
    }, 4000);

    const notFoundTimer = setTimeout(() => {
      if (!studentRoomStateRef.current) {
        setStudentError('找不到此房間號碼，請確認老師大螢幕上的 4 位房間號碼是否正確。');
      }
    }, 8500);

    return () => {
      clearInterval(retryIv);
      clearTimeout(altTimer);
      clearTimeout(notFoundTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, studentJoined, studentBrokerIdx]);

  // 當學生更換題目時重置本地選項鎖定
  useEffect(() => {
    setStudentPickedOpt(null);
  }, [roomState?.qIndex, roomState?.phase]);

  // 學生端倒數進度條同步
  useEffect(() => {
    if (role !== 'student' || !roomState || roomState.phase !== 'question') return;
    if (!roomState.timeLimitSec || roomState.timeLimitSec <= 0) {
      setStudentTimeLeft(0);
      return;
    }
    const tick = () => {
      const elapsedSec = (Date.now() - (roomState.questionStartedAt || Date.now())) / 1000;
      setStudentTimeLeft(Math.max(0, Math.ceil(roomState.timeLimitSec - elapsedSec)));
    };
    tick();
    const iv = setInterval(tick, 200);
    return () => clearInterval(iv);
  }, [role, roomState?.phase, roomState?.qIndex, roomState?.questionStartedAt, roomState?.timeLimitSec]);

  // 離開學生模式時清理連線
  useEffect(() => {
    if (role !== 'student') {
      disconnectStudent(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role]);

  const handleStudentJoinSubmit = (e) => {
    e?.preventDefault();
    const cleanPin = studentPin.trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      setStudentError('請輸入 4 位數字房間號碼。');
      return;
    }
    setStudentError('');
    setStudentJoined(true);
    connectStudentToRoom(cleanPin, studentBrokerIdx);
  };

  const handleStudentProfileChange = (nextAvatar, nextColor) => {
    setStudentAvatar(nextAvatar);
    setStudentColor(nextColor);
    if (studentJoined && studentMqttRef.current && studentPin.trim()) {
      studentMqttRef.current.publishJson(
        getClientTopic(studentPin.trim()),
        {
          type: 'update_profile',
          studentId,
          no: Number(studentNo),
          name: studentName.trim(),
          avatar: nextAvatar,
          color: nextColor
        },
        { qos: 1 }
      );
    }
  };

  const handleStudentSubmitAnswer = (optIdx) => {
    if (!roomState || roomState.phase !== 'question') return;
    if (studentPickedOpt !== null) return;
    if (roomState.answeredIds?.includes(studentId)) return;

    setStudentPickedOpt(optIdx);
    soundEngine.playSubmit();
    studentMqttRef.current?.publishJson(
      getClientTopic(roomState.pin),
      {
        type: 'answer',
        studentId,
        qIndex: roomState.qIndex,
        optionIdx: optIdx
      },
      { qos: 1 }
    );
  };

  // ==================== 單機溫習模式 ====================

  const reviewQuestion = reviewQuestions[reviewQIndex];

  const handleReviewSelect = (idx) => {
    if (reviewSelectedOpt !== null) return;
    setReviewSelectedOpt(idx);
    const isCorrect = idx === reviewQuestion.answer;
    if (isCorrect) {
      soundEngine.playCorrect();
      setReviewScore(s => s + 100);
    } else {
      soundEngine.playWrong();
    }
  };

  const handleReviewNext = () => {
    if (reviewQIndex + 1 < reviewQuestions.length) {
      setReviewQIndex(reviewQIndex + 1);
      setReviewSelectedOpt(null);
    } else {
      setReviewFinished(true);
    }
  };

  const resetReview = (targetUnit = unitFilter) => {
    setReviewQuestions(buildShuffledQuestions(targetUnit));
    setReviewQIndex(0);
    setReviewSelectedOpt(null);
    setReviewScore(0);
    setReviewFinished(false);
  };

  // 工具函式
  const copyLink = () => {
    navigator.clipboard?.writeText(studentJoinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const evalCalc = () => {
    try {
      if (!/^[0-9+\-*/().\s]+$/.test(calcExpr)) return;
      // eslint-disable-next-line no-new-func
      const res = Function(`"use strict"; return (${calcExpr})`)();
      setCalcExpr(String(res));
    } catch {
      setCalcExpr('錯誤');
    }
  };

  // 輔助計算（教師端）
  const hostCurrentQ = hostState ? QUESTION_MAP[hostState.questionIds[hostState.qIndex]] : null;
  const hostSortedPlayers = useMemo(() => {
    if (!hostState?.players) return [];
    return [...hostState.players].sort((a, b) => b.score - a.score || a.no - b.no);
  }, [hostState?.players]);

  const hostPlayersByNo = useMemo(() => {
    if (!hostState?.players) return [];
    return [...hostState.players].sort((a, b) => a.no - b.no || a.name.localeCompare(b.name));
  }, [hostState?.players]);

  // 輔助計算（學生端）
  const studentCurrentQ = roomState ? QUESTION_MAP[roomState.questionIds?.[roomState.qIndex]] : null;
  const studentMe = useMemo(() => {
    if (!roomState?.players) return null;
    return roomState.players.find(p => p.id === studentId) || null;
  }, [roomState?.players, studentId]);
  const studentSortedPlayers = useMemo(() => {
    if (!roomState?.players) return [];
    return [...roomState.players].sort((a, b) => b.score - a.score || a.no - b.no);
  }, [roomState?.players]);
  const studentRank = studentSortedPlayers.findIndex(p => p.id === studentId) + 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50 flex flex-col">
      {/* 頂部導覽列 */}
      <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => {
              disconnectStudent(true);
              setRole('home');
              resetReview();
            }}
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
              <QrCode className="w-4 h-4" /> 學生二維碼
            </button>
            <button onClick={() => setShowTips(true)} className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> 讀圖秘訣
            </button>
            <button onClick={() => setShowPicker(true)} className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold flex items-center gap-1">
              <Shuffle className="w-4 h-4" /> 抽籤（1-17）
            </button>
            <button onClick={() => setShowCalc(true)} className="px-2.5 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-semibold flex items-center gap-1">
              <Calculator className="w-4 h-4" /> 計算機
            </button>
            <button
              data-bgm-toggle="true"
              onClick={toggleBgm}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                bgmOn && bgmActive
                  ? 'bg-violet-600 text-white shadow-sm hover:bg-violet-700'
                  : 'bg-violet-50 text-violet-700 hover:bg-violet-100'
              }`}
              title="切換輕鬆柔和背景音樂"
            >
              <Music className="w-4 h-4" /> {bgmOn && bgmActive ? '輕音樂：開' : '輕音樂：關'}
            </button>
            <button
              onClick={() => setSoundOn(!soundOn)}
              title={soundOn ? '關閉提示音效' : '開啟提示音效'}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* 主要內容區 */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        {/* ==================== 首頁 ==================== */}
        {role === 'home' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" /> 即時課堂互動測驗
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                4.3 降水與 4.4 世界的氣候 互動溫習平台
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                完整收錄三份工作紙題目，支援老師大螢幕即時控場、17位同學平板掃碼入房選頭像及單機自主溫習。
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {UNITS.map(u => (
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
                  onClick={() => setRole('host')}
                  className="p-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-left shadow-md transition"
                >
                  <Users className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">教師主控台</div>
                  <div className="text-xs text-indigo-100 mt-1">
                    建立房間、即時查看17位同學頭像入房進度、統一按開始與公佈答案
                  </div>
                </button>

                <button
                  onClick={() => setRole('student')}
                  className="p-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-left shadow-md transition"
                >
                  <Play className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">學生平板登入</div>
                  <div className="text-xs text-emerald-100 mt-1">
                    輸入房間號碼、學號姓名與更換可愛頭像，在大廳等候老師開始測驗
                  </div>
                </button>

                <button
                  onClick={() => { resetReview(); setRole('review'); }}
                  className="p-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-left shadow-md transition"
                >
                  <Trophy className="w-8 h-8 mb-3 opacity-90" />
                  <div className="font-bold text-lg">單機溫習模式</div>
                  <div className="text-xs text-amber-50 mt-1">
                    免連線直接練習全部 {filteredQuestions.length} 題與即時解析
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 教師主控台：大廳 ==================== */}
        {role === 'host' && hostState?.phase === 'lobby' && (
          <div className="space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-3 flex-1 w-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      hostConnStatus === 'connected'
                        ? 'bg-emerald-100 text-emerald-700'
                        : hostConnStatus === 'connecting'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-rose-100 text-rose-700'
                    }`}>
                      {hostConnStatus === 'connected' ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                      {hostConnStatus === 'connected'
                        ? `即時連線已就緒（${BROKERS[hostBrokerIdx].name}）`
                        : hostConnStatus === 'connecting'
                          ? '正在連線至即時伺服器…'
                          : '連線中斷，正在自動重新連線…'}
                    </span>
                    <button
                      onClick={hostRegeneratePin}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
                    >
                      <RefreshCw className="w-3 h-3" /> 換一組房間號碼
                    </button>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-indigo-600">房間號碼</div>
                    <div className="text-5xl sm:text-6xl font-black tracking-widest text-slate-900">{pin}</div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-bold text-slate-600">測驗單元（共 {filteredQuestions.length} 題）：</div>
                    <div className="flex flex-wrap gap-1.5">
                      {UNITS.map(u => (
                        <button
                          key={u}
                          onClick={() => setUnitFilter(u)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            unitFilter === u ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> 每題作答限時：
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {TIME_OPTIONS.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => setTimeLimitSec(opt.value)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            timeLimitSec === opt.value ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-center justify-between text-xs font-bold mb-1 max-w-sm">
                      <span>初二級入房進度</span>
                      <span className="text-indigo-600">{hostState.players.length} / {CLASS_SIZE} 人</span>
                    </div>
                    <div className="w-full max-w-sm h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${Math.min(100, (hostState.players.length / CLASS_SIZE) * 100)}%` }}
                      />
                    </div>
                    {hostState.players.length >= CLASS_SIZE && (
                      <div className="text-xs text-emerald-600 font-bold mt-1">🎉 全班 17 位同學已到齊！可以開始測驗</div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={hostStartQuiz}
                      disabled={hostConnStatus !== 'connected'}
                      className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold flex items-center gap-2 shadow"
                    >
                      <Play className="w-5 h-5" /> 開始測驗（{hostState.players.length} 人）
                    </button>
                    <button
                      onClick={() => setShowQR(true)}
                      className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-2"
                    >
                      <Maximize2 className="w-4 h-4" /> 放大投影二維碼
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center self-center">
                  <img src={qrImgUrl} alt="學生版二維碼" className="w-48 h-48 mx-auto rounded-xl bg-white p-2 shadow-sm" />
                  <div className="text-xs text-slate-500 mt-2">平板掃碼直接進入大廳</div>
                </div>
              </div>
            </div>

            {/* 即時學生頭像牆 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  已加入大廳的同學（{hostState.players.length} 人）
                </h2>
                <span className="text-xs text-slate-500">同學更換頭像時，畫面會即時同步更新</span>
              </div>

              {hostState.players.length === 0 ? (
                <div className="py-10 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  等待同學用平板掃描右上方二維碼加入大廳…
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {hostState.players.map(p => {
                    const c = getColorMeta(p.color);
                    return (
                      <div
                        key={p.id}
                        className={`relative flex items-center gap-2.5 p-2.5 rounded-2xl border ${c.light} transition`}
                      >
                        <AvatarBadge avatar={p.avatar} color={p.color} size="sm" />
                        <div className="min-w-0 flex-1">
                          {p.name ? (
                            <>
                              <div className="text-[11px] font-bold opacity-80">{p.no} 號</div>
                              <div className="text-sm font-extrabold truncate">{p.name}</div>
                            </>
                          ) : (
                            <div className="text-sm font-extrabold">{p.no} 號</div>
                          )}
                        </div>
                        <button
                          onClick={() => hostRemovePlayer(p.id)}
                          title="移出房間"
                          className="p-1 rounded-full hover:bg-black/10 text-slate-500"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 教師主控台：進行題目中 ==================== */}
        {role === 'host' && hostState?.phase === 'question' && hostCurrentQ && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-bold">
                {hostCurrentQ.sectionLabel || hostCurrentQ.unit} · 第 {hostState.qIndex + 1} / {hostState.questionIds.length} 題
              </span>

              <div className="flex items-center gap-3">
                {hostState.timeLimitSec > 0 && (
                  <div className={`px-4 py-1.5 rounded-full font-black text-lg flex items-center gap-1.5 ${
                    hostTimeLeft <= 5 ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-sky-100 text-sky-700'
                  }`}>
                    <Clock className="w-4 h-4" /> {hostTimeLeft} 秒
                  </div>
                )}
                <div className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold">
                  已作答：{hostState.answeredIds.length} / {hostState.players.length} 人
                </div>
                <button
                  onClick={hostRevealNow}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow"
                >
                  立即公佈答案
                </button>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-relaxed">
              {hostCurrentQ.prompt}
            </h2>

            {hostCurrentQ.image && (
              <QuestionImage
                src={hostCurrentQ.image}
                caption={hostCurrentQ.imageCaption}
                onZoom={setZoomedImage}
              />
            )}

            {hostCurrentQ.type === 'chart' && hostCurrentQ.data && (
              <PrecipitationChart data={hostCurrentQ.data} />
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              {hostCurrentQ.options.map((opt, idx) => (
                <div
                  key={idx}
                  className={`p-4 sm:p-5 rounded-2xl text-white font-bold text-base sm:text-lg flex items-center gap-3 shadow-sm ${OPTION_STYLES[idx % 4].bg.split(' ')[0]}`}
                >
                  <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                    {OPTION_STYLES[idx % 4].shape}
                  </span>
                  <span>{opt}</span>
                </div>
              ))}
            </div>

            {/* 全班即時作答情況（依學號排序） */}
            {hostPlayersByNo.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-slate-700">全班即時作答情況（依學號排序）</span>
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-700">已作答：{hostState.answeredIds.length} 人</span>
                    <span className="text-amber-700">
                      未作答：{Math.max(0, hostPlayersByNo.length - hostState.answeredIds.length)} 人
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {hostPlayersByNo.map(p => {
                    const hasAnswered = hostState.answeredIds.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition ${
                          hasAnswered
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <span>{p.avatar}</span>
                          <span className="truncate">{p.no}號 {p.name}</span>
                        </span>
                        <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] ${
                          hasAnswered ? 'bg-emerald-200/80 text-emerald-900' : 'bg-amber-200/80 text-amber-900'
                        }`}>
                          {hasAnswered ? '已作答 ✓' : '未作答'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 教師主控台：公佈答案與統計 ==================== */}
        {role === 'host' && hostState?.phase === 'reveal' && hostCurrentQ && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-bold">
                第 {hostState.qIndex + 1} / {hostState.questionIds.length} 題 · 正確答案揭曉
              </span>
              <div className="flex gap-2">
                <button
                  onClick={hostShowLeaderboard}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold flex items-center gap-1.5 shadow"
                >
                  <Trophy className="w-4 h-4" /> 查看即時排行榜
                </button>
                <button
                  onClick={hostNextQuestion}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold flex items-center gap-1.5 shadow"
                >
                  {hostState.qIndex + 1 < hostState.questionIds.length ? '下一題' : '揭曉最終頒獎台'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">{hostCurrentQ.prompt}</h2>

            {hostCurrentQ.image && (
              <QuestionImage
                src={hostCurrentQ.image}
                caption={hostCurrentQ.imageCaption}
                compact
                onZoom={setZoomedImage}
              />
            )}

            {/* 全班作答選項統計柱狀圖 */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="text-xs font-bold text-slate-500">
                全班作答統計（共 {hostState.answeredIds.length} 人作答）
              </div>
              <div className="space-y-2.5">
                {hostCurrentQ.options.map((opt, idx) => {
                  const count = hostState.answerCounts[idx] || 0;
                  const total = Math.max(1, hostState.answeredIds.length);
                  const pct = Math.round((count / total) * 100);
                  const isAns = idx === hostCurrentQ.answer;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border ${
                        isAns ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-bold mb-1.5">
                        <span className="flex items-center gap-2">
                          <span className={`w-6 h-6 rounded text-white text-xs flex items-center justify-center ${OPTION_STYLES[idx % 4].bar}`}>
                            {OPTION_STYLES[idx % 4].shape}
                          </span>
                          <span className={isAns ? 'text-emerald-900' : 'text-slate-700'}>{opt}</span>
                          {isAns && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                        </span>
                        <span className="text-slate-700">{count} 人（{pct}%）</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${OPTION_STYLES[idx % 4].bar}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 text-sm text-indigo-900">
              <span className="font-bold">教師講解解析：</span>{hostCurrentQ.explain}
            </div>

            {/* 本題全班作答明細（依學號排序） */}
            {hostPlayersByNo.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
                <div className="text-xs font-bold text-slate-700">本題全班作答明細（依學號排序）</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {hostPlayersByNo.map(p => {
                    const answered = hostState.answeredIds.includes(p.id);
                    const statusLabel = !answered
                      ? '未作答'
                      : p.lastCorrect
                        ? `答對 +${p.lastEarned}`
                        : '答錯';
                    const cardClass = !answered
                      ? 'bg-amber-50 border-amber-200 text-amber-800'
                      : p.lastCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-800';
                    const badgeClass = !answered
                      ? 'bg-amber-200/80 text-amber-900'
                      : p.lastCorrect
                        ? 'bg-emerald-200/80 text-emerald-900'
                        : 'bg-rose-200/80 text-rose-900';
                    return (
                      <div
                        key={p.id}
                        className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${cardClass}`}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <span>{p.avatar}</span>
                          <span className="truncate">{p.no}號 {p.name}</span>
                        </span>
                        <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] ${badgeClass}`}>
                          {statusLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 教師主控台：即時排行榜 ==================== */}
        {role === 'host' && hostState?.phase === 'leaderboard' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Trophy className="w-7 h-7 text-amber-500" /> 即時積分排行榜
              </h2>
              <button
                onClick={hostNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-1.5 shadow"
              >
                {hostState.qIndex + 1 < hostState.questionIds.length ? '進入下一題' : '揭曉最終頒獎台'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {hostSortedPlayers.map((p, idx) => (
                <div
                  key={p.id}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border ${
                    idx === 0 ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 text-center font-black text-lg text-slate-700">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}`}
                    </div>
                    <AvatarBadge avatar={p.avatar} color={p.color} size="sm" />
                    <div>
                      <div className="font-extrabold text-slate-900">{p.no} 號 {p.name}</div>
                      <div className="flex items-center gap-2 text-xs">
                        {p.lastEarned > 0 && (
                          <span className="text-emerald-600 font-bold">+{p.lastEarned} 分</span>
                        )}
                        {p.streak >= 2 && (
                          <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 font-bold">
                            🔥 連勝 {p.streak}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-xl font-black text-indigo-600">{p.score} 分</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 教師主控台：最終頒獎台 ==================== */}
        {role === 'host' && hostState?.phase === 'finished' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center space-y-6">
              <div>
                <Award className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                <h2 className="text-3xl font-black text-slate-900">測驗圓滿結束！榮譽頒獎台</h2>
                <p className="text-sm text-slate-500 mt-1">共完成 {hostState.questionIds.length} 題</p>
              </div>

              {hostSortedPlayers.length > 0 && (
                <div className="grid sm:grid-cols-3 gap-4 items-end max-w-2xl mx-auto pt-4">
                  {/* 亞軍 */}
                  {hostSortedPlayers[1] ? (
                    <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 order-2 sm:order-1">
                      <div className="text-3xl mb-2">🥈</div>
                      <div className="flex justify-center mb-2">
                        <AvatarBadge avatar={hostSortedPlayers[1].avatar} color={hostSortedPlayers[1].color} size="lg" />
                      </div>
                      <div className="font-extrabold text-slate-900">
                        {hostSortedPlayers[1].no} 號 {hostSortedPlayers[1].name}
                      </div>
                      <div className="text-xl font-black text-slate-700 mt-1">{hostSortedPlayers[1].score} 分</div>
                    </div>
                  ) : <div className="order-2 sm:order-1" />}

                  {/* 冠軍 */}
                  <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-2xl p-6 border-2 border-amber-300 shadow-md order-1 sm:order-2">
                    <div className="text-4xl mb-2">🥇</div>
                    <div className="flex justify-center mb-2">
                      <AvatarBadge avatar={hostSortedPlayers[0].avatar} color={hostSortedPlayers[0].color} size="xl" />
                    </div>
                    <div className="font-black text-lg text-slate-900">
                      {hostSortedPlayers[0].no} 號 {hostSortedPlayers[0].name}
                    </div>
                    <div className="text-2xl font-black text-amber-700 mt-1">{hostSortedPlayers[0].score} 分</div>
                  </div>

                  {/* 季軍 */}
                  {hostSortedPlayers[2] ? (
                    <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200 order-3">
                      <div className="text-3xl mb-2">🥉</div>
                      <div className="flex justify-center mb-2">
                        <AvatarBadge avatar={hostSortedPlayers[2].avatar} color={hostSortedPlayers[2].color} size="lg" />
                      </div>
                      <div className="font-extrabold text-slate-900">
                        {hostSortedPlayers[2].no} 號 {hostSortedPlayers[2].name}
                      </div>
                      <div className="text-xl font-black text-orange-700 mt-1">{hostSortedPlayers[2].score} 分</div>
                    </div>
                  ) : <div className="order-3" />}
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={exportCsv}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-2 shadow"
                >
                  <Download className="w-4 h-4" /> 匯出全班成績（CSV）
                </button>
                <button
                  onClick={hostBackToLobby}
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-2 shadow"
                >
                  <RotateCcw className="w-4 h-4" /> 回到大廳再玩一局
                </button>
              </div>
            </div>

            {hostSortedPlayers.length > 0 && (
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-extrabold text-slate-800 mb-3">全班成績一覽表</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 px-3">名次</th>
                        <th className="py-2 px-3">頭像</th>
                        <th className="py-2 px-3">學號</th>
                        <th className="py-2 px-3">姓名</th>
                        <th className="py-2 px-3">答對題數</th>
                        <th className="py-2 px-3 text-right">總分</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hostSortedPlayers.map((p, idx) => (
                        <tr key={p.id} className="border-b border-slate-100">
                          <td className="py-2.5 px-3 font-bold">{idx + 1}</td>
                          <td className="py-2.5 px-3"><AvatarBadge avatar={p.avatar} color={p.color} size="sm" /></td>
                          <td className="py-2.5 px-3">{p.no} 號</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">{p.name}</td>
                          <td className="py-2.5 px-3">{p.correctCount} / {hostState.questionIds.length}</td>
                          <td className="py-2.5 px-3 text-right font-black text-indigo-600">{p.score}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 學生端：階段 A 加入房間表單 ==================== */}
        {role === 'student' && !studentJoined && (
          <form
            onSubmit={handleStudentJoinSubmit}
            className="max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5"
          >
            <div className="text-center">
              <h2 className="text-2xl font-extrabold text-slate-900">學生平板登入</h2>
              <p className="text-xs text-slate-500 mt-1">中葡職業技術學校 · 初二級地理互動大廳</p>
            </div>

            {studentKicked && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold text-center">
                您已被移出房間或老師已重置房間，請重新加入。
              </div>
            )}

            {studentError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold text-center">
                {studentError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">房間號碼（4位數字）</label>
                <input
                  value={studentPin}
                  onChange={e => setStudentPin(e.target.value)}
                  placeholder="例如：1234"
                  maxLength={4}
                  inputMode="numeric"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center text-2xl font-black tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">學號（1-17）</label>
                  <select
                    value={studentNo}
                    onChange={e => setStudentNo(e.target.value)}
                    className="w-full px-3 py-3 rounded-xl border border-slate-300 font-bold bg-white"
                  >
                    {Array.from({ length: CLASS_SIZE }, (_, i) => i + 1).map(n => (
                      <option key={n} value={n}>{n} 號</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">姓名（選填）</label>
                  <input
                    value={studentName}
                    onChange={e => setStudentName(e.target.value)}
                    placeholder="可不填，直接按學號登入"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* 選擇頭像與底色 */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AvatarBadge avatar={studentAvatar} color={studentColor} size="md" />
                    <div>
                      <div className="text-xs font-bold text-slate-500">預覽我的專屬造型</div>
                      <div className="font-extrabold text-slate-800">
                        {studentNo} 號{studentName.trim() ? ` ${studentName.trim()}` : ''}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextA = AVATARS[Math.floor(Math.random() * AVATARS.length)];
                      const nextC = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)].id;
                      setStudentAvatar(nextA);
                      setStudentColor(nextC);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700"
                  >
                    隨機換造型
                  </button>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-600 mb-1.5">選擇圖示頭像：</div>
                  <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                    {AVATARS.map(av => (
                      <button
                        type="button"
                        key={av}
                        onClick={() => setStudentAvatar(av)}
                        className={`h-10 rounded-xl text-xl flex items-center justify-center transition ${
                          studentAvatar === av
                            ? 'bg-indigo-600 ring-2 ring-indigo-300 scale-105'
                            : 'bg-white border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-600 mb-1.5">選擇頭像底色：</div>
                  <div className="flex flex-wrap gap-2">
                    {AVATAR_COLORS.map(c => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => setStudentColor(c.id)}
                        title={c.label}
                        className={`w-8 h-8 rounded-full ${c.bg} transition ${
                          studentColor === c.id ? 'ring-4 ring-slate-900/30 scale-110' : 'opacity-80 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow"
              >
                加入課堂大廳
              </button>
            </div>
          </form>
        )}

        {/* ==================== 學生端：階段 B 等待大廳（可即時換頭像） ==================== */}
        {role === 'student' && studentJoined && (!roomState || roomState.phase === 'lobby') && (
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5 text-center">
            {studentError ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-sm">
                  {studentError}
                </div>
                <button
                  onClick={() => disconnectStudent(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm"
                >
                  返回重新輸入房間號碼
                </button>
              </div>
            ) : !studentConfirmed ? (
              <div className="py-8 space-y-3">
                <div className="w-12 h-12 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin mx-auto" />
                <div className="font-extrabold text-lg text-slate-800">正在連線加入課堂大廳…</div>
                <div className="text-xs text-slate-500">房間號碼：{studentPin}</div>
                <button
                  onClick={() => disconnectStudent(false)}
                  className="mt-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold"
                >
                  取消返回
                </button>
              </div>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  已成功加入課堂大廳！目前大廳人數：{roomState?.players?.length ?? 1} / {CLASS_SIZE} 人
                </div>

                <div className="flex flex-col items-center gap-2 py-2">
                  <AvatarBadge avatar={studentAvatar} color={studentColor} size="xl" />
                  <div className="text-xl font-black text-slate-900">
                    {studentNo} 號 {studentName}
                  </div>
                  <div className="text-sm font-bold text-indigo-600 animate-pulse">
                    等待老師在大螢幕按下「開始測驗」…
                  </div>
                </div>

                {/* 大廳等待時仍可即時更換頭像與底色 */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">等候時可隨時更換頭像（老師大螢幕會即時同步）</span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextA = AVATARS[Math.floor(Math.random() * AVATARS.length)];
                        const nextC = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)].id;
                        handleStudentProfileChange(nextA, nextC);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      隨機更換
                    </button>
                  </div>

                  <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                    {AVATARS.map(av => (
                      <button
                        type="button"
                        key={av}
                        onClick={() => handleStudentProfileChange(av, studentColor)}
                        className={`h-10 rounded-xl text-xl flex items-center justify-center transition ${
                          studentAvatar === av
                            ? 'bg-indigo-600 ring-2 ring-indigo-300 scale-105'
                            : 'bg-white border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {AVATAR_COLORS.map(c => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => handleStudentProfileChange(studentAvatar, c.id)}
                        title={c.label}
                        className={`w-8 h-8 rounded-full ${c.bg} transition ${
                          studentColor === c.id ? 'ring-4 ring-slate-900/30 scale-110' : 'opacity-80 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => disconnectStudent(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" /> 離開房間
                </button>
              </>
            )}
          </div>
        )}

        {/* ==================== 學生端：階段 C 同步作答 ==================== */}
        {role === 'student' && studentJoined && roomState?.phase === 'question' && studentCurrentQ && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-sm border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
                {studentCurrentQ.sectionLabel || studentCurrentQ.unit} · 第 {roomState.qIndex + 1} / {roomState.questionIds.length} 題
              </span>
              {roomState.timeLimitSec > 0 && (
                <span className={`px-3 py-1 rounded-full ${
                  studentTimeLeft <= 5 ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-sky-100 text-sky-700'
                }`}>
                  剩餘 {studentTimeLeft} 秒
                </span>
              )}
              <span className="text-amber-600">目前總分：{studentMe?.score ?? 0} 分</span>
            </div>

            {roomState.timeLimitSec > 0 && (
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-200"
                  style={{ width: `${Math.min(100, Math.round((studentTimeLeft / roomState.timeLimitSec) * 100))}%` }}
                />
              </div>
            )}

            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-relaxed">
              {studentCurrentQ.prompt}
            </h2>

            {studentCurrentQ.image && (
              <QuestionImage
                src={studentCurrentQ.image}
                caption={studentCurrentQ.imageCaption}
                onZoom={setZoomedImage}
              />
            )}

            {studentCurrentQ.type === 'chart' && studentCurrentQ.data && (
              <PrecipitationChart data={studentCurrentQ.data} />
            )}

            {studentPickedOpt !== null || roomState.answeredIds?.includes(studentId) ? (
              <div className="py-10 px-6 rounded-2xl bg-indigo-50 border border-indigo-200 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-indigo-600 mx-auto" />
                <div className="text-lg font-extrabold text-indigo-900">已送出答案！</div>
                <div className="text-sm text-indigo-700">請看老師大螢幕，等待其他同學作答與公佈結果…</div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {studentCurrentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleStudentSubmitAnswer(idx)}
                    className={`p-5 rounded-2xl font-bold text-left text-base sm:text-lg text-white transition shadow-sm flex items-center gap-3 active:scale-[0.98] ${OPTION_STYLES[idx % 4].bg}`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                      {OPTION_STYLES[idx % 4].shape}
                    </span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== 學生端：公佈本題結果 ==================== */}
        {role === 'student' && studentJoined && roomState?.phase === 'reveal' && studentCurrentQ && (
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5 text-center">
            {studentMe?.lastCorrect === true ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <div className="text-2xl font-black text-emerald-900">答對了！+{studentMe.lastEarned} 分</div>
                {studentMe.streak >= 2 && (
                  <div className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
                    🔥 連勝 {studentMe.streak} 題！
                  </div>
                )}
              </div>
            ) : studentMe?.lastCorrect === false ? (
              <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                <XCircle className="w-14 h-14 text-rose-600 mx-auto" />
                <div className="text-2xl font-black text-rose-900">答錯了，再接再厲！</div>
                <div className="text-sm font-bold text-rose-800">
                  正確答案：{studentCurrentQ.options[studentCurrentQ.answer]}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <Clock className="w-14 h-14 text-amber-600 mx-auto" />
                <div className="text-2xl font-black text-amber-900">時間到，本題未作答</div>
                <div className="text-sm font-bold text-amber-800">
                  正確答案：{studentCurrentQ.options[studentCurrentQ.answer]}
                </div>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-sm text-slate-700">
              <span className="font-bold text-slate-900">解析：</span>{studentCurrentQ.explain}
            </div>

            <div className="flex items-center justify-around bg-indigo-50 rounded-2xl p-4">
              <div>
                <div className="text-xs text-indigo-700 font-bold">目前總分</div>
                <div className="text-2xl font-black text-indigo-900">{studentMe?.score ?? 0}</div>
              </div>
              <div>
                <div className="text-xs text-indigo-700 font-bold">目前名次</div>
                <div className="text-2xl font-black text-indigo-900">
                  {studentRank > 0 ? `第 ${studentRank} 名` : '-'}
                </div>
              </div>
            </div>

            <div className="text-sm font-bold text-slate-500 animate-pulse">
              等待老師進入下一題…
            </div>
          </div>
        )}

        {/* ==================== 學生端：排行榜等待 ==================== */}
        {role === 'student' && studentJoined && roomState?.phase === 'leaderboard' && (
          <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
            <div className="flex justify-center">
              <AvatarBadge avatar={studentAvatar} color={studentColor} size="xl" />
            </div>
            <div className="text-xl font-extrabold text-slate-900">{studentNo} 號 {studentName}</div>
            <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-1">
              <div className="text-xs font-bold text-indigo-600">目前班級排名</div>
              <div className="text-4xl font-black text-indigo-900">
                第 {studentRank > 0 ? studentRank : '-'} 名
                <span className="text-base font-bold text-indigo-600 ml-1">/ 共 {roomState.players.length} 人</span>
              </div>
              <div className="text-lg font-bold text-indigo-700 pt-1">累積積分：{studentMe?.score ?? 0} 分</div>
            </div>
            <div className="text-sm font-bold text-slate-500 animate-pulse">準備迎接下一題…</div>
          </div>
        )}

        {/* ==================== 學生端：最終結算 ==================== */}
        {role === 'student' && studentJoined && roomState?.phase === 'finished' && (
          <div className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
            <div className="text-5xl">
              {studentRank === 1 ? '🥇' : studentRank === 2 ? '🥈' : studentRank === 3 ? '🥉' : '🎉'}
            </div>
            <h2 className="text-3xl font-black text-slate-900">測驗完成！</h2>
            <div className="flex items-center justify-center gap-2">
              <AvatarBadge avatar={studentAvatar} color={studentColor} size="md" />
              <span className="font-extrabold text-slate-800 text-lg">{studentNo} 號 {studentName}</span>
            </div>
            <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-1">
              <div className="text-sm font-bold text-indigo-700">
                最終名次：第 {studentRank > 0 ? studentRank : '-'} 名（共 {roomState.players.length} 人）
              </div>
              <div className="text-4xl font-black text-indigo-900">{studentMe?.score ?? 0} 分</div>
              <div className="text-xs text-slate-600 pt-1">
                答對 {studentMe?.correctCount ?? 0} / {roomState.questionIds.length} 題
              </div>
            </div>
            <p className="text-sm text-slate-600">表現很棒！可看老師大螢幕的榮譽頒獎台，或等待老師開啟下一局。</p>
            <button
              onClick={() => disconnectStudent(false)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
            >
              返回登入頁
            </button>
          </div>
        )}

        {/* ==================== 單機溫習模式 ==================== */}
        {role === 'review' && !reviewFinished && reviewQuestion && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
                {reviewQuestion.sectionLabel || reviewQuestion.unit}
              </span>
              <span>第 {reviewQIndex + 1} / {reviewQuestions.length} 題</span>
              <span className="text-amber-600">得分：{reviewScore}</span>
            </div>

            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-relaxed">
              {reviewQuestion.prompt}
            </h2>

            {reviewQuestion.image && (
              <QuestionImage
                src={reviewQuestion.image}
                caption={reviewQuestion.imageCaption}
                onZoom={setZoomedImage}
              />
            )}

            {reviewQuestion.type === 'chart' && reviewQuestion.data && (
              <PrecipitationChart data={reviewQuestion.data} />
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              {reviewQuestion.options.map((opt, idx) => {
                let stateClass = OPTION_STYLES[idx % 4].bg + ' text-white';
                if (reviewSelectedOpt !== null) {
                  if (idx === reviewQuestion.answer) {
                    stateClass = 'bg-emerald-600 text-white ring-4 ring-emerald-200';
                  } else if (idx === reviewSelectedOpt) {
                    stateClass = 'bg-rose-600 text-white opacity-90';
                  } else {
                    stateClass = 'bg-slate-100 text-slate-400';
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleReviewSelect(idx)}
                    disabled={reviewSelectedOpt !== null}
                    className={`p-4 sm:p-5 rounded-2xl font-bold text-left text-base sm:text-lg transition shadow-sm flex items-center justify-between ${stateClass}`}
                  >
                    <span>{opt}</span>
                    {reviewSelectedOpt !== null && idx === reviewQuestion.answer && <CheckCircle2 className="w-6 h-6 shrink-0" />}
                    {reviewSelectedOpt === idx && idx !== reviewQuestion.answer && <XCircle className="w-6 h-6 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {reviewSelectedOpt !== null && (
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-sm text-indigo-900">
                  <span className="font-bold">解析：</span>{reviewQuestion.explain}
                </div>
                <button
                  onClick={handleReviewNext}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-1.5 shrink-0"
                >
                  {reviewQIndex + 1 < reviewQuestions.length ? '下一題' : '查看成績'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {role === 'review' && reviewFinished && (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
            <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
            <h2 className="text-3xl font-extrabold text-slate-900">單機溫習完成！</h2>
            <div className="text-5xl font-black text-indigo-600">{reviewScore} 分</div>
            <div className="text-sm text-slate-500">
              滿分 {reviewQuestions.length * 100} 分（答對 {reviewScore / 100} / {reviewQuestions.length} 題）
            </div>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={resetReview}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> 再練一次
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ==================== 圖片放大檢視視窗 ==================== */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full p-4 sm:p-6 relative space-y-3 shadow-2xl"
          >
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
              title="關閉放大檢視"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomedImage.src}
              alt={zoomedImage.caption || '放大圖片'}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-white"
            />
            {zoomedImage.caption && (
              <div className="text-center text-sm font-bold text-slate-700">{zoomedImage.caption}</div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 二維碼投影視窗 ==================== */}
      {showQR && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 relative space-y-4 shadow-2xl">
            <button onClick={() => setShowQR(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-slate-900">學生版平板掃碼登入</h3>
            <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-200">
              <img src={qrImgUrl} alt="學生版二維碼" className="w-60 h-60 mx-auto rounded-xl bg-white p-2 shadow" />
              <div className="text-xs font-bold text-indigo-600 mt-2">房間號碼：{activePin}</div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">網站公開網址：</label>
              <input
                value={customUrl}
                onChange={e => setCustomUrl(e.target.value)}
                placeholder="https://你的帳號.github.io/geo-quiz-antigravity/"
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

      {/* ==================== 讀圖秘訣視窗 ==================== */}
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

      {/* ==================== 抽籤視窗 ==================== */}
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

      {/* ==================== 計算機視窗 ==================== */}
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
              {['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '*', '0', 'C', '=', '/'].map(k => (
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
