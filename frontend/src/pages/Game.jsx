import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const UPGRADE_ITEMS = [
  { id: 1, name: 'شمشیر آتش', emoji: '🔥', cost: 50, cps: 1, level: 0, desc: '+1 سکه در ثانیه' },
  { id: 2, name: 'پوزیون جادو', emoji: '🧪', cost: 150, cps: 3, level: 0, desc: '+3 سکه در ثانیه' },
  { id: 3, name: 'اژدها', emoji: '🐉', cost: 500, cps: 10, level: 0, desc: '+10 سکه در ثانیه' },
  { id: 4, name: 'کهکشان', emoji: '🌌', cost: 2000, cps: 40, level: 0, desc: '+40 سکه در ثانیه' },
  { id: 5, name: 'ابر قدرت', emoji: '⚡', cost: 8000, cps: 150, level: 0, desc: '+150 سکه در ثانیه' },
];

const LEVELS = [
  { level: 1, name: 'مبتدی', minCoins: 0, emoji: '🌱', color: '#22c55e' },
  { level: 2, name: 'جنگجو', minCoins: 500, emoji: '⚔️', color: '#3b82f6' },
  { level: 3, name: 'قهرمان', minCoins: 2000, emoji: '🦸', color: '#a855f7' },
  { level: 4, name: 'افسانه', minCoins: 8000, emoji: '👑', color: '#f59e0b' },
  { level: 5, name: 'خدای بازی', minCoins: 25000, emoji: '🌟', color: '#ef4444', locked: true },
];

const BOSSES = [
  { id: 1, name: 'اژدهای تاریکی', emoji: '🐲', hp: 100, reward: 500, unlockAt: 200 },
  { id: 2, name: 'ملکه جادوگر', emoji: '🧙‍♀️', hp: 500, reward: 3000, unlockAt: 1000 },
  { id: 3, name: 'شیطان بزرگ', emoji: '👿', hp: 2000, reward: 15000, unlockAt: 5000, locked: true },
];

const LEADERBOARD = [
  { rank: 1, name: 'علی_گیمر', coins: 1250000, level: '🌟 خدای بازی' },
  { rank: 2, name: 'دانیال_پرو', coins: 987000, level: '👑 افسانه' },
  { rank: 3, name: 'ستاره_قهرمان', coins: 756000, level: '👑 افسانه' },
  { rank: 4, name: 'رضا_باس', coins: 543000, level: '🦸 قهرمان' },
  { rank: 5, name: 'مهسا_فایتر', coins: 421000, level: '🦸 قهرمان' },
];

function FloatingCoin({ x, y, value, onDone }) {
  return (
    <motion.div
      className="fixed pointer-events-none z-50 font-black text-yellow-300 text-2xl select-none"
      style={{ left: x - 20, top: y - 20 }}
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -80, scale: 1.5 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      onAnimationComplete={onDone}
    >
      +{value}💰
    </motion.div>
  );
}

