import React, { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LossCalculator: React.FC = () => {
  const [appointments, setAppointments] = useState(15);
  const [noShows, setNoShows] = useState(3);
  const AVG_CHECK = 2000; // Average check in RUB

  const monthlyLoss = noShows * AVG_CHECK * 4;
  const yearlyLoss = monthlyLoss * 12;

  return (
    <section id="calculator" className="py-16 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-slate-900 p-6 sm:p-8 text-center">
             <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Калькулятор упущенной выгоды</h2>
             <p className="text-slate-400">Проверьте, сколько денег вы теряете прямо сейчас</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Controls */}
            <div className="p-6 sm:p-10 space-y-10 bg-white">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="font-bold text-slate-700">Записей в неделю</label>
                  <span className="text-xl font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-lg">{appointments}</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="50" 
                  value={appointments} 
                  onChange={(e) => setAppointments(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>5</span>
                  <span>50+</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="font-bold text-slate-700">Сколько клиентов не доходят?</label>
                  <span className="text-xl font-bold text-alert-500 bg-alert-50 px-3 py-1 rounded-lg">{noShows}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={noShows} 
                  onChange={(e) => setNoShows(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-alert-500"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>0</span>
                  <span>10 (кошмар)</span>
                </div>
                <p className="text-xs text-slate-500 mt-4 italic">* При среднем чеке {AVG_CHECK} ₽</p>
              </div>
            </div>

            {/* Result */}
            <div className="bg-slate-50 p-6 sm:p-10 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100">
               <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 text-alert-600 bg-alert-100 px-3 py-1 rounded-full text-xs font-bold mb-4 animate-pulse">
                     <AlertTriangle size={14} />
                     ВЫ ТЕРЯЕТЕ
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-slate-900 mb-2">
                    {monthlyLoss.toLocaleString()} ₽
                  </div>
                  <p className="text-slate-500 font-medium">каждый месяц</p>
               </div>

               <div className="bg-white p-4 rounded-xl border border-growth-200 shadow-sm mb-6">
                  <p className="text-sm text-slate-600 text-center mb-1">Avonro может вернуть вам:</p>
                  <p className="text-2xl font-bold text-growth-600 text-center">+{yearlyLoss.toLocaleString()} ₽ / год</p>
               </div>

               <Link to="/connect" className="w-full flex items-center justify-center gap-2 bg-growth-500 hover:bg-growth-600 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-growth-500/30 hover:-translate-y-1">
                  Забронировать демо
                  <ArrowRight size={20} />
               </Link>
               <p className="text-center text-xs text-slate-400 mt-3">Остановить потери сегодня</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LossCalculator;