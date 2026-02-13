import React, { useState } from 'react';
import { ArrowLeft, Send, Check, Shield, Star, Zap, Layout, Smartphone, Calendar, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ConnectPage: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', sphere: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const spheres = [
    "Маникюр / Педикюр", "Ресницы / Брови", "Макияж / Визаж", 
    "Косметология", "Парикмахер / Барбер", "Массаж / Спа", "Тату / Пирсинг", "Другое"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center text-slate-600 hover:text-primary-600 font-bold transition-colors group">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-2 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="hidden sm:inline">Назад на главную</span>
          </Link>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span className="text-xs sm:text-sm font-bold text-slate-700">Безопасная заявка</span>
          </div>
        </div>
      </div>

      <div className="flex-1 container mx-auto px-4 py-8 sm:py-12">
        {!isSubmitted ? (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-6xl mx-auto">
            
            {/* LEFT COLUMN: Value Proposition */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 lg:max-w-[45%]"
            >
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                Настройка <span className="text-primary-600">под ключ</span>
              </h1>
              <p className="text-slate-600 text-lg mb-8">
                Мы берем всю техническую часть на себя. Вы получаете готовый инструмент для заработка.
              </p>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
                <div className="bg-slate-900 px-6 py-4 flex justify-between items-center text-white">
                  <span className="font-bold">Состав пакета "Автопилот"</span>
                  <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">Всё включено</span>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    { icon: <Layout className="w-5 h-5 text-purple-500" />, text: "Личный сайт-визитка (Landing Page)" },
                    { icon: <Smartphone className="w-5 h-5 text-blue-500" />, text: "AI-Бот для записи в Telegram" },
                    { icon: <Calendar className="w-5 h-5 text-rose-500" />, text: "Онлайн-календарь мастера" },
                    { icon: <Zap className="w-5 h-5 text-amber-500" />, text: "Система уведомлений и напоминаний" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <span className="text-slate-700 font-medium">{item.text}</span>
                    </div>
                  ))}
                  <div className="border-t border-slate-100 my-4 pt-4 flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-transparent p-3 rounded-lg -mx-2">
                    <Gift className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-800 font-bold text-sm">Бонус: Интеграция с Instagram в подарок</span>
                  </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-slate-500 text-sm font-medium">Итоговая стоимость:</span>
                  <span className="text-2xl font-black text-slate-900">20 000 ₽</span>
                </div>
              </div>

              <div className="flex gap-4 items-center text-xs text-slate-400">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-slate-50"></div>
                   ))}
                </div>
                <p>Уже подключились мастера со всей России</p>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1"
            >
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100 sticky top-24">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">Заявка на подключение</h2>
                  <p className="text-slate-500 text-sm mt-1">Оплата происходит только после демонстрации и согласования деталей.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Ваше имя</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                        placeholder="Елена Иванова"
                        value={formState.name}
                        onChange={e => setFormState({...formState, name: e.target.value})}
                      />
                   </div>

                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Сфера деятельности</label>
                      <div className="relative">
                        <select 
                          required
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium appearance-none cursor-pointer"
                          value={formState.sphere}
                          onChange={e => setFormState({...formState, sphere: e.target.value})}
                        >
                          <option value="" disabled>Выберите услугу</option>
                          {spheres.map((s, i) => <option key={i} value={s}>{s}</option>)}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                        </div>
                      </div>
                   </div>

                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Телефон (WhatsApp/Telegram)</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                        placeholder="+7 (999) 000-00-00"
                        value={formState.phone}
                        onChange={e => setFormState({...formState, phone: e.target.value})}
                      />
                   </div>

                   <button 
                     type="submit" 
                     disabled={isLoading}
                     className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:-translate-y-1 hover:shadow-primary-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                   >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Отправить заявку
                        </>
                      )}
                   </button>
                   
                   <p className="text-xs text-center text-slate-400 mt-4 leading-normal">
                     Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных.
                   </p>
                </form>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-lg mx-auto"
          >
             <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-inner">
                <Check className="w-12 h-12" />
             </div>
             <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Заявка принята!</h2>
             <p className="text-slate-600 text-lg mb-8 leading-relaxed">
               Спасибо, {formState.name}. <br/>
               Мы свяжемся с вами по номеру <span className="font-bold text-slate-800">{formState.phone}</span> в течение 15 минут, чтобы обсудить детали вашего будущего сайта.
             </p>
             
             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 w-full mb-8 text-left">
                <h3 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wider">Что дальше?</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3 text-sm text-slate-700">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 font-bold text-xs">1</span>
                    Менеджер уточнит детали и ваши пожелания.
                  </li>
                  <li className="flex gap-3 text-sm text-slate-700">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 font-bold text-xs">2</span>
                    Мы пришлем договор и реквизиты для оплаты.
                  </li>
                  <li className="flex gap-3 text-sm text-slate-700">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 font-bold text-xs">3</span>
                    Через 24 часа вы получите доступ к вашему "Автопилоту".
                  </li>
                </ol>
             </div>

             <Link to="/" className="text-primary-600 font-bold hover:underline flex items-center gap-2">
               <ArrowLeft className="w-4 h-4" /> Вернуться на главную
             </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ConnectPage;