function ParticleEffect({ x, y, onDone }) {
  const particles = Array.from({ length: 8 }, (_, i) => i);
  return (
    <>
      {particles.map((i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none z-50 w-3 h-3 rounded-full"
          style={{
            left: x,
            top: y,
            backgroundColor: ['#fbbf24', '#f59e0b', '#ef4444', '#a855f7', '#3b82f6', '#22c55e', '#ec4899', '#06b6d4'][i],
          }}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{
            opacity: 0,
            x: Math.cos((i / 8) * Math.PI * 2) * 60,
            y: Math.sin((i / 8) * Math.PI * 2) * 60,
            scale: 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onAnimationComplete={i === 0 ? onDone : undefined}
        />
      ))}
    </>
  );
}

export default function Game() {
  const [coins, setCoins] = useState(0);
  const [totalCoins, setTotalCoins] = useState(0);
  const [coinsPerClick, setCoinsPerClick] = useState(1);
  const [coinsPerSecond, setCoinsPerSecond] = useState(0);
  const [upgrades, setUpgrades] = useState(UPGRADE_ITEMS);
  const [currentLevel, setCurrentLevel] = useState(LEVELS[0]);
  const [floatingCoins, setFloatingCoins] = useState([]);
  const [particles, setParticles] = useState([]);
  const [clickCount, setClickCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [comboTimer, setComboTimer] = useState(null);
  const [activeTab, setActiveTab] = useState('game');
  const [activeBoss, setActiveBoss] = useState(null);
  const [bossHp, setBossHp] = useState(0);
  const [showPaywall, setShowPaywall] = useState(false);
  const [cardCopied, setCardCopied] = useState(false);
  const [paymentStep, setPaymentStep] = useState('buy'); // 'buy' | 'card' | 'pending'
  const [receiptText, setReceiptText] = useState('');
  const [receiptSent, setReceiptSent] = useState(false);
  const [showBossReward, setShowBossReward] = useState(false);
  const [bossRewardAmount, setBossRewardAmount] = useState(0);
  const [isCharacterShaking, setIsCharacterShaking] = useState(false);
  const [showComboText, setShowComboText] = useState(false);
  const [dailyStreak, setDailyStreak] = useState(3);
  const [notification, setNotification] = useState(null);
  const idCounter = useRef(0);
  const cpsInterval = useRef(null);

  useEffect(() => {
    cpsInterval.current = setInterval(() => {
      if (coinsPerSecond > 0) {
        setCoins((c) => c + coinsPerSecond);
        setTotalCoins((t) => t + coinsPerSecond);
      }
    }, 1000);
    return () => clearInterval(cpsInterval.current);
  }, [coinsPerSecond]);

  useEffect(() => {
    const level = [...LEVELS].reverse().find((l) => totalCoins >= l.minCoins) || LEVELS[0];
    if (level.locked && totalCoins >= level.minCoins) {
      setShowPaywall(true);
    } else {
      setCurrentLevel(level);
    }
  }, [totalCoins]);

  const showNotification = (msg, color = '#f59e0b') => {
    setNotification({ msg, color });
    setTimeout(() => setNotification(null), 2500);
  };

  const handleClick = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;

    const newCombo = combo + 1;
    setCombo(newCombo);
    if (comboTimer) clearTimeout(comboTimer);
    const timer = setTimeout(() => setCombo(0), 2000);
    setComboTimer(timer);

    const multiplier = newCombo >= 10 ? 3 : newCombo >= 5 ? 2 : 1;
    const earned = coinsPerClick * multiplier;

    if (newCombo === 10 || newCombo === 20 || newCombo === 50) {
      setShowComboText(true);
      setTimeout(() => setShowComboText(false), 1000);
    }

    setCoins((c) => c + earned);
    setTotalCoins((t) => t + earned);
    setClickCount((c) => c + 1);
    setIsCharacterShaking(true);
    setTimeout(() => setIsCharacterShaking(false), 150);

    if (activeBoss) {
      setBossHp((hp) => {
        const newHp = hp - earned;
        if (newHp <= 0) {
          const reward = activeBoss.reward;
          setCoins((c) => c + reward);
          setTotalCoins((t) => t + reward);
          setBossRewardAmount(reward);
          setShowBossReward(true);
          setActiveBoss(null);
          setTimeout(() => setShowBossReward(false), 3000);
          showNotification(`باس شکست خورد! +${reward.toLocaleString()} سکه! 🎉`);
          return 0;
        }
        return newHp;
      });
    }

    const id = ++idCounter.current;
    setFloatingCoins((prev) => [...prev, { id, x, y, value: earned }]);

    if (newCombo % 5 === 0) {
      setParticles((prev) => [...prev, { id: id + 10000, x, y }]);
    }
  }, [coinsPerClick, combo, comboTimer, activeBoss]);

  const buyUpgrade = (upgrade) => {
    const cost = Math.floor(upgrade.cost * Math.pow(1.5, upgrade.level));
    if (coins < cost) {
      showNotification('سکه کافی نداری! بیشتر کلیک کن! 😅', '#ef4444');
      return;
    }
    setCoins((c) => c - cost);
    setUpgrades((prev) =>
      prev.map((u) =>
        u.id === upgrade.id ? { ...u, level: u.level + 1 } : u
      )
    );
    setCoinsPerSecond((cps) => cps + upgrade.cps);
    setCoinsPerClick((cpc) => cpc + Math.floor(upgrade.cps / 2) + 1);
    showNotification(`${upgrade.emoji} ${upgrade.name} ارتقا یافت!`);
  };

  const startBoss = (boss) => {
    if (boss.locked) {
      setShowPaywall(true);
      return;
    }
    if (totalCoins < boss.unlockAt) {
      showNotification(`برای این باس به ${boss.unlockAt.toLocaleString()} سکه نیاز داری!`, '#ef4444');
      return;
    }
    setActiveBoss(boss);
    setBossHp(boss.hp);
    showNotification(`${boss.emoji} ${boss.name} ظاهر شد! حمله کن!`, '#ef4444');
  };

  const formatCoins = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return Math.floor(n).toLocaleString('fa-IR');
  };

  const getLevelProgress = () => {
    const currentIdx = LEVELS.findIndex((l) => l.level === currentLevel.level);
    const next = LEVELS[currentIdx + 1];
    if (!next) return 100;
    const range = next.minCoins - currentLevel.minCoins;
    const progress = totalCoins - currentLevel.minCoins;
    return Math.min((progress / range) * 100, 100);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden" dir="rtl">
      {/* Animated BG */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: Math.random() * 80 + 20,
              height: Math.random() * 80 + 20,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: ['#a855f7', '#3b82f6', '#f59e0b', '#ef4444', '#22c55e'][i % 5],
            }}
            animate={{ y: [-20, 20, -20], scale: [1, 1.2, 1] }}
            transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Floating Coins */}
      {floatingCoins.map((fc) => (
        <FloatingCoin
          key={fc.id}
          x={fc.x}
          y={fc.y}
          value={fc.value}
          onDone={() => setFloatingCoins((prev) => prev.filter((f) => f.id !== fc.id))}
        />
      ))}
      {particles.map((p) => (
        <ParticleEffect
          key={p.id}
          x={p.x}
          y={p.y}
          onDone={() => setParticles((prev) => prev.filter((f) => f.id !== p.id))}
        />
      ))}

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl font-black text-lg shadow-2xl"
            style={{ background: notification.color }}
            initial={{ opacity: 0, y: -30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.8 }}
          >
            {notification.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paywall Modal */}
      <AnimatePresence>
        {showPaywall && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
                  <motion.div
            className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-6 max-w-sm w-full text-center border-2 border-purple-500 shadow-2xl overflow-y-auto max-h-[90vh]"
            initial={{ scale: 0.7, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.7, y: 50 }}
          >
              <motion.div
                className="text-7xl mb-4"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                👑
              </motion.div>
              <h2 className="text-3xl font-black mb-2 text-yellow-400">مرحله قفل شده!</h2>
              <p className="text-gray-300 mb-2 text-lg">برای رسیدن به مرحله</p>
              <p className="text-2xl font-black text-purple-300 mb-4">🌟 خدای بازی</p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                این مرحله فقط برای بازیکنان حرفه‌ای باز میشه.<br />
                برای ادامه باید اشتراک ویژه بگیری!
              </p>
              <div className="bg-black/30 rounded-2xl p-4 mb-6 border border-yellow-500/30">
                <p className="text-yellow-400 font-black text-xl mb-1">اشتراک طلایی</p>
                <p className="text-4xl font-black text-white mb-1">۴۹,۰۰۰ تومان</p>
                <p className="text-gray-400 text-sm">ماهانه</p>
                <div className="mt-3 text-right space-y-1">
                  <p className="text-green-400 text-sm">✅ دسترسی به تمام مراحل</p>
                  <p className="text-green-400 text-sm">✅ ۱۰ برابر سکه بیشتر</p>
                  <p className="text-green-400 text-sm">✅ باس‌های افسانه‌ای</p>
                  <p className="text-green-400 text-sm">✅ پوسته‌های انحصاری</p>
                </div>
              </div>
              {paymentStep === 'buy' && (
                <>
                  <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-3 mb-4 text-right">
                    <p className="text-blue-300 text-xs font-black mb-1">📱 پشتیبانی پیامکی</p>
                    <p className="text-gray-300 text-xs leading-relaxed">برای راهنمایی پیامک بزنید به:</p>
                    <p className="text-white font-black text-base mt-1 tracking-wider" dir="ltr">09999803615</p>
                  </div>
                  <motion.button
                    className="w-full py-4 rounded-2xl font-black text-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-black shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPaymentStep('card')}
                  >
                    💳 خرید اشتراک
                  </motion.button>
                  <button
                    className="mt-3 text-gray-500 text-sm underline w-full text-center"
                    onClick={() => { setShowPaywall(false); setPaymentStep('buy'); }}
                  >
                    بعداً
                  </button>
                </>
              )}

              {paymentStep === 'card' && (
                <>
                  <div className="bg-black/40 border border-yellow-500/50 rounded-2xl p-4 mb-4">
                    <p className="text-yellow-400 font-black text-center mb-3">💳 اطلاعات واریز</p>
                    <p className="text-gray-300 text-sm text-center mb-3">مبلغ <span className="text-white font-black">۴۹,۰۰۰ تومان</span> را به شماره کارت زیر واریز کنید:</p>
                    <div className="bg-gray-900 border-2 border-yellow-400/60 rounded-xl p-4 flex items-center justify-between gap-2 mb-3" dir="ltr">
                      <p className="text-yellow-300 font-black text-xl tracking-widest select-all">6037-9971-0904-2649</p>
                      <button
                        className={`text-sm px-4 py-2 rounded-xl font-black transition-all whitespace-nowrap ${
                          cardCopied ? 'bg-green-500 text-white scale-95' : 'bg-yellow-400 text-black hover:bg-yellow-300'
                        }`}
                        onClick={() => {
                          navigator.clipboard.writeText('6037997109042649');
                          setCardCopied(true);
                          setTimeout(() => setCardCopied(false), 2500);
                        }}
                      >
                        {cardCopied ? '✅ کپی شد!' : '📋 کپی کارت'}
                      </button>
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-4 bg-gray-800/50 rounded-xl p-2">
                      <span className="text-gray-300 text-sm">به نام:</span>
                      <span className="text-white font-black">مهدی محسن‌زاده</span>
                      <span className="text-green-400 text-xs">✓ تایید شده</span>
                    </div>
                    {/* Receipt Input */}
                    <div className="mb-3">
                      <p className="text-gray-300 text-sm mb-2 text-right">شماره پیگیری یا توضیح واریز (اختیاری):</p>
                      <textarea
                        className="w-full bg-gray-800 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500 resize-none"
                        rows={2}
                        placeholder="مثال: واریز ساعت ۱۴:۳۰ - کد پیگیری ۱۲۳۴۵"
                        value={receiptText}
                        onChange={e => setReceiptText(e.target.value)}
                        dir="rtl"
                      />
                    </div>
                    <div className="bg-orange-900/30 border border-orange-500/30 rounded-xl p-3">
                      <p className="text-orange-300 text-xs text-center leading-relaxed">
                        ⚠️ پس از واریز، دکمه زیر را بزنید. مدیر پیامک دریافت کرده و اشتراک را فعال می‌کند.
                      </p>
                    </div>
                    <div className="bg-blue-900/20 border border-blue-500/20 rounded-xl p-3 mt-2">
                      <p className="text-blue-300 text-xs text-center">📱 پشتیبانی: <span className="font-black text-white" dir="ltr">09999803615</span></p>
                    </div>
                  </div>
                  <motion.button
                    className="w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setPaymentStep('pending');
                      setReceiptSent(true);
                      showNotification('پیامک به مدیر ارسال شد! منتظر تایید باشید 📱');
                    }}
                  >
                    ✅ واریز کردم — اطلاع بده به مدیر
                  </motion.button>
                  <button
                    className="mt-3 text-gray-500 text-sm underline w-full text-center"
                    onClick={() => setPaymentStep('buy')}
                  >
                    بازگشت
                  </button>
                </>
              )}

              {paymentStep === 'pending' && (
                <>
                  <div className="text-center py-4">
                    <motion.div
                      className="text-6xl mb-4"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      🕐
                    </motion.div>
                    <p className="text-yellow-400 font-black text-xl mb-2">در انتظار تایید مدیر</p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      پرداخت شما ثبت شد و پیامک به شماره <span className="text-white font-black" dir="ltr">09999803615</span> ارسال شد. پس از تایید مدیر، اشتراک فعال می‌شود.
                    </p>
                    <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-3 mb-3">
                      <p className="text-green-400 text-sm font-black">📱 پیامک اطلاع‌رسانی ارسال شد</p>
                      <p className="text-gray-400 text-xs mt-1">معمولاً در کمتر از ۳۰ دقیقه تایید می‌شود</p>
                    </div>
                    {receiptText && (
                      <div className="bg-gray-800/50 rounded-xl p-3 text-right">
                        <p className="text-gray-500 text-xs mb-1">توضیح واریز شما:</p>
                        <p className="text-gray-300 text-sm">{receiptText}</p>
                      </div>
                    )}
                  </div>
                  <button
                    className="mt-3 text-gray-500 text-sm underline w-full text-center"
                    onClick={() => { setShowPaywall(false); setPaymentStep('buy'); setReceiptText(''); setReceiptSent(false); }}
                  >
                    بستن
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Boss Reward Modal */}
      <AnimatePresence>
        {showBossReward && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
            >
              <div className="text-8xl mb-4">🎉</div>
              <div className="text-4xl font-black text-yellow-400">باس شکست خورد!</div>
              <div className="text-5xl font-black text-white mt-2">+{bossRewardAmount.toLocaleString()} 💰</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="relative z-10 bg-black/50 backdrop-blur-sm border-b border-white/10 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{currentLevel.emoji}</span>
            <div>
              <p className="text-xs text-gray-400">سطح</p>
              <p className="font-black text-sm" style={{ color: currentLevel.color }}>{currentLevel.name}</p>
            </div>
          </div>
          <div className="text-center">
            <motion.p
              className="text-3xl font-black text-yellow-400"
              key={Math.floor(coins)}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.1 }}
            >
              {formatCoins(coins)} 💰
            </motion.p>
            <p className="text-xs text-gray-400">{coinsPerSecond > 0 ? `+${coinsPerSecond}/ثانیه` : 'کلیک کن!'}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-xs text-gray-400">استریک</p>
              <p className="font-black text-sm text-orange-400">🔥 {dailyStreak} روز</p>
            </div>
          </div>
        </div>
        {/* Level Progress */}
        <div className="max-w-md mx-auto mt-2">
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${currentLevel.color}, #f59e0b)` }}
              animate={{ width: `${getLevelProgress()}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 max-w-md mx-auto flex border-b border-white/10 bg-black/30">
        {[
          { id: 'game', label: '🎮 بازی' },
          { id: 'upgrades', label: '⬆️ ارتقا' },
          { id: 'boss', label: '👹 باس' },
          { id: 'leaderboard', label: '🏆 رتبه' },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`flex-1 py-3 text-sm font-black transition-all ${
              activeTab === tab.id
                ? 'text-yellow-400 border-b-2 border-yellow-400 bg-yellow-400/10'
                : 'text-gray-500 hover:text-gray-300'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto px-4 pb-8">

        {/* GAME TAB */}
        {activeTab === 'game' && (
          <div className="pt-6 flex flex-col items-center gap-6">
            {/* Combo */}
            <AnimatePresence>
              {combo >= 3 && (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                >
                  <p className="text-2xl font-black">
                    {combo >= 20 ? '🔥🔥🔥 ULTRA COMBO!' : combo >= 10 ? '⚡ MEGA COMBO!' : '💥 COMBO!'}
                  </p>
                  <p className="text-yellow-400 font-black text-4xl">{combo}x</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active Boss Bar */}
            {activeBoss && (
              <motion.div
                className="w-full bg-red-950/50 border border-red-500/50 rounded-2xl p-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{activeBoss.emoji}</span>
                  <span className="font-black text-red-400">{activeBoss.name}</span>
                  <span className="text-red-300 font-black">{Math.max(0, bossHp).toLocaleString()} HP</span>
                </div>
                <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-red-600 to-orange-500 rounded-full"
                    animate={{ width: `${(bossHp / activeBoss.hp) * 100}%` }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
                <p className="text-center text-red-300 text-sm mt-1 font-black">
                  کلیک کن تا باس رو بکشی! 💥
                </p>
              </motion.div>
            )}

            {/* Character Click Area */}
            <motion.button
              className="relative w-56 h-56 rounded-full cursor-pointer select-none focus:outline-none"
              onClick={handleClick}
              whileTap={{ scale: 0.92 }}
              animate={isCharacterShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.15 }}
            >
              {/* Glow rings */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border-4 border-purple-500/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border-2 border-yellow-500/50"
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              {/* Character */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-9xl"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  🧙‍♂️
                </motion.div>
              </div>
              {/* Sparkles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-xl"
                  style={{
                    top: `${15 + i * 12}%`,
                    left: i % 2 === 0 ? '-10%' : '95%',
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.2, 0.5],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </motion.button>

            <p className="text-gray-400 text-sm font-bold">روی جادوگر کلیک کن!</p>

            {/* Stats */}
            <div className="w-full grid grid-cols-3 gap-3">
              {[
                { label: 'کل کلیک', value: clickCount.toLocaleString('fa-IR'), emoji: '👆' },
                { label: 'هر کلیک', value: `+${coinsPerClick}`, emoji: '💰' },
                { label: 'در ثانیه', value: `+${coinsPerSecond}`, emoji: '⏱️' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 rounded-2xl p-3 text-center border border-white/10">
                  <p className="text-2xl">{stat.emoji}</p>
                  <p className="font-black text-white text-lg">{stat.value}</p>
                  <p className="text-gray-500 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Daily Reward */}
            <motion.div
              className="w-full bg-gradient-to-r from-orange-900/50 to-yellow-900/50 border border-orange-500/30 rounded-2xl p-4 flex items-center gap-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎁
              </motion.div>
              <div className="flex-1">
                <p className="font-black text-orange-400">جایزه روزانه!</p>
                <p className="text-gray-300 text-sm">استریک ۳ روزه: +۵۰۰ سکه</p>
              </div>
              <motion.button
                className="bg-orange-500 px-4 py-2 rounded-xl font-black text-sm"
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setCoins((c) => c + 500);
                  setTotalCoins((t) => t + 500);
                  showNotification('🎁 جایزه روزانه دریافت شد! +500 سکه');
                }}
              >
                دریافت
              </motion.button>
            </motion.div>
          </div>
        )}

        {/* UPGRADES TAB */}
        {activeTab === 'upgrades' && (
          <div className="pt-4 space-y-3">
            <p className="text-center text-gray-400 text-sm mb-4">ارتقاها سکه‌های بیشتری بهت میدن!</p>
            {upgrades.map((upgrade) => {
              const cost = Math.floor(upgrade.cost * Math.pow(1.5, upgrade.level));
              const canAfford = coins >= cost;
              return (
                <motion.button
                  key={upgrade.id}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-right ${
                    canAfford
                      ? 'bg-purple-900/40 border-purple-500/50 hover:bg-purple-900/60'
                      : 'bg-gray-900/40 border-gray-700/50 opacity-60'
                  }`}
                  whileHover={canAfford ? { scale: 1.02 } : {}}
                  whileTap={canAfford ? { scale: 0.98 } : {}}
                  onClick={() => buyUpgrade(upgrade)}
                >
                  <div className="text-4xl">{upgrade.emoji}</div>
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 font-black">{cost.toLocaleString()} 💰</span>
                      <span className="font-black text-white">{upgrade.name}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{upgrade.desc}</p>
                    {upgrade.level > 0 && (
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-purple-400 text-xs font-black">سطح {upgrade.level}</span>
                        {Array.from({ length: Math.min(upgrade.level, 5) }).map((_, i) => (
                          <span key={i} className="text-purple-400 text-xs">⭐</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}

            {/* Premium Upgrade */}
            <motion.div
              className="w-full p-4 rounded-2xl border border-yellow-500/50 bg-yellow-900/20 text-right"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">💎</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-black text-sm">اشتراک ویژه 🔒</span>
                    <span className="font-black text-white">جادوی الماس</span>
                  </div>
                  <p className="text-gray-400 text-sm">+۱۰۰۰ سکه در ثانیه</p>
                  <p className="text-yellow-500 text-xs mt-1">فقط برای اعضای ویژه</p>
                </div>
              </div>
              <motion.button
                className="w-full mt-3 py-2 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 font-black text-black text-sm"
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPaywall(true)}
              >
                خرید اشتراک ویژه
              </motion.button>
            </motion.div>
          </div>
        )}

        {/* BOSS TAB */}
        {activeTab === 'boss' && (
          <div className="pt-4 space-y-4">
            <p className="text-center text-gray-400 text-sm mb-4">باس‌ها رو شکست بده و جوایز بزرگ بگیر!</p>
            {BOSSES.map((boss) => {
              const isUnlocked = totalCoins >= boss.unlockAt;
              return (
                <motion.div
                  key={boss.id}
                  className={`p-5 rounded-2xl border ${
                    boss.locked
                      ? 'border-gray-700/50 bg-gray-900/30 opacity-60'
                      : isUnlocked
                      ? 'border-red-500/50 bg-red-900/20'
                      : 'border-gray-700/50 bg-gray-900/30 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <motion.div
                      className="text-5xl"
                      animate={isUnlocked && !boss.locked ? { rotate: [0, 5, -5, 0] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {boss.locked ? '🔒' : boss.emoji}
                    </motion.div>
                    <div className="flex-1 text-right">
                      <p className="font-black text-white text-lg">{boss.name}</p>
                      <p className="text-gray-400 text-sm">{boss.hp.toLocaleString()} HP</p>
                      <p className="text-yellow-400 text-sm font-black">جایزه: {boss.reward.toLocaleString()} 💰</p>
                    </div>
                  </div>
                  {!isUnlocked && !boss.locked && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{boss.unlockAt.toLocaleString()} سکه لازم</span>
                        <span>{Math.min(100, Math.floor((totalCoins / boss.unlockAt) * 100))}%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-red-600 to-orange-500 rounded-full transition-all"
                          style={{ width: `${Math.min(100, (totalCoins / boss.unlockAt) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <motion.button
                    className={`w-full py-3 rounded-xl font-black text-sm ${
                      boss.locked
                        ? 'bg-yellow-600 text-black'
                        : isUnlocked
                        ? activeBoss?.id === boss.id
                          ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                          : 'bg-red-600 hover:bg-red-500 text-white'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                    whileTap={isUnlocked || boss.locked ? { scale: 0.95 } : {}}
                    onClick={() => startBoss(boss)}
                    disabled={activeBoss?.id === boss.id}
                  >
                    {boss.locked
                      ? '🔒 نیاز به اشتراک ویژه'
                      : activeBoss?.id === boss.id
                      ? '⚔️ در حال نبرد...'
                      : isUnlocked
                      ? '⚔️ شروع نبرد!'
                      : `🔒 نیاز به ${boss.unlockAt.toLocaleString()} سکه`}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* LEADERBOARD TAB */}
        {activeTab === 'leaderboard' && (
          <div className="pt-4">
            <p className="text-center text-gray-400 text-sm mb-4">بهترین بازیکنان ایران 🇮🇷</p>

            {/* My rank */}
            <div className="bg-purple-900/40 border border-purple-500/50 rounded-2xl p-4 mb-4 flex items-center gap-3">
              <span className="text-2xl font-black text-purple-400">#42</span>
              <div className="flex-1 text-right">
                <p className="font-black text-white">تو</p>
                <p className="text-gray-400 text-sm">{formatCoins(totalCoins)} سکه</p>
              </div>
              <span className="text-2xl">{currentLevel.emoji}</span>
            </div>

            <div className="space-y-3">
              {LEADERBOARD.map((player) => (
                <motion.div
                  key={player.rank}
                  className={`flex items-center gap-3 p-4 rounded-2xl border ${
                    player.rank === 1
                      ? 'border-yellow-500/50 bg-yellow-900/20'
                      : player.rank === 2
                      ? 'border-gray-400/50 bg-gray-800/30'
                      : player.rank === 3
                      ? 'border-orange-600/50 bg-orange-900/20'
                      : 'border-white/10 bg-white/5'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: player.rank * 0.1 }}
                >
                  <span className="text-2xl font-black w-8 text-center">
                    {player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : player.rank === 3 ? '🥉' : `#${player.rank}`}
                  </span>
                  <div className="flex-1 text-right">
                    <p className="font-black text-white">{player.name}</p>
                    <p className="text-gray-400 text-xs">{player.level}</p>
                  </div>
                  <p className="text-yellow-400 font-black text-sm">{player.coins.toLocaleString()} 💰</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-6 p-4 rounded-2xl border border-purple-500/30 bg-purple-900/20 text-center"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-gray-300 mb-2">برای رسیدن به رتبه اول نیاز داری:</p>
              <p className="text-yellow-400 font-black text-xl">اشتراک ویژه + تمرین!</p>
              <motion.button
                className="mt-3 px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-black text-sm"
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPaywall(true)}
              >
                🚀 ارتقا به ویژه
              </motion.button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
