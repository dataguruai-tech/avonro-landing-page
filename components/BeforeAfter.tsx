import React from 'react';
import { Check, X } from 'lucide-react';

const BeforeAfter: React.FC = () => {
  const rows = [
    { label: "Подтверждение записей", bad: "Ручные звонки и переписки", good: "Автопилот звонит сам" },
    { label: "Расписание", bad: "Пустые окна из-за неявок", good: "Заполнено на 95%+" },
    { label: "Финансы", bad: "Потеря 20-30 тыс. ₽/мес", good: "Возврат 20+ тыс. ₽/мес" },
    { label: "Оплата сервиса", bad: "Ежемесячная подписка", good: "Разовый платеж (навсегда)" },
    { label: "Состояние", bad: "Стресс и «секретарша»", good: "Спокойствие и творчество" },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 mb-12">
          Почувствуйте разницу
        </h2>
        
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200 flex flex-col md:flex-row">
           {/* Bad Column */}
           <div className="flex-1 bg-slate-50 p-8">
              <div className="text-center mb-8">
                 <div className="inline-block p-3 rounded-full bg-slate-200 text-slate-500 mb-3">
                    <X size={32} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-700">Без Avonro</h3>
              </div>
              <ul className="space-y-6">
                 {rows.map((row, idx) => (
                    <li key={idx} className="flex gap-4 items-start opacity-70">
                       <X className="w-5 h-5 text-alert-500 shrink-0 mt-0.5" />
                       <div>
                          <p className="text-xs text-slate-400 font-bold uppercase">{row.label}</p>
                          <p className="text-slate-700 font-medium">{row.bad}</p>
                       </div>
                    </li>
                 ))}
              </ul>
           </div>

           {/* Good Column */}
           <div className="flex-1 bg-white p-8 relative">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary-500 to-growth-500"></div>
              <div className="text-center mb-8">
                 <div className="inline-block p-3 rounded-full bg-growth-100 text-growth-600 mb-3">
                    <Check size={32} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900">С Avonro</h3>
              </div>
              <ul className="space-y-6">
                 {rows.map((row, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                       <Check className="w-5 h-5 text-growth-600 shrink-0 mt-0.5" />
                       <div>
                          <p className="text-xs text-primary-200 font-bold uppercase hidden">{row.label}</p>
                          <p className="text-slate-900 font-bold text-lg leading-tight">{row.good}</p>
                       </div>
                    </li>
                 ))}
              </ul>
           </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;