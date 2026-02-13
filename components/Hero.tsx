import React from 'react';
import { ArrowRight, Zap, CheckCircle, ShieldCheck, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const beautyServices = [
    "Маникюр", "Ресницы", "Брови", "Волосы", "Косметология", "Массаж", "Тату"
  ];

  const heroImageUrl = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1200";

  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-48 overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-accent-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-bold mb-8 border border-primary-100">
              < Zap size={16} className="fill-current" />
              <span>Автопилот для всех бьюти-направлений</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Устали терять <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                30 000 ₽ в месяц
              </span> <br />
              на неявках?
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Ваш персональный ассистент Avonro сам запишет клиента, напомнит о визите и заполнит «окно», если кто-то отменился. Работайте, пока бот делает остальное.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-10">
              <span className="text-slate-900 font-bold text-sm mr-2 py-1">Подходит для:</span>
              {beautyServices.map((service, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold border border-slate-200 hover:bg-white hover:border-primary-300 hover:text-primary-600 transition-all cursor-default">
                  {service}
                </span>
              ))}
              <span className="text-slate-400 font-bold text-sm py-1 ml-1">и других</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/connect" className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-primary-500/25 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2">
                Пробовать бесплатно
                <ArrowRight size={20} />
              </Link>
              <Link to="/demo" className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded-2xl transition-all border border-slate-200 shadow-sm flex items-center justify-center gap-2 hover:-translate-y-1 active:scale-95">
                Посмотреть демо
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                <CheckCircle className="text-emerald-500 w-5 h-5" />
                <span>Без абонентской платы</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                <ShieldCheck className="text-primary-500 w-5 h-5" />
                <span>Настройка под ключ</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-100 aspect-[4/3] lg:aspect-square">
              <div className="w-full h-full relative">
                <img 
                  src={heroImageUrl} 
                  alt="Beauty Professional Master" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 z-20">
                  <div className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full shadow-lg border border-white/20 flex items-center gap-2">
                    <Sparkles size={14} className="text-primary-600" />
                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest">
                      Твой успех в бьюти
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            <motion.div 
              initial={{ y: 0 }}
              animate={{ y: [0, -12, 0] }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-50 z-20 max-w-[260px]"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <Star className="text-emerald-500 w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Окупаемость</p>
                  <p className="text-2xl font-black text-slate-900 leading-none">~ 14 дней</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                В среднем мастера <br /> 
                возвращают <span className="text-slate-900 font-bold">20 000 ₽</span> <br /> 
                упущенной выгоды <br /> 
                уже в первый месяц.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;