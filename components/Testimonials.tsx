import React from 'react';
import { Star, Quote, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Testimonial {
  name: string;
  role: string;
  city: string;
  text: string;
  rating: number;
  image: string;
}

const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      name: "Марина Лазарева",
      role: "Lash-мейкер",
      city: "Москва",
      text: "Раньше я тратила час в день на переписки. Сейчас я просто кидаю ссылку, и клиент записывается сам. Это свобода!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Алина Ким",
      role: "Маникюр на дому",
      city: "Новосибирск",
      text: "За последний месяц у меня 0 неявок — это рекорд за 3 года работы. Бот сам всех предупреждает.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Елена Драгомирова",
      role: "Брови и макияж",
      city: "Краснодар",
      text: "Настройка заняла один день, ребята из поддержки всё сделали за меня. Очень удобно и просто.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Ольга Вереск",
      role: "Парикмахер-стилист",
      city: "Санкт-Петербург",
      text: "Сайт-визитка выглядит очень дорого. Клиенты думают, что у меня целая команда работает над маркетингом.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Светлана Титова",
      role: "Косметолог",
      city: "Казань",
      text: "Автоматическое заполнение окон — это киллер-фича! Окна закрываются за 10 минут без моего участия.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Екатерина Мир",
      role: "Мастер массажа",
      city: "Сочи",
      text: "Возвращаемость выросла в разы. С Avonro мои клиенты наконец-то почувствовали настоящий VIP-сервис.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Анастасия Голд",
      role: "Перманент",
      city: "Екатеринбург",
      text: "Бот окупил себя за 2 недели. Я перестала терять людей, которые просто «спрашивают и уходят».",
      rating: 5,
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Татьяна Русь",
      role: "Студия депиляции",
      city: "Владивосток",
      text: "У меня две сотрудницы, и Avonro отлично справляется с общим графиком. Вижу всю картину в телефоне.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Кристина Лав",
      role: "Топ-стилист",
      city: "Калининград",
      text: "Директ больше не завален вопросами про цены. Все ответы — на моем новом стильном сайте.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Юлия Громова",
      role: "Визажист",
      city: "Воронеж",
      text: "Система сама напоминает клиентам о записи. Мое время наконец-то принадлежит только мне и работе.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Ирина Власова",
      role: "Кератин / Ботокс",
      city: "Самара",
      text: "Лучшая инвестиция в бизнес. Никаких абонентских плат, все настроили под ключ за копейки.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    }
  ];

  // Дублируем список для плавного бесконечного цикла
  const fullList = [...reviews, ...reviews, ...reviews];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-black uppercase tracking-widest mb-6 border border-emerald-100"
          >
            <CheckCircle2 size={14} />
            Доверие по всей России
          </motion.div>
          
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            Мастера со всей России <br />
            <span className="text-primary-600">уже экономят</span>
          </h2>
          
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Сотни бьюти-мастеров от Калининграда до Владивостока уже перешли на автопилот и освободили свое время.
          </p>
        </div>
      </div>

      {/* Бесконечный слайдер в одну линию */}
      <div className="relative flex overflow-hidden py-10 select-none group">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-33.33%" }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-6 shrink-0 group-hover:[animation-play-state:paused]"
        >
          {fullList.map((review, idx) => (
            <TestimonialCard key={idx} review={review} />
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-slate-900 rounded-[3rem] p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-indigo-500"></div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-center justify-around gap-12">
            <div>
              <div className="text-4xl sm:text-5xl font-black text-white mb-2">500+</div>
              <div className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">отзывов на сайте</div>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute left-[-20%] top-1/2 -translate-y-1/2 w-px h-16 bg-white/10"></div>
              <div className="text-4xl sm:text-5xl font-black text-emerald-400 mb-2">28 400 ₽</div>
              <div className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">Средняя экономия в мес.</div>
              <div className="hidden md:block absolute right-[-20%] top-1/2 -translate-y-1/2 w-px h-16 bg-white/10"></div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black text-primary-400 mb-2">12 000</div>
              <div className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">Записей через бота</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Компонент карточки отзыва
const TestimonialCard: React.FC<{ review: Testimonial }> = ({ review }) => (
  <div className="w-[320px] sm:w-[400px] shrink-0 bg-slate-50/50 p-6 sm:p-8 rounded-[2rem] border border-slate-100 relative hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group">
    <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200 group-hover:text-primary-100 transition-colors" />
    
    <div className="flex items-center gap-4 mb-6">
      <div className="relative">
        <div className="absolute inset-0 bg-primary-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity"></div>
        <img 
          src={review.image} 
          alt={review.name} 
          className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-lg relative z-10"
        />
      </div>
      <div>
        <h4 className="font-black text-slate-900 tracking-tight leading-none mb-1.5 text-sm sm:text-base">{review.name}</h4>
        <div className="flex flex-col gap-0.5">
          <p className="text-[9px] text-primary-600 font-black uppercase tracking-wider">{review.role}</p>
          <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
            <MapPin size={8} className="text-slate-300" />
            {review.city}
          </div>
        </div>
      </div>
    </div>

    <div className="flex gap-0.5 mb-4">
      {[...Array(review.rating)].map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />
      ))}
    </div>

    <p className="text-slate-600 leading-relaxed font-medium italic text-sm">
      "{review.text}"
    </p>
  </div>
);

export default Testimonials;