import React, { useState } from 'react';
import { UserX, Clock, Globe, Calculator, ArrowRight, Check, Smile, DollarSign, Activity, AlertCircle, RefreshCcw, Database, TrendingUp, Sparkles, MessageCircle, Heart, Trophy, Zap, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const PainPoints: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    clients: 0,
    check: 0,
    rate: 0,
    systemCost: 0
  });

  const cards = [
    {
      icon: <UserX className="w-8 h-8 text-rose-500" />,
      title: "15% клиентов не приходят",
      description: "Забыли, проспали или передумали. Вы узнаете об этом, когда уже поздно кого-то искать.",
      stat: "Потери: ~30 000 ₽/мес",
      bg: "bg-white border-slate-100"
    },
    {
      icon: <Clock className="w-8 h-8 text-amber-500" />,
      title: "10 часов на звонки",
      description: "Переписки в WhatsApp, согласование времени, ответы на вопросы. Вместо работы — секретарь.",
      stat: "Минус 2 дня жизни/мес",
      bg: "bg-white border-slate-100"
    },
    {
      icon: <Globe className="w-8 h-8 text-indigo-500" />,
      title: "Теряете онлайн-клиентов",
      description: "Клиент хочет записаться здесь и сейчас. Если вы не ответили за 15 минут — он ушел.",
      stat: "20% уходят к другим",
      bg: "bg-white border-slate-100"
    }
  ];

  const questions = [
    {
      id: 'clients',
      question: "Сколько у вас записей в неделю?",
      hint: "Ваша загрузка — ключ к расчету окупаемости системы.",
      options: [
        { label: "Только начинаю (до 10)", value: 10, emoji: "🌱" },
        { label: "Уверенно работаю (15-20)", value: 20, emoji: "💅" },
        { label: "Плотный график (30-40)", value: 35, emoji: "🔥" },
        { label: "Своя студия (50+)", value: 60, emoji: "🏢" },
      ]
    },
    {
      id: 'check',
      question: "Ваш средний чек за услугу?",
      hint: "Средняя стоимость одной процедуры с материалами.",
      options: [
        { label: "~ 1 500 ₽", value: 1500, emoji: "☁️" },
        { label: "~ 2 500 ₽", value: 2500, emoji: "⭐" },
        { label: "~ 4 000 ₽", value: 4000, emoji: "💎" },
        { label: "6 000+ ₽", value: 6000, emoji: "👑" },
      ]
    },
    {
      id: 'rate',
      question: "Как часто случаются неявки?",
      hint: "Процент клиентов, которые записываются и не приходят.",
      options: [
        { label: "Почти никогда (5%)", value: 0.05, emoji: "✅" },
        { label: "Иногда (10%)", value: 0.10, emoji: "👀" },
        { label: "Частенько (15%)", value: 0.15, emoji: "⚠️" },
        { label: "Это проблема (25%+)", value: 0.25, emoji: "😱" },
      ]
    },
    {
      id: 'systemCost',
      question: "Где ведете запись сейчас?",
      hint: "Сравним расходы на CRM. В Avonro платеж разовый.",
      options: [
        { label: "Блокнот / Excel (0 ₽)", value: 0, emoji: "📓" },
        { label: "YCLIENTS (~2400 ₽)", value: 2400, emoji: "📊" },
        { label: "DIKIDI (~1000 ₽)", value: 1000, emoji: "📱" },
        { label: "Другая CRM (~1500 ₽)", value: 1500, emoji: "⚙️" },
      ]
    }
  ];

  const handleSelect = (value: number) => {
    const currentKey = questions[step].id;
    setAnswers(prev => ({ ...prev, [currentKey]: value }));
    setTimeout(() => setStep(prev => prev + 1), 300);
  };

  const calculateResult = () => {
    const monthlyClients = answers.clients * 4;
    const lostClients = Math.round(monthlyClients * answers.rate);
    const moneyLost = lostClients * answers.check;
    const timeLostHours = Math.round((monthlyClients * 15) / 60); 
    
    const AVONRO_PRICE = 20000;
    const monthlySavings = moneyLost + answers.systemCost;
    const effectiveSavings = monthlySavings > 0 ? monthlySavings : 1500;
    const paybackDays = Math.ceil((AVONRO_PRICE / effectiveSavings) * 30);
    
    let paybackText = "";
    if (paybackDays <= 30) {
        paybackText = `${paybackDays} дн.`;
    } else {
        const months = (paybackDays / 30).toFixed(1);
        paybackText = `${months} мес.`;
    }

    return { moneyLost, timeLostHours, lostClients, paybackText };
  };

  const result = calculateResult();

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* --- BLOCK 1: PAIN POINT CARDS (Now at the top) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-[2.5rem] border-2 ${card.bg} shadow-sm group hover:shadow-xl transition-all duration-500`}
            >
              <div className="mb-6 bg-slate-50 w-16 h-16 rounded-[1.25rem] flex items-center justify-center group-hover:bg-primary-50 group-hover:scale-110 transition-all duration-500">
                {card.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{card.title}</h3>
              <p className="text-slate-500 mb-8 text-sm leading-relaxed">{card.description}</p>
              <div className="pt-6 border-t border-slate-100">
                <p className="font-black text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wide">
                   <Star size={16} className="text-amber-500 fill-current" />
                   {card.stat}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- BLOCK 2: CALCULATOR HEADER & CONTENT --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Бьюти-аналитика</span>
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 tracking-tight">Хватит терять прибыль</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Узнайте, сколько ваш «Автопилот» сэкономит вам уже в первый месяц.</p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#0f111a] rounded-[3rem] p-4 sm:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-accent-500 to-indigo-600"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary-600/10 blur-[150px] rounded-full pointer-events-none"></div>

            <AnimatePresence mode="wait">
              {step < questions.length ? (
                <motion.div 
                  key="question"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center min-h-[400px]"
                >
                  <div className="lg:w-[35%] w-full flex flex-col items-center text-center lg:text-left lg:items-start lg:border-r lg:border-white/5 lg:pr-12">
                     <div className="relative mb-8 group">
                        <div className="absolute inset-0 bg-primary-500/30 blur-2xl rounded-full group-hover:bg-primary-500/50 transition-all duration-500"></div>
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[2rem] bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white relative z-10 shadow-2xl overflow-hidden">
                           <Sparkles size={48} className="animate-pulse" />
                           <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-10 h-10 rounded-full border-4 border-[#0f111a] flex items-center justify-center z-20 shadow-lg">
                           <Zap size={18} className="text-white fill-current" />
                        </div>
                     </div>
                     
                     <div className="space-y-4">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative">
                           <p className="text-sm font-medium text-slate-400 italic leading-relaxed">
                             "{questions[step].hint}"
                           </p>
                        </div>
                        
                        <div className="pt-4 w-full">
                           <div className="flex justify-between text-[10px] uppercase font-black text-white/30 tracking-widest mb-3">
                              <span>Анализ данных</span>
                              <span className="text-primary-400">{Math.round(((step + 1) / questions.length) * 100)}%</span>
                           </div>
                           <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                                className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full"
                              />
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="lg:w-[65%] w-full">
                     <div className="mb-10">
                        <span className="text-primary-500 font-black text-xs uppercase tracking-[0.3em] mb-3 block">Вопрос 0{step + 1}</span>
                        <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1]">
                           {questions[step].question}
                        </h3>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {questions[step].options.map((opt, i) => (
                           <motion.button
                             key={i}
                             initial={{ opacity: 0, x: 20 }}
                             animate={{ opacity: 1, x: 0 }}
                             transition={{ delay: i * 0.1 }}
                             onClick={() => handleSelect(opt.value)}
                             className="group relative p-6 rounded-3xl border border-white/5 bg-white/[0.03] text-left transition-all duration-300 hover:bg-white/[0.08] hover:border-primary-500/50 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] active:scale-[0.97] flex items-center gap-5 overflow-hidden"
                           >
                              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-indigo-500/5 transition-all"></div>
                              <span className="text-3xl grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">{opt.emoji}</span>
                              <div className="flex-1">
                                 <span className="font-bold text-lg text-slate-300 group-hover:text-white transition-colors">{opt.label}</span>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                                 <ArrowRight size={18} className="text-primary-500" />
                              </div>
                           </motion.button>
                        ))}
                     </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full text-center relative py-8"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary-600/20 blur-[100px] rounded-full pointer-events-none"></div>
                  
                  <div className="inline-flex items-center gap-3 bg-primary-500/10 text-primary-400 px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-10 border border-primary-500/20 shadow-lg shadow-primary-500/5">
                     <Trophy size={16} className="fill-current" />
                     Ваш персональный план окупаемости
                  </div>
                  
                  <h3 className="text-4xl sm:text-7xl font-black text-white mb-6 tracking-tight leading-[1.05]">
                    Вы теряете <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-indigo-400">
                      {result.moneyLost.toLocaleString()} ₽ в месяц
                    </span>
                  </h3>
                  <p className="text-slate-500 text-lg sm:text-xl mb-16 font-medium max-w-2xl mx-auto">Эта сумма вернется в ваш бюджет сразу после внедрения системы Автопилот.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                     <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-400 mx-auto mb-5 group-hover:scale-110 transition-transform">
                          <DollarSign size={24} />
                        </div>
                        <div className="text-3xl font-black text-white mb-1">
                          {result.moneyLost * 12 > 1000000 ? `${(result.moneyLost * 12 / 1000000).toFixed(1)}М` : `${(result.moneyLost * 12 / 1000).toFixed(0)}К`} ₽
                        </div>
                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Доход за год</div>
                     </div>

                     <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mx-auto mb-5 group-hover:scale-110 transition-transform">
                          <Clock size={24} />
                        </div>
                        <div className="text-3xl font-black text-white mb-1">{result.timeLostHours} ч</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Свободное время</div>
                     </div>

                     <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400 mx-auto mb-5 group-hover:scale-110 transition-transform">
                          <UserX size={24} />
                        </div>
                        <div className="text-3xl font-black text-white mb-1">{result.lostClients} чел</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Вернутся к вам</div>
                     </div>

                     <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-emerald-500/30 transform hover:scale-[1.02] transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white mx-auto mb-5">
                          <TrendingUp size={24} />
                        </div>
                        <div className="text-3xl font-black mb-1">{result.paybackText}</div>
                        <div className="text-[10px] text-emerald-100 uppercase font-black tracking-widest">Окупаемость</div>
                     </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                     <motion.button 
                       whileHover={{ x: -5 }}
                       onClick={() => setStep(0)}
                       className="flex items-center gap-2 text-slate-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-colors py-4 px-6"
                     >
                        <RefreshCcw size={16} />
                        Пересчитать
                     </motion.button>
                     
                     <Link to="/connect" className="px-12 py-5 bg-white text-[#0f111a] font-black text-sm uppercase tracking-widest rounded-2xl transition-all shadow-[0_20px_50px_rgba(255,255,255,0.15)] hover:shadow-[0_25px_60px_rgba(255,255,255,0.25)] hover:-translate-y-1 active:scale-95 flex items-center gap-3">
                        Пробовать бесплатно
                        <ArrowRight size={20} className="text-primary-600" />
                     </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;