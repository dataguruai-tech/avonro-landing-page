import React, { useState } from 'react';
import { ChevronDown, Plus, Minus, MessageCircle, HelpCircle, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 rounded-[2rem] border transition-all duration-300 ${isOpen ? 'bg-white border-primary-200 shadow-xl shadow-primary-500/5' : 'bg-slate-50 border-slate-100 hover:border-slate-200'}`}>
      <button
        onClick={onClick}
        className="w-full px-8 py-6 text-left flex justify-between items-center gap-4 focus:outline-none"
      >
        <span className={`font-black text-sm sm:text-base tracking-tight transition-colors ${isOpen ? 'text-primary-600' : 'text-slate-900'}`}>
          {question}
        </span>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-primary-600 text-white rotate-180' : 'bg-slate-200 text-slate-500'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Как быстро происходит настройка системы?",
      a: "Обычно запуск занимает от 24 до 48 часов. Мы сами создаем ваш сайт, настраиваем логику бота в Telegram и подключаем уведомления. Вам нужно только предоставить прайс и график работы."
    },
    {
      q: "В чем главное отличие от YCLIENTS или DIKIDI?",
      a: "Главное отличие — в модели владения. С Avonro вы платите 20 000 ₽ один раз и система остается вашей навсегда. Вы не платите ежемесячную аренду и не переплачиваете за каждое SMS-уведомление (у нас они бесплатные через Telegram/WhatsApp)."
    },
    {
      q: "Нужно ли мне покупать домен или хостинг?",
      a: "Нет, всё необходимое уже включено в стоимость. Мы предоставляем надежный хостинг и технический адрес для вашего сайта. Если вы захотите подключить свой уникальный домен (например, name.ru), мы поможем сделать это бесплатно."
    },
    {
      q: "Как я буду видеть записи клиентов?",
      a: "У вас будет личный кабинет мастера, доступный с любого устройства. Как только клиент записывается через сайт или бота, вы мгновенно получаете уведомление в Telegram, а слот в календаре бронируется автоматически."
    },
    {
      q: "Можно ли подключить сотрудников студии?",
      a: "Да, система поддерживает работу нескольких мастеров. Вы сможете видеть общую загрузку студии и раздельные графики для каждого специалиста. Это входит в единую стоимость."
    },
    {
      q: "Что если клиент захочет отменить или перенести запись?",
      a: "Бот сам предложит клиенту варианты переноса или отмены. Если запись отменяется, система мгновенно открывает это время на сайте и в боте для других клиентов, а вам приходит уведомление."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Декоративные элементы */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] bg-primary-50 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[300px] h-[300px] bg-accent-50 rounded-full blur-[80px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-xl"
          >
            <HelpCircle size={12} className="text-primary-400" />
            База знаний
          </motion.div>
          
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            Ответы на <span className="text-primary-600">важные вопросы</span>
          </h2>
          
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Всё, что вам нужно знать о переходе на автопилот и автоматизации вашего бизнеса.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, idx) => (
            <FAQItem 
              key={idx}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>

        {/* Блок "Остались вопросы?" */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-8 sm:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 flex-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black mb-4 tracking-tight">Всё еще сомневаетесь?</h3>
            <p className="text-slate-400 font-medium text-sm sm:text-base max-w-md">
              Напишите нам в Telegram. Мы разберем именно вашу ситуацию и покажем, как система будет работать для вашего города.
            </p>
          </div>

          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <a 
              href="https://t.me/dataguru_ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-500 hover:text-white transition-all shadow-xl shadow-white/5 group active:scale-95"
            >
              <MessageCircle size={20} className="text-primary-500 group-hover:text-white transition-colors" />
              Задать вопрос
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Дополнительные преимущества мелким шрифтом */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 opacity-40">
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <ShieldCheck size={18} className="text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Безопасность данных</span>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <Zap size={18} className="text-primary-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Мгновенный отклик</span>
          </div>
          <div className="flex items-center gap-3 justify-center sm:justify-end">
            <ShieldCheck size={18} className="text-accent-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Пожизненная поддержка</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;