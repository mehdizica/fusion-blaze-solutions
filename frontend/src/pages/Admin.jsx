import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ADMIN_USER = 'ZICA';
const ADMIN_PASS = '3172';
const SUPPORT_PHONE = '09999803615';
const CARD_NUMBER = '6037997109042649';
const CARD_OWNER = 'مهدی محسن‌زاده';

const MOCK_PAYMENTS = [
  { id: 1, user: 'علی رضایی', phone: '09121234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۷ - ۱۴:۳۲', status: 'pending', plan: 'اشتراک طلایی', receipt: 'کد پیگیری ۴۵۶۷۸۹ - ساعت ۱۴:۳۰', smsNotified: false },
  { id: 2, user: 'سارا محمدی', phone: '09351234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۷ - ۱۲:۱۵', status: 'pending', plan: 'اشتراک طلایی', receipt: '', smsNotified: false },
  { id: 3, user: 'رضا کریمی', phone: '09901234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۶ - ۱۸:۴۵', status: 'approved', plan: 'اشتراک طلایی', receipt: 'واریز از ملت', smsNotified: true },
  { id: 4, user: 'مریم احمدی', phone: '09131234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۶ - ۱۰:۲۰', status: 'rejected', plan: 'اشتراک طلایی', receipt: '', smsNotified: true },
  { id: 5, user: 'حسین نوری', phone: '09181234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۵ - ۲۰:۱۰', status: 'approved', plan: 'اشتراک طلایی', receipt: 'پیگیری ۱۱۲۲۳۳', smsNotified: true },
  { id: 6, user: 'نگار صادقی', phone: '09301234567', amount: 49000, date: '۱۴۰۳/۰۴/۲۵ - ۱۱:۵۵', status: 'pending', plan: 'اشتراک طلایی', receipt: 'ساعت ۱۱:۵۰ - شتاب', smsNotified: false },
];

const MOCK_USERS = [
  { id: 1, name: 'علی رضایی', phone: '09121234567', coins: 125000, level: 'قهرمان', joined: '۱۴۰۳/۰۴/۲۰', active: true, premium: false, totalClicks: 8420 },
  { id: 2, name: 'سارا محمدی', phone: '09351234567', coins: 87000, level: 'جنگجو', joined: '۱۴۰۳/۰۴/۲۲', active: true, premium: false, totalClicks: 5210 },
  { id: 3, name: 'رضا کریمی', phone: '09901234567', coins: 543000, level: 'افسانه', joined: '۱۴۰۳/۰۳/۱۵', active: true, premium: true, totalClicks: 41200 },
  { id: 4, name: 'مریم احمدی', phone: '09131234567', coins: 23000, level: 'مبتدی', joined: '۱۴۰۳/۰۴/۲۵', active: false, premium: false, totalClicks: 1100 },
  { id: 5, name: 'حسین نوری', phone: '09181234567', coins: 987000, level: 'خدای بازی', joined: '۱۴۰۳/۰۲/۱۰', active: true, premium: true, totalClicks: 92000 },
  { id: 6, name: 'نگار صادقی', phone: '09301234567', coins: 34000, level: 'جنگجو', joined: '۱۴۰۳/۰۴/۲۵', active: true, premium: false, totalClicks: 2300 },
];

const MOCK_ANNOUNCEMENTS = [
  { id: 1, title: 'باس جدید اضافه شد!', body: 'ملکه جادوگر منتظر شماست. آیا می‌توانید او را شکست دهید؟', date: '۱۴۰۳/۰۴/۲۵', active: true },
  { id: 2, title: 'تخفیف ویژه عید', body: 'این هفته اشتراک طلایی با ۲۰٪ تخفیف!', date: '۱۴۰۳/۰۴/۲۰', active: false },
];

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [payments, setPayments] = useState(MOCK_PAYMENTS);
  const [users, setUsers] = useState(MOCK_USERS);
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);
  const [notification, setNotification] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [smsLog, setSmsLog] = useState([]);
  const [showSmsLog, setShowSmsLog] = useState(false);
  const [showAnnounceForm, setShowAnnounceForm] = useState(false);
  const [newAnnounce, setNewAnnounce] = useState({ title: '', body: '' });
  const [showSettings, setShowSettings] = useState(false);
  const [gameSettings, setGameSettings] = useState({
    subscriptionPrice: 49000,
    dailyRewardCoins: 500,
    maintenanceMode: false,
    newRegistration: true,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showConfirm, setShowConfirm] = useState(null); // { type, id, label }

  const showNotif = (msg, color = '#22c55e') => {
    setNotification({ msg, color });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = () => {
    if (adminUser === ADMIN_USER && adminPass === ADMIN_PASS) {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('نام کاربری یا رمز عبور اشتباه است!');
    }
  };

  const sendSmsNotification = (payment, action) => {
    const msg = action === 'approved'
      ? `کاربر گرامی ${payment.user}، اشتراک طلایی جادوگر کلیکر شما فعال شد! بازی کنید و لذت ببرید.`
      : `کاربر گرامی ${payment.user}، متاسفانه پرداخت شما تایید نشد. برای پشتیبانی با ${SUPPORT_PHONE} تماس بگیرید.`;
    setSmsLog(prev => [{ id: Date.now(), phone: payment.phone, user: payment.user, msg, time: new Date().toLocaleTimeString('fa-IR'), action }, ...prev]);
  };

  const approvePayment = (id) => {
    const payment = payments.find(p => p.id === id);
    setPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'approved', smsNotified: true } : p));
    setUsers(prev => prev.map(u => u.phone === payment?.phone ? { ...u, premium: true } : u));
    setSelectedPayment(null);
    setShowConfirm(null);
    if (payment) sendSmsNotification(payment, 'approved');
    showNotif('✅ پرداخت تایید و اشتراک فعال شد!');
  };

  const rejectPayment = (id) => {
    const payment = payments.find(p => p.id === id);
    setPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'rejected', smsNotified: true } : p));
    setSelectedPayment(null);
    setShowConfirm(null);
    if (payment) sendSmsNotification(payment, 'rejected');
    showNotif('❌ پرداخت رد شد و پیامک ارسال گردید.', '#ef4444');
  };

  const toggleUserActive = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, active: !u.active } : u));
    const user = users.find(u => u.id === id);
    showNotif(user?.active ? '🔒 کاربر مسدود شد' : '✅ کاربر فعال شد', user?.active ? '#ef4444' : '#22c55e');
    setSelectedUser(null);
  };

  const toggleUserPremium = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, premium: !u.premium } : u));
    const user = users.find(u => u.id === id);
    showNotif(user?.premium ? '🔒 اشتراک ویژه لغو شد' : '⭐ اشتراک ویژه فعال شد', user?.premium ? '#ef4444' : '#f59e0b');
    setSelectedUser(null);
  };

  const addAnnouncement = () => {
    if (!newAnnounce.title || !newAnnounce.body) return;
    setAnnouncements(prev => [{ id: Date.now(), ...newAnnounce, date: '۱۴۰۳/۰۴/۲۷', active: true }, ...prev]);
    setNewAnnounce({ title: '', body: '' });
    setShowAnnounceForm(false);
    showNotif('📢 اطلاعیه ارسال شد!');
  };

  const filteredPayments = filterStatus === 'all' ? payments : payments.filter(p => p.status === filterStatus);
  const searchedUsers = users.filter(u =>
    u.name.includes(searchQuery) || u.phone.includes(searchQuery)
  );
  const pendingCount = payments.filter(p => p.status === 'pending').length;
  const approvedCount = payments.filter(p => p.status === 'approved').length;
  const totalRevenue = payments.filter(p => p.status === 'approved').reduce((sum, p) => sum + p.amount, 0);
  const activeUsersCount = users.filter(u => u.active).length;
  const premiumUsersCount = users.filter(u => u.premium).length;

  // ─── Login Screen ───────────────────────────────────────────────
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4" dir="rtl">
        <motion.div
          className="bg-gray-900 border border-purple-500/40 rounded-3xl p-8 w-full max-w-sm shadow-2xl"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <motion.div
              className="text-6xl mb-3"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              🛡️
            </motion.div>
            <h1 className="text-2xl font-black text-white">پنل مدیریت ZICA</h1>
            <p className="text-gray-500 text-sm mt-1">جادوگر کلیکر — فقط مدیر</p>
          </div>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="نام کاربری مدیر"
              value={adminUser}
              onChange={e => setAdminUser(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <input
              type="password"
              placeholder="رمز عبور"
              value={adminPass}
              onChange={e => setAdminPass(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            {loginError && (
              <motion.p
                className="text-red-400 text-sm text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >{loginError}</motion.p>
            )}
            <motion.button
              className="w-full py-4 rounded-2xl font-black text-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleLogin}
            >
              🔐 ورود به پنل
            </motion.button>
          </div>
          <p className="text-gray-700 text-xs text-center mt-6">دسترسی محدود — فقط مدیر سیستم</p>
        </motion.div>
      </div>
    );
  }

  // ─── Main Panel ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 text-white" dir="rtl">

      {/* Global Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl font-black text-lg shadow-2xl whitespace-nowrap"
            style={{ background: notification.color }}
            initial={{ opacity: 0, y: -30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.8 }}
          >
            {notification.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 border border-yellow-500/50 rounded-3xl p-6 w-full max-w-xs text-center"
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
            >
              <p className="text-4xl mb-3">{showConfirm.type === 'approve' ? '✅' : '❌'}</p>
              <p className="font-black text-white text-lg mb-2">{showConfirm.label}</p>
              <p className="text-gray-400 text-sm mb-6">آیا مطمئن هستید؟</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="py-3 rounded-xl font-black bg-gray-700 text-gray-300" onClick={() => setShowConfirm(null)}>انصراف</button>
                <button
                  className={`py-3 rounded-xl font-black text-white ${showConfirm.type === 'approve' ? 'bg-green-600' : 'bg-red-600'}`}
                  onClick={() => showConfirm.type === 'approve' ? approvePayment(showConfirm.id) : rejectPayment(showConfirm.id)}
                >
                  تایید
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Detail Modal */}
      <AnimatePresence>
        {selectedPayment && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setSelectedPayment(null)}
          >
            <motion.div
              className="bg-gray-900 border border-purple-500/50 rounded-3xl p-6 w-full max-w-sm overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
            >
              <h2 className="text-xl font-black text-center mb-5 text-yellow-400">جزئیات پرداخت</h2>
              <div className="space-y-3 mb-5">
                {[
                  { label: 'نام کاربر', value: selectedPayment.user },
                  { label: 'شماره تماس', value: selectedPayment.phone },
                  { label: 'مبلغ', value: `${selectedPayment.amount.toLocaleString()} تومان` },
                  { label: 'طرح', value: selectedPayment.plan },
                  { label: 'تاریخ', value: selectedPayment.date },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center bg-gray-800/50 rounded-xl px-4 py-3">
                    <span className="text-white font-black">{item.value}</span>
                    <span className="text-gray-500 text-sm">{item.label}</span>
                  </div>
                ))}
                {selectedPayment.receipt && (
                  <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl px-4 py-3">
                    <p className="text-blue-400 text-xs mb-1">توضیح واریز کاربر:</p>
                    <p className="text-white text-sm font-black">{selectedPayment.receipt}</p>
                  </div>
                )}
                <div className={`flex items-center justify-between rounded-xl px-4 py-2 ${selectedPayment.smsNotified ? 'bg-green-900/20 border border-green-500/20' : 'bg-gray-800/30'}`}>
                  <span className={selectedPayment.smsNotified ? 'text-green-400 text-xs font-black' : 'text-gray-500 text-xs'}>
                    {selectedPayment.smsNotified ? '✅ پیامک ارسال شد' : '⏳ پیامک ارسال نشده'}
                  </span>
                  <span className="text-gray-500 text-xs">وضعیت پیامک</span>
                </div>
              </div>
              {selectedPayment.status === 'pending' ? (
                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    className="py-3 rounded-2xl font-black bg-red-600 text-white"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setShowConfirm({ type: 'reject', id: selectedPayment.id, label: `رد پرداخت ${selectedPayment.user}` }); }}
                  >
                    ❌ رد کردن
                  </motion.button>
                  <motion.button
                    className="py-3 rounded-2xl font-black bg-green-600 text-white"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setShowConfirm({ type: 'approve', id: selectedPayment.id, label: `تایید پرداخت ${selectedPayment.user}` }); }}
                  >
                    ✅ تایید
                  </motion.button>
                </div>
              ) : (
                <div className={`text-center py-3 rounded-2xl font-black ${selectedPayment.status === 'approved' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                  {selectedPayment.status === 'approved' ? '✅ تایید شده' : '❌ رد شده'}
                </div>
              )}
              <button className="w-full mt-3 text-gray-500 text-sm underline text-center" onClick={() => setSelectedPayment(null)}>بستن</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setSelectedUser(null)}
          >
            <motion.div
              className="bg-gray-900 border border-blue-500/50 rounded-3xl p-6 w-full max-w-sm overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
            >
              <h2 className="text-xl font-black text-center mb-5 text-blue-400">پروفایل کاربر</h2>
              <div className="space-y-3 mb-5">
                {[
                  { label: 'نام', value: selectedUser.name },
                  { label: 'شماره تماس', value: selectedUser.phone },
                  { label: 'سطح', value: selectedUser.level },
                  { label: 'سکه', value: selectedUser.coins.toLocaleString() },
                  { label: 'کل کلیک', value: selectedUser.totalClicks.toLocaleString() },
                  { label: 'تاریخ عضویت', value: selectedUser.joined },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center bg-gray-800/50 rounded-xl px-4 py-3">
                    <span className="text-white font-black">{item.value}</span>
                    <span className="text-gray-500 text-sm">{item.label}</span>
                  </div>
                ))}
                <div className={`flex items-center justify-between rounded-xl px-4 py-2 ${selectedUser.premium ? 'bg-yellow-900/30 border border-yellow-500/30' : 'bg-gray-800/30'}`}>
                  <span className={selectedUser.premium ? 'text-yellow-400 font-black text-sm' : 'text-gray-500 text-sm'}>
                    {selectedUser.premium ? '⭐ اشتراک ویژه فعال' : 'بدون اشتراک'}
                  </span>
                  <span className="text-gray-500 text-xs">وضعیت اشتراک</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  className={`py-3 rounded-2xl font-black text-white text-sm ${selectedUser.active ? 'bg-red-600' : 'bg-green-600'}`}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleUserActive(selectedUser.id)}
                >
                  {selectedUser.active ? '🔒 مسدود کردن' : '✅ فعال کردن'}
                </motion.button>
                <motion.button
                  className={`py-3 rounded-2xl font-black text-sm ${selectedUser.premium ? 'bg-gray-700 text-gray-300' : 'bg-yellow-600 text-black'}`}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleUserPremium(selectedUser.id)}
                >
                  {selectedUser.premium ? '❌ لغو ویژه' : '⭐ فعال ویژه'}
                </motion.button>
              </div>
              <button className="w-full mt-3 text-gray-500 text-sm underline text-center" onClick={() => setSelectedUser(null)}>بستن</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SMS Log Modal */}
      <AnimatePresence>
        {showSmsLog && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setShowSmsLog(false)}
          >
            <motion.div
              className="bg-gray-900 border border-blue-500/50 rounded-3xl p-6 w-full max-w-md overflow-y-auto max-h-[85vh]"
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
            >
              <h2 className="text-xl font-black text-center mb-4 text-blue-400">📱 تاریخچه پیامک‌ها</h2>
              <div className="bg-gray-800/50 rounded-xl p-3 mb-4 text-center">
                <p className="text-gray-400 text-xs">شماره پشتیبانی پیامکی:</p>
                <p className="text-white font-black text-lg" dir="ltr">{SUPPORT_PHONE}</p>
              </div>
              {smsLog.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-4xl mb-3">📵</p>
                  <p>هنوز پیامکی ارسال نشده</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {smsLog.map(sms => (
                    <div key={sms.id} className={`p-3 rounded-xl border text-right ${sms.action === 'approved' ? 'border-green-500/30 bg-green-900/20' : 'border-red-500/30 bg-red-900/20'}`}>
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-gray-500 text-xs">{sms.time}</span>
                        <span className="font-black text-white text-sm">{sms.user} — {sms.phone}</span>
                      </div>
                      <p className="text-gray-300 text-xs leading-relaxed">{sms.msg}</p>
                    </div>
                  ))}
                </div>
              )}
              <button className="w-full mt-4 text-gray-500 text-sm underline text-center" onClick={() => setShowSmsLog(false)}>بستن</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setShowSettings(false)}
          >
            <motion.div
              className="bg-gray-900 border border-orange-500/50 rounded-3xl p-6 w-full max-w-sm overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
            >
              <h2 className="text-xl font-black text-center mb-5 text-orange-400">⚙️ تنظیمات بازی</h2>
              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-gray-400 text-xs mb-2">قیمت اشتراک (تومان)</p>
                  <input
                    type="number"
                    value={gameSettings.subscriptionPrice}
                    onChange={e => setGameSettings(s => ({ ...s, subscriptionPrice: +e.target.value }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-right focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-gray-400 text-xs mb-2">جایزه روزانه (سکه)</p>
                  <input
                    type="number"
                    value={gameSettings.dailyRewardCoins}
                    onChange={e => setGameSettings(s => ({ ...s, dailyRewardCoins: +e.target.value }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-right focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4 flex items-center justify-between">
                  <button
                    className={`w-12 h-6 rounded-full transition-all ${gameSettings.maintenanceMode ? 'bg-red-500' : 'bg-gray-600'}`}
                    onClick={() => setGameSettings(s => ({ ...s, maintenanceMode: !s.maintenanceMode }))}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white mx-0.5 transition-all ${gameSettings.maintenanceMode ? 'translate-x-6' : ''}`} />
                  </button>
                  <div className="text-right">
                    <p className="text-white font-black text-sm">حالت تعمیر</p>
                    <p className="text-gray-500 text-xs">بازی برای کاربران غیرفعال می‌شود</p>
                  </div>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4 flex items-center justify-between">
                  <button
                    className={`w-12 h-6 rounded-full transition-all ${gameSettings.newRegistration ? 'bg-green-500' : 'bg-gray-600'}`}
                    onClick={() => setGameSettings(s => ({ ...s, newRegistration: !s.newRegistration }))}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white mx-0.5 transition-all ${gameSettings.newRegistration ? 'translate-x-6' : ''}`} />
                  </button>
                  <div className="text-right">
                    <p className="text-white font-black text-sm">ثبت‌نام جدید</p>
                    <p className="text-gray-500 text-xs">اجازه ورود کاربران جدید</p>
                  </div>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <p className="text-gray-400 text-xs mb-1">شماره کارت واریز</p>
                  <p className="text-white font-black text-sm" dir="ltr">{CARD_NUMBER}</p>
                  <p className="text-gray-500 text-xs mt-1">به نام: {CARD_OWNER}</p>
                </div>
              </div>
              <motion.button
                className="w-full mt-5 py-3 rounded-2xl font-black bg-orange-600 text-white"
                whileTap={{ scale: 0.95 }}
                onClick={() => { setShowSettings(false); showNotif('⚙️ تنظیمات ذخیره شد!', '#f97316'); }}
              >
                💾 ذخیره تنظیمات
              </motion.button>
              <button className="w-full mt-2 text-gray-500 text-sm underline text-center" onClick={() => setShowSettings(false)}>بستن</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Header ── */}
      <div className="bg-black/60 border-b border-white/10 px-4 py-4 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              className="text-blue-400 text-xs px-3 py-1.5 rounded-lg font-black bg-blue-900/30 border border-blue-500/30 relative"
              onClick={() => setShowSmsLog(true)}
            >
              📱 پیامک‌ها
              {smsLog.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{smsLog.length}</span>
              )}
            </button>
            <button
              className="text-orange-400 text-xs px-3 py-1.5 rounded-lg font-black bg-orange-900/30 border border-orange-500/30"
              onClick={() => setShowSettings(true)}
            >
              ⚙️ تنظیمات
            </button>
            <button
              className="text-gray-500 text-xs underline"
              onClick={() => { setIsLoggedIn(false); setAdminUser(''); setAdminPass(''); }}
            >
              خروج
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <h1 className="font-black text-base text-white">پنل ZICA</h1>
              <p className="text-gray-500 text-xs">جادوگر کلیکر</p>
            </div>
            <span className="text-3xl">🛡️</span>
          </div>
        </div>
      </div>

      {/* ── Nav Tabs ── */}
      <div className="max-w-5xl mx-auto px-4 pt-5">
        <div className="flex bg-gray-900 rounded-2xl p-1 mb-5 gap-1 overflow-x-auto">
          {[
            { id: 'dashboard', label: '📊 داشبورد' },
            { id: 'payments', label: `💳 پرداخت‌ها${pendingCount > 0 ? ` (${pendingCount})` : ''}` },
            { id: 'users', label: '👥 کاربران' },
            { id: 'announcements', label: '📢 اطلاعیه' },
          ].map(tab => (
            <button
              key={tab.id}
              className={`flex-1 py-2.5 rounded-xl font-black text-xs whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && (
          <div className="pb-10">
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'در انتظار تایید', value: pendingCount, emoji: '⏳', color: 'border-yellow-500/50 bg-yellow-900/20', textColor: 'text-yellow-400' },
                { label: 'پرداخت تایید شده', value: approvedCount, emoji: '✅', color: 'border-green-500/50 bg-green-900/20', textColor: 'text-green-400' },
                { label: 'درآمد کل (تومان)', value: totalRevenue.toLocaleString(), emoji: '💰', color: 'border-purple-500/50 bg-purple-900/20', textColor: 'text-purple-400' },
                { label: 'کاربران فعال', value: activeUsersCount, emoji: '👥', color: 'border-blue-500/50 bg-blue-900/20', textColor: 'text-blue-400' },
                { label: 'اعضای ویژه', value: premiumUsersCount, emoji: '⭐', color: 'border-yellow-500/50 bg-yellow-900/10', textColor: 'text-yellow-300' },
                { label: 'کل کاربران', value: users.length, emoji: '🧙', color: 'border-white/10 bg-white/5', textColor: 'text-white' },
              ].map(stat => (
                <motion.div key={stat.label} className={`rounded-2xl border p-4 text-center ${stat.color}`} whileHover={{ scale: 1.02 }}>
                  <p className="text-3xl mb-1">{stat.emoji}</p>
                  <p className={`font-black text-xl ${stat.textColor}`}>{stat.value}</p>
                  <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Pending Payments Quick Actions */}
            {pendingCount > 0 && (
              <div className="bg-yellow-900/20 border border-yellow-500/40 rounded-2xl p-4 mb-5">
                <p className="text-yellow-400 font-black mb-3">⏳ پرداخت‌های منتظر تایید ({pendingCount})</p>
                <div className="space-y-2">
                  {payments.filter(p => p.status === 'pending').map(p => (
                    <div key={p.id} className="flex items-center justify-between bg-black/30 rounded-xl px-4 py-3">
                      <div className="flex gap-2">
                        <motion.button
                          className="text-xs px-3 py-1 rounded-lg font-black bg-red-600 text-white"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowConfirm({ type: 'reject', id: p.id, label: `رد پرداخت ${p.user}` })}
                        >❌ رد</motion.button>
                        <motion.button
                          className="text-xs px-3 py-1 rounded-lg font-black bg-green-600 text-white"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowConfirm({ type: 'approve', id: p.id, label: `تایید پرداخت ${p.user}` })}
                        >✅ تایید</motion.button>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-black text-sm">{p.user}</p>
                        <p className="text-gray-500 text-xs">{p.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Card Info */}
            <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-4">
              <p className="text-gray-400 text-xs mb-3 text-center">اطلاعات حساب واریز</p>
              <div className="bg-black/50 rounded-xl p-4 text-center mb-2">
                <p className="text-yellow-300 font-black text-xl tracking-widest" dir="ltr">{CARD_NUMBER.replace(/(.{4})/g, '$1-').slice(0, -1)}</p>
                <p className="text-gray-400 text-sm mt-1">به نام: <span className="text-white font-black">{CARD_OWNER}</span></p>
              </div>
              <p className="text-blue-400 text-xs text-center">پشتیبانی پیامکی: <span className="text-white font-black" dir="ltr">{SUPPORT_PHONE}</span></p>
            </div>
          </div>
        )}

        {/* ── PAYMENTS ── */}
        {activeTab === 'payments' && (
          <div className="pb-10">
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {[
                { id: 'all', label: 'همه' },
                { id: 'pending', label: '⏳ در انتظار' },
                { id: 'approved', label: '✅ تایید' },
                { id: 'rejected', label: '❌ رد شده' },
              ].map(f => (
                <button
                  key={f.id}
                  className={`px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap transition-all ${filterStatus === f.id ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'}`}
                  onClick={() => setFilterStatus(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {filteredPayments.map(payment => (
                <motion.button
                  key={payment.id}
                  className={`w-full text-right p-4 rounded-2xl border transition-all ${
                    payment.status === 'pending' ? 'border-yellow-500/50 bg-yellow-900/10 hover:bg-yellow-900/20' :
                    payment.status === 'approved' ? 'border-green-500/30 bg-green-900/10' :
                    'border-red-500/30 bg-red-900/10 opacity-70'
                  }`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedPayment(payment)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-lg font-black ${
                        payment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        payment.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {payment.status === 'pending' ? '⏳ در انتظار' : payment.status === 'approved' ? '✅ تایید' : '❌ رد'}
                      </span>
                      <span className="text-yellow-400 font-black text-sm">{payment.amount.toLocaleString()} ت</span>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-white">{payment.user}</p>
                      <p className="text-gray-500 text-xs">{payment.phone}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs mt-2 text-left">{payment.date}</p>
                </motion.button>
              ))}
              {filteredPayments.length === 0 && (
                <div className="text-center py-12 text-gray-600">
                  <p className="text-4xl mb-3">📭</p>
                  <p>موردی یافت نشد</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── USERS ── */}
        {activeTab === 'users' && (
          <div className="pb-10">
            <input
              type="text"
              placeholder="جستجو نام یا شماره..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-4"
            />
            <div className="space-y-3">
              {searchedUsers.map(user => (
                <motion.button
                  key={user.id}
                  className={`w-full text-right p-4 rounded-2xl border transition-all ${user.active ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-red-500/20 bg-red-900/10 opacity-70'}`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedUser(user)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {user.premium && <span className="text-xs px-2 py-0.5 rounded-lg font-black bg-yellow-500/20 text-yellow-400">⭐ ویژه</span>}
                      <span className={`text-xs px-2 py-0.5 rounded-lg font-black ${user.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {user.active ? 'فعال' : 'مسدود'}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-white">{user.name}</p>
                      <p className="text-gray-500 text-xs">{user.phone}</p>
                    </div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>عضویت: {user.joined}</span>
                    <span className="text-yellow-400 font-black">{user.coins.toLocaleString()} 💰 | {user.level}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* ── ANNOUNCEMENTS ── */}
        {activeTab === 'announcements' && (
          <div className="pb-10">
            <motion.button
              className="w-full py-3 rounded-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4"
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAnnounceForm(!showAnnounceForm)}
            >
              📢 اطلاعیه جدید
            </motion.button>

            <AnimatePresence>
              {showAnnounceForm && (
                <motion.div
                  className="bg-gray-900 border border-purple-500/40 rounded-2xl p-4 mb-4"
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                >
                  <input
                    type="text"
                    placeholder="عنوان اطلاعیه..."
                    value={newAnnounce.title}
                    onChange={e => setNewAnnounce(a => ({ ...a, title: e.target.value }))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-3"
                  />
                  <textarea
                    placeholder="متن اطلاعیه..."
                    value={newAnnounce.body}
                    onChange={e => setNewAnnounce(a => ({ ...a, body: e.target.value }))}
                    rows={3}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-right text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 resize-none mb-3"
                  />
                  <motion.button
                    className="w-full py-3 rounded-xl font-black bg-purple-600 text-white"
                    whileTap={{ scale: 0.95 }}
                    onClick={addAnnouncement}
                  >
                    ارسال اطلاعیه
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              {announcements.map(ann => (
                <motion.div
                  key={ann.id}
                  className={`p-4 rounded-2xl border ${ann.active ? 'border-purple-500/40 bg-purple-900/20' : 'border-gray-700/40 bg-gray-900/20 opacity-60'}`}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <button
                      className={`text-xs px-2 py-1 rounded-lg font-black ${ann.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-500'}`}
                      onClick={() => setAnnouncements(prev => prev.map(a => a.id === ann.id ? { ...a, active: !a.active } : a))}
                    >
                      {ann.active ? '✅ فعال' : '⏸ غیرفعال'}
                    </button>
                    <div className="text-right">
                      <p className="font-black text-white">{ann.title}</p>
                      <p className="text-gray-500 text-xs">{ann.date}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed text-right">{ann.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
