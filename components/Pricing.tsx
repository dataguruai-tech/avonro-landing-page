import React from 'react';
import { Check, Star, ShieldCheck, Zap, ArrowRight, Gem, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
  const features = [
    { title: "Премиальный Landing Page", value: "15 000 ₽", included: true },
    { title: "Умный AI-бот в Telegram", value: "20 000 ₽", included: true },
    { title: "Система CRM и Календарь", value: "10 000 ₽", included: true },
    { title: "Безлимитные уведомления", value: "Бесценно", included: true },
    { title: "Настройка 'Под ключ'", value: "5 000 ₽", included: true },
    { title: "Техподдержка 24/7", value: "Включено", included: true },
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-primary-50 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[400px] h-[400px] bg-accent-50 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-xl">
            <Gem size={12} className="text-primary-400" />
            Честная модель владения
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            Инвестируйте в свой бизнес, <br />
            <span className="text-primary-600">а не арендуйте софт</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Пока другие ежемесячно платят YCLIENTS и DIKIDI, вы вкладываете один раз и забираете систему в вечную собственность.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-stretch gap-8">
          
          {/* Left Side: Value Breakdown */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 bg-slate-50/50 rounded-[3rem] p-8 sm:p-10 border border-slate-100"
          >
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <Zap size={24} className="text-primary-600 fill-current" />
              Что вы получаете на самом деле:
            </h3>
            
            <div className="space-y-5">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span className="text-slate-600 font-bold text-sm sm:text-base">{feature.title}</span>
                  </div>
                  <span className="text-slate-300 font-black text-[10px] uppercase tracking-widest">{feature.value}</span>
                </div>
              ))}
              <div className="pt-6 border-t border-slate-200 mt-6 flex justify-between items-center">
                <span className="text-slate-400 font-bold text-sm">Общая ценность комплекта:</span>
                <span className="text-slate-400 font-black text-sm line-through">~ 50 000 ₽</span>
              </div>
            </div>

            <div className="mt-10 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm mb-1 uppercase tracking-tight">Гарантия окупаемости</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Если система не принесет вам ни одной записи за первый месяц — мы вернем 100% стоимости. Мы уверены в результате.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: The Price Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="lg:w-[420px] bg-slate-900 rounded-[3rem] p-8 sm:p-12 text-white shadow-[0_40px_100px_-15px_rgba(0,0,0,0.3)] border border-white/10 relative flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500"></div>
            <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-primary-600/20 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 mb-10">
              <div className="flex items-center gap-2 text-primary-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
                <Star size={12} className="fill-current" />
                Special Offer
              </div>
              <h3 className="text-3xl font-black mb-2 tracking-tight">Тариф "Автопилот"</h3>
              <p className="text-slate-400 text-xs font-bold leading-relaxed">
                Тариф один. Переплат нет. <br />
                Всё включено в одну стоимость.
              </p>
            </div>

            <div className="relative z-10 mb-12">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-5xl sm:text-6xl font-black tracking-tighter">20 000</span>
                <span className="text-3xl font-black text-primary-400">₽</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-2 text-[10px] text-white font-black uppercase tracking-[0.2em] bg-white/10 w-fit px-3 py-1 rounded-full border border-white/5">
                  Разовый платеж
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.1em]">Никаких абонентских плат навсегда</span>
              </div>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white/5 border border-white/5 p-4 rounded-2xl group hover:bg-white/10 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 group-hover:scale-110 transition-transform">
                    <HeartHandshake size={18} />
                  </div>
                  <span className="text-xs font-bold text-slate-300">Интеграция с Instagram в подарок</span>
                </div>
              </div>

              <div className="space-y-4">
                <Link to="/connect" className="w-full py-5 bg-white text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-500 hover:text-white transition-all shadow-xl shadow-white/5 flex items-center justify-center gap-3 group active:scale-95">
                  Начать зарабатывать
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  Бронируйте сейчас — место в очереди на октябрь ограничено
                </p>
              </div>
            </div>
          </motion.div>

        </div>
        
        {/* Compact Footer for Pricing */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-50">
           <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Безопасная оплата</span>
           </div>
           <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
              <div className="w-2 h-2 rounded-full bg-primary-500"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Лицензия навсегда</span>
           </div>
           <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
              <div className="w-2 h-2 rounded-full bg-accent-500"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Без скрытых подписок</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;