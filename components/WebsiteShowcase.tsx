import React from 'react';
import { Monitor, MessageSquare, Zap, Star, Sparkles, Award, Send, Moon, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const WebsiteShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-bold mb-6 border border-primary-100 shadow-sm"
          >
            <Star className="w-4 h-4 fill-current" />
            Входит в стоимость 20 000 ₽
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl sm:text-6xl font-extrabold mb-6 text-slate-900 tracking-tight"
          >
            Ваш личный сайт-визитка
          </motion.h2>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed">
            Стильный Landing Page премиум-класса, который продает ваши услуги, пока вы заняты творчеством.
          </p>
        </div>

        <div className="flex flex-col xl:flex-row items-center gap-16">
          
          {/* Feature List (Left) */}
          <div className="flex-1 space-y-10 order-2 xl:order-1 max-w-xl">
             {[
               { 
                 icon: <Monitor className="w-6 h-6 text-indigo-600" />, 
                 title: "Премиальный дизайн", 
                 desc: "Адаптирован под Retina-дисплеи. Тёмная эстетика подчёркивает статусность и качество ваших работ." 
               },
               { 
                 icon: <MessageSquare className="w-6 h-6 text-pink-600" />, 
                 title: "Конверсия в запись", 
                 desc: "Умные кнопки и анимированные элементы ведут клиента к записи в Telegram или через встроенный виджет." 
               },
               { 
                 icon: <Zap className="w-6 h-6 text-amber-500" />, 
                 title: "Готовый бренд", 
                 desc: "Сайт включает портфолио, отзывы и карту. Всё настроено под ваш фирменный стиль." 
               }
             ].map((feature, idx) => (
                <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.15 }}
                   className="flex gap-6 group items-start"
                >
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:scale-110 transition-transform">
                       {feature.icon}
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold mb-2 text-slate-900">{feature.title}</h3>
                       <p className="text-slate-600 text-base leading-relaxed">{feature.desc}</p>
                    </div>
                </motion.div>
             ))}
          </div>

          {/* Browser Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full order-1 xl:order-2 relative"
          >
             <div className="bg-[#0f111a] rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] border border-white/10 relative z-10">
                {/* Browser Toolbar */}
                <div className="bg-[#1a1d29] px-6 py-4 flex items-center justify-between border-b border-white/5">
                   <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                   </div>
                   <div className="bg-[#0f111a] px-5 py-1.5 rounded-full border border-white/5 text-[10px] text-white/30 font-medium w-1/2 text-center">
                      avonro.site/beauty-studio
                   </div>
                   <div className="w-8"></div>
                </div>

                {/* Internal Website Content */}
                <div className="relative bg-[#0f111a] min-h-[550px] overflow-hidden p-6 sm:p-10">
                   {/* Background Glow */}
                   <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent-500/10 blur-[120px] rounded-full"></div>
                   
                   {/* Navigation Header */}
                   <div className="flex items-center justify-between mb-16 relative z-10">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
                            <Sparkles size={14} className="text-white" />
                         </div>
                         <span className="text-white font-bold text-sm">Beauty Studio</span>
                      </div>
                      <div className="hidden md:flex items-center gap-6 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                         <span className="text-white/80">Главная</span>
                         <span>Услуги</span>
                         <span>Портфолио</span>
                         <span>Отзывы</span>
                         <span>Контакты</span>
                      </div>
                      <div className="flex items-center gap-4">
                         <Moon size={14} className="text-white/50" />
                         <div className="bg-[#e899d4] px-4 py-1.5 rounded-full text-[10px] font-bold text-slate-900 shadow-md cursor-pointer">
                            Записаться
                         </div>
                      </div>
                   </div>

                   {/* Hero Content */}
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
                      <div>
                         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-[9px] font-bold mb-6">
                            <Sparkles size={10} className="text-purple-400" />
                            PREMIUM BEAUTY MASTER
                         </div>
                         <h3 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
                            Преображение,<br /> которое вы <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e899d4] to-[#d685c1]">
                               заслуживаете
                            </span>
                         </h3>
                         <p className="text-white/40 text-xs mb-8 max-w-sm leading-relaxed">
                            Профессиональный маникюр, брови и уход за кожей — доступно мастерам по всей России
                         </p>

                         <div className="flex flex-wrap gap-2 mb-10">
                            <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-1.5">
                               <Star size={12} className="text-yellow-500 fill-current" />
                               <span className="text-[10px] font-bold text-white">4.9 <span className="text-white/30 font-normal">(127)</span></span>
                            </div>
                            <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-1.5">
                               <Award size={12} className="text-accent-400" />
                               <span className="text-[10px] font-bold text-white">5 лет <span className="text-white/30 font-normal">опыта</span></span>
                            </div>
                         </div>

                         <div className="flex gap-3">
                            <div className="bg-[#e899d4] px-6 py-3 rounded-full text-[11px] font-bold text-slate-900 shadow-xl shadow-pink-500/20 cursor-pointer">
                               Записаться онлайн
                            </div>
                            <div className="border border-white/20 px-6 py-3 rounded-full text-[11px] font-bold text-white flex items-center gap-2 cursor-pointer">
                               <Send size={14} className="text-white/40" />
                               Telegram
                            </div>
                         </div>
                      </div>

                      {/* Showcase Image - Updated to a reliable premium Unsplash photo */}
                      <div className="relative">
                         <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl relative border border-white/5"
                         >
                            <img 
                               src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=1000" 
                               alt="Premium Beauty Master Work" 
                               className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            
                            {/* Overlay Badges */}
                            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-[8px] font-bold text-white border border-white/10 flex items-center gap-1.5">
                               <Sparkles size={10} className="text-yellow-400" />
                               2000+ клиентов
                            </div>
                            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-[8px] font-bold text-white border border-white/10 flex items-center gap-1.5">
                               <Zap size={10} className="text-accent-400" />
                               Запись за 2 минуты
                            </div>

                            {/* Floating Assistant Chat Widget */}
                            <div className="absolute bottom-10 right-6 z-20 flex flex-col items-end gap-3 pointer-events-none">
                                <div className="bg-white rounded-2xl p-4 shadow-2xl max-w-[170px] animate-pop pointer-events-auto">
                                   <p className="text-[11px] text-slate-600 leading-snug">
                                      Здравствуйте! Я помощник Елены.<br />
                                      <span className="text-[#e11d48] font-extrabold">Записать вас?</span>
                                   </p>
                                </div>
                                <div className="w-14 h-14 rounded-full bg-[#e899d4] shadow-2xl flex items-center justify-center text-slate-900 relative pointer-events-auto cursor-pointer">
                                   <MessageSquare size={24} fill="currentColor" />
                                   <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                                </div>
                            </div>
                         </motion.div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Background glow behind browser */}
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-100 blur-[100px] rounded-full opacity-50"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WebsiteShowcase;