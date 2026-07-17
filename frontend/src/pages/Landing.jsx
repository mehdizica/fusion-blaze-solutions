import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import bgImg from '../assets/colorful_game_background_stars.jpg';
import heroImg from '../assets/fantasy_game_hero_character.jpg';

const FEATURES = [
  { emoji: '🎮', title: 'گیم‌پلی اعتیادآور', desc: 'سیستم کلیک و ارتقا که نمیتونی ازش دل بکنی!' },
  { emoji: '👹', title: 'باس فایت حماسی', desc: 'با باس‌های قوی بجنگ و جوایز بزرگ بگیر' },
  { emoji: '🏆', title: 'لیدربورد ایران', desc: 'با بهترین بازیکنان ایرانی رقابت کن' },
  { emoji: '👑', title: 'سیستم لول‌آپ', desc: 'از مبتدی تا خدای بازی پیشرفت کن' },
];

const STATS = [
  { value: '۱۲۰,۰۰۰+', label: 'بازیکن فعال' },
  { value: '۴.۹ ⭐', label: 'امتیاز کاربران' },
  { value: '۵۰۰+', label: 'مرحله' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handlePlay = () => {
    navigate('/game');
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden" dir="rtl">
      {/* Animated BG */}
      <div
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-purple-950/80 via-gray-950/90 to-gray-950" />

      {/* Floating particles */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-10, 10, -10],
              opacity: [0.3, 0.8, 0.3],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {['⭐', '💎', '🔥', '✨', '💰', '⚡', '🌟', '👑'][i % 8]}
          </motion.div>
        ))}
      </div>

      {/* Auth Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setShowLogin(false)}
          >
            <motion.div
              className="bg-gray-900 border border-purple-500/50 rounded-3xl p-8 w-full max-w-sm"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="text-6xl mb-3"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  🧙‍♂️
                </motion.div>
                <h2 className="text-2xl font-black">
                  {isLogin ? 'ورود به بازی' : 'ثبت‌نام رایگان'}
                </h2>
              </div>

              <div className="flex bg-gray-800 rounded-2xl p-1 mb-6">
                <button
                  className={`flex-1 py-2 rounded-xl font-black text-sm transition-all ${isLogin ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
                  onClick={() => setIsLogin(true)}
                >
                  ورود
                </button>
                <button
                  className={`flex-1 py-2 rounded-xl font-black text-sm transition-all ${!isLogin ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
                  onClick={() => setIsLogin(false)}
                >
                  ثبت‌نام
                </button>
              </div>

              <div className="space-y-3">
                {!isLogin && (
                  <input
                    type="text"
                    placeholder="نام کاربری"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                )}
                <input
                  type="email"
                  placeholder="ایمیل"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <input
                  type="password"
                  placeholder="رمز عبور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <motion.button
                className="w-full mt-6 py-4 rounded-2xl font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handlePlay}
              >
                {isLogin ? '🎮 شروع بازی!' : '🚀 ثبت‌نام و بازی!'}
              </motion.button>

              <motion.button
                className="w-full mt-3 py-3 rounded-2xl font-black text-sm bg-gray-800 border border-gray-700"
                whileTap={{ scale: 0.97 }}
                onClick={handlePlay}
              >
                🎮 بازی بدون ثبت‌نام
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          className="mb-4 inline-flex items-center gap-2 bg-purple-900/50 border border-purple-500/50 rounded-full px-4 py-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            🔥
          </motion.span>
          <span className="text-sm font-black text-purple-300">بازی شماره ۱ ایران</span>
        </motion.div>

        <motion.h1
          className="text-5xl font-black mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400">
            جادوگر کلیکر
          </span>
          <br />
          <span className="text-white text-3xl">ماجراجویی حماسی</span>
        </motion.h1>

        <motion.p
          className="text-gray-300 text-lg mb-8 max-w-sm leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          کلیک کن، ارتقا بده، باس بزن!<br />
          <span className="text-yellow-400 font-black">اعتیادآورترین بازی ایران</span>
        </motion.p>

        {/* Character preview */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="text-[120px] leading-none"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            🧙‍♂️
          </motion.div>
          {/* Orbiting elements */}
          {['⭐', '💎', '🔥', '💰'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{ top: '50%', left: '50%' }}
              animate={{
                x: Math.cos((i / 4) * Math.PI * 2) * 80,
                y: Math.sin((i / 4) * Math.PI * 2) * 80,
                rotate: [0, 360],
              }}
              transition={{
                x: { duration: 4, repeat: Infinity, ease: 'linear' },
                y: { duration: 4, repeat: Infinity, ease: 'linear' },
                rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          className="px-10 py-5 rounded-3xl font-black text-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 shadow-2xl shadow-purple-900/50"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(168,85,247,0.6)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowLogin(true)}
        >
          🎮 شروع بازی رایگان!
        </motion.button>

        <motion.p
          className="mt-3 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          بدون نیاز به نصب • رایگان • فارسی
        </motion.p>

        {/* Stats */}
        <motion.div
          className="flex gap-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-black text-xl text-yellow-400">{stat.value}</p>
              <p className="text-gray-500 text-xs">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Features */}
      <div className="relative z-10 px-4 pb-16">
        <div className="max-w-md mx-auto">
          <motion.h2
            className="text-2xl font-black text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            چرا جادوگر کلیکر؟
          </motion.h2>
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 text-right"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, borderColor: 'rgba(168,85,247,0.5)' }}
              >
                <div className="text-4xl mb-2">{f.emoji}</div>
                <h3 className="font-black text-sm text-white mb-1">{f.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Premium CTA */}
          <motion.div
            className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-yellow-900/40 to-orange-900/40 border border-yellow-500/30 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-6xl mb-3"
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              👑
            </motion.div>
            <h3 className="text-xl font-black text-yellow-400 mb-2">اشتراک طلایی</h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              به مرحله خدای بازی برس!<br />
              دسترسی به تمام محتوای انحصاری
            </p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-gray-400 line-through text-sm">۹۹,۰۰۰ تومان</span>
              <span className="text-3xl font-black text-white">۴۹,۰۰۰ تومان</span>
            </div>
            <motion.button
              className="w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-black"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowLogin(true)}
            >
              🚀 همین الان شروع کن!
            </motion.button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 text-sm mb-3">بازیکنان راضی ما:</p>
            <div className="flex justify-center gap-3 flex-wrap">
              {['علی: "بهترین بازی ایرانی!"', 'سارا: "اعتیادآوره 🔥"', 'رضا: "نمیتونم بذارمش کنار!"'].map((review) => (
                <div key={review} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300">
                  {review}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
