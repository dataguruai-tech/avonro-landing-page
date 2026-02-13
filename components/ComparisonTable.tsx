import React from 'react';
import { Check, X, ShieldCheck, Zap, ArrowRight, Gem, CreditCard, Bell, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ComparisonTable: React.FC = () => {
  const rows = [
    {
      label: "Владение",
      icon: <Gem size={16} />,
      yc: "Вечная аренда",
      dk: "Аренда функций",
      av: "Ваша собственность",
      winner: true
    },
    {
      label: "Расходы в год",
      icon: <CreditCard size={16} />,
      yc: "от 12 000 ₽",
      dk: "от 6 000 ₽",
      av: "0 ₽ (оплата 1 раз)",
      winner: true
    },
    {
      label: "Уведомления",
      icon: <Bell size={16} />,
      yc: "Платно (пакеты)",
      dk: "Платно (SMS)",
      av: "Бесплатно всегда",
      winner: true
    },
    {
      label: "Клиентский путь",
      icon: <Star size={16} />,
      yc: "Типовой шаблон",
      dk: "Общий каталог",
      av: "Премиум-бренд",
      winner: true
    },
    {
      label: "Окупаемость",
      icon: <TrendingUp size={16} />,
      yc: "Никогда",
      dk: "Медленно",
      av: "за 14 дней",
      winner: true
    }
  ];

  return (
    <div className="py-16 bg-[#050608] relative overflow-hidden">
      {/* Мягкий фоновый свет */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            <Zap size={12} className="text-primary-500" />
            Ваши деньги должны работать на вас
          </motion.div>
          
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Почему не <span className="text-slate-500">YCLIENTS или DIKIDI?</span>
          </h2>
        </div>

        {/* Компактная матрица */}
        <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-[2rem] overflow-hidden">
          {/* Header */}
          <div className="hidden md:grid grid-cols-12 border-b border-white/5 bg-white/[0.02]">
            <div className="col-span-4 p-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Параметр</div>
            <div className="col-span-2 p-5 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest">YCLIENTS</div>
            <div className="col-span-2 p-5 text-center text-[10px] font-black text-slate-500 uppercase tracking-widest">DIKIDI</div>
            <div className="col-span-4 p-5 text-center text-[10px] font-black text-primary-400 uppercase tracking-widest">AVONRO АВТОПИЛОТ</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/5">
            {rows.map((row, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-12 items-center group hover:bg-white/[0.01] transition-colors"
              >
                {/* Моб. заголовок + иконка */}
                <div className="col-span-4 p-4 md:p-5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-primary-400 transition-colors">
                    {row.icon}
                  </div>
                  <span className="text-sm font-bold text-slate-300">{row.label}</span>
                </div>

                {/* YC */}
                <div className="col-span-2 p-3 md:p-5 text-center border-t md:border-t-0 md:border-l border-white/5">
                  <div className="md:hidden text-[9px] font-black text-slate-600 uppercase mb-1">YCLIENTS</div>
                  <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                    <X size={12} className="text-rose-500/30" />
                    {row.yc}
                  </div>
                </div>

                {/* DK */}
                <div className="col-span-2 p-3 md:p-5 text-center border-t md:border-t-0 md:border-l border-white/5">
                  <div className="md:hidden text-[9px] font-black text-slate-600 uppercase mb-1">DIKIDI</div>
                  <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                    <X size={12} className="text-rose-500/30" />
                    {row.dk}
                  </div>
                </div>

                {/* AVONRO (Winner) */}
                <div className="col-span-4 p-5 md:p-5 text-center border-t md:border-t-0 md:border-l border-white/5 bg-primary-500/[0.02] relative">
                  <div className="md:hidden text-[9px] font-black text-primary-500 uppercase mb-1">AVONRO</div>
                  <div className="flex items-center justify-center gap-2">
                    <Check size={16} className="text-emerald-500" />
                    <span className="text-sm font-black text-white">{row.av}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Компактный CTA подвал */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-6 bg-white/[0.03] border border-white/5 rounded-3xl">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">Инвестируйте в свой бизнес один раз</p>
              <p className="text-[11px] text-slate-500 font-medium">Без скрытых комиссий и ежемесячных платежей</p>
            </div>
          </div>
          
          <Link 
            to="/connect" 
            className="w-full md:w-auto px-8 py-3.5 bg-white text-slate-950 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary-500 hover:text-white transition-all flex items-center justify-center gap-2 group shadow-lg shadow-white/5"
          >
            Пробовать бесплатно
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
