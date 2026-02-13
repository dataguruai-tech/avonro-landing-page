import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, X, ChevronRight, MessageSquare, TrendingUp, AlertCircle, ChevronDown, Sparkles, Filter, Database, Calendar } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: React.ReactNode;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  const articles: Article[] = [
    {
      id: 1,
      title: "5 причин, почему бумажный блокнот убивает ваш бизнес",
      excerpt: "Вы даже не представляете, сколько денег уходит сквозь пальцы из-за отсутствия автоматизации и аналитики...",
      category: "Стратегия",
      date: "12 Окт 2024",
      readTime: "5 мин",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
      content: (
        <div className="space-y-6">
          <p className="text-lg text-slate-700 leading-relaxed font-medium italic border-l-4 border-primary-500 pl-4">
            "Блокнот — это уютно, но бизнес требует цифр. Если вы не видите статистику, вы не управляете делом."
          </p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 font-bold text-xs">1</div>
              <p className="text-slate-600"><strong>Нулевая аналитика.</strong> Вы не можете узнать, кто из клиентов не возвращался более 3-х месяцев, чтобы сделать им предложение.</p>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 font-bold text-xs">2</div>
              <p className="text-slate-600"><strong>Риск потери данных.</strong> Пролитый кофе или потерянный блокнот превращают ваш бизнес в хаос. У Avonro всегда есть облачная копия.</p>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 font-bold text-xs">3</div>
              <p className="text-slate-600"><strong>Отсутствие напоминаний.</strong> Блокнот не напишет клиенту в WhatsApp за 2 часа до визита. Вам приходится делать это вручную.</p>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 2,
      title: "Математика красоты: считаем реальную стоимость одной неявки",
      excerpt: "Неявка — это не просто потеря 2000 рублей. Это стоимость аренды, материалов и вашего времени.",
      category: "Аналитика",
      date: "08 Окт 2024",
      readTime: "7 мин",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
      content: (
        <div className="space-y-6">
          <p className="text-lg text-slate-700 leading-relaxed">
            Когда клиент не приходит, вы теряете не только чек, но и прямые расходы на аренду места и подготовленные материалы.
          </p>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
             <h4 className="font-black text-slate-900 mb-3 uppercase tracking-tighter">Формула убытка:</h4>
             <div className="space-y-2 text-sm text-slate-600">
                <p>— Упущенный чек (напр. 2500 ₽)</p>
                <p>— Простой оборудования и аренды (~300 ₽/час)</p>
                <p>— Репутационный риск (место могло достаться другому)</p>
             </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Как превратить 'разового' клиента в преданного фаната",
      excerpt: "Секреты удержания через автоматические напоминания и персонализированный сервис без вашего участия.",
      category: "Маркетинг",
      date: "01 Окт 2024",
      readTime: "4 мин",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
      content: (
        <div className="space-y-6">
          <p className="text-lg text-slate-700 leading-relaxed">
            Повторные продажи — основа прибыли. Avonro автоматически пишет клиенту через 3 дня после визита, чтобы собрать отзыв и через 3 недели — чтобы пригласить на коррекцию.
          </p>
        </div>
      )
    },
    // --- Дополнительные 12 статей для архива ---
    {
      id: 4,
      title: "CRM vs Бот: что выбрать мастеру на дому?",
      excerpt: "Разбираем, почему сложные системы иногда мешают работать и когда достаточно простого бота.",
      category: "Инструменты",
      date: "25 Сен 2024",
      readTime: "6 мин",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      content: <p>Полный разбор преимуществ легких ботов перед тяжелыми CRM системами.</p>
    },
    {
      id: 5,
      title: "Упаковка Instagram в 2024: что уже не работает",
      excerpt: "Тренды меняются. Рассказываем, как оформить профиль, чтобы клиенты записывались сами.",
      category: "Соцсети",
      date: "20 Сен 2024",
      readTime: "8 мин",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
      content: <p>Акцент на Reels, живой контент и прямые ссылки на запись.</p>
    },
    {
      id: 6,
      title: "Психология ценообразования: как поднять прайс и не потерять людей",
      excerpt: "Пошаговый план перехода на новый уровень цен без скандалов и оттока базы.",
      category: "Финансы",
      date: "15 Сен 2024",
      readTime: "10 мин",
      image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=800",
      content: <p>Методика постепенного повышения цен для разных категорий клиентов.</p>
    },
    {
      id: 7,
      title: "Личный бренд или 'студия': что выгоднее?",
      excerpt: "Плюсы и минусы работы под своим именем и создания бренда салона.",
      category: "Бизнес",
      date: "10 Сен 2024",
      readTime: "5 мин",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=800",
      content: <p>Анализ маржинальности и возможностей масштабирования.</p>
    },
    {
      id: 8,
      title: "Работа с негативом: как отвечать на плохие отзывы",
      excerpt: "Даже одна звезда может стать рекламой, если правильно на нее отреагировать.",
      category: "Сервис",
      date: "05 Сен 2024",
      readTime: "7 мин",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      content: <p>Шаблоны ответов на конфликтные ситуации и алгоритм компенсаций.</p>
    },
    {
      id: 9,
      title: "Тайм-менеджмент для бьюти-мастера",
      excerpt: "Как перестать работать 24/7 и начать жить. Правило 80/20 в записи.",
      category: "Личная эффективность",
      date: "01 Сен 2024",
      readTime: "6 мин",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800",
      content: <p>Техники планирования графиков с учетом отдыха и времени на материалы.</p>
    },
    {
      id: 10,
      title: "Налоги и самозанятость: что нужно знать в 2024",
      excerpt: "Юридические тонкости работы бьюти-мастера. Спим спокойно.",
      category: "Юр.вопросы",
      date: "25 Авг 2024",
      readTime: "9 мин",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
      content: <p>Простая инструкция по оформлению самозанятости и чекам.</p>
    },
    {
      id: 11,
      title: "Свет и фото для портфолио: бюджетные решения",
      excerpt: "Как делать фото на миллион при помощи обычного телефона и одной лампы.",
      category: "Портфолио",
      date: "20 Авг 2024",
      readTime: "5 мин",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
      content: <p>Настройка камеры телефона и выбор ракурса для разных услуг.</p>
    },
    {
      id: 12,
      title: "WhatsApp vs Telegram: где клиенты конвертятся лучше?",
      excerpt: "Сравниваем мессенджеры по удобству записи и открываемости сообщений.",
      category: "Мессенджеры",
      date: "15 Авг 2024",
      readTime: "4 мин",
      image: "https://images.unsplash.com/photo-1587560699334-bea93391dcef?auto=format&fit=crop&q=80&w=800",
      content: <p>Статистика доставляемости напоминаний в разных каналах.</p>
    },
    {
      id: 13,
      title: "Масштабирование: когда пора открывать свою студию",
      excerpt: "Признаки того, что вы переросли работу в одиночку и пора нанимать персонал.",
      category: "Бизнес",
      date: "10 Авг 2024",
      readTime: "12 мин",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
      content: <p>Финансовая модель расширения и поиск первых сотрудников.</p>
    },
    {
      id: 14,
      title: "Гигиена и безопасность: как это продает ваши услуги",
      excerpt: "Почему демонстрация стерильности — ваш лучший маркетинговый ход.",
      category: "Сервис",
      date: "05 Авг 2024",
      readTime: "6 мин",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
      content: <p>Как правильно подсвечивать чистоту в соцсетях.</p>
    },
    {
      id: 15,
      title: "Подготовка к новогоднему сезону: план на ноябрь",
      excerpt: "Как не выгореть в декабре и заработать годовую премию за один месяц.",
      category: "Планирование",
      date: "01 Авг 2024",
      readTime: "8 мин",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=800",
      content: <p>Стратегия записи на праздники и праздничное меню услуг.</p>
    }
  ];

  const featuredArticles = articles.slice(0, 3);
  const archiveArticles = articles.slice(3);

  return (
    <section id="blog" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">
              <BookOpen size={12} className="text-primary-500" />
              Знания — это ваша прибыль
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Блог для умных <br />
              <span className="text-primary-600">бьюти-предпринимателей</span>
            </h2>
          </motion.div>
          
          <button 
            onClick={() => setShowArchive(!showArchive)}
            className="flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 text-sm font-bold transition-all group"
          >
            <Database size={16} className={`${showArchive ? 'text-primary-500' : ''} transition-colors`} />
            Всего {articles.length} статей в архиве
            <ChevronDown size={16} className={`${showArchive ? 'rotate-180' : ''} transition-transform duration-300`} />
          </button>
        </div>

        {/* Главные статьи */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredArticles.map((article, idx) => (
            <ArticleCard key={article.id} article={article} onClick={() => setSelectedArticle(article)} index={idx} />
          ))}
        </div>

        {/* Архивные статьи (выпадающий список) */}
        <AnimatePresence>
          {showArchive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {archiveArticles.map((article, idx) => (
                  <motion.div 
                    key={article.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSelectedArticle(article)}
                    className="group cursor-pointer bg-white p-3 rounded-3xl border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all"
                  >
                    <div className="aspect-video rounded-2xl overflow-hidden mb-3">
                      <img src={article.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="px-1">
                      <div className="text-[9px] font-black text-primary-500 uppercase tracking-widest mb-1">{article.category}</div>
                      <h4 className="text-sm font-black text-slate-900 leading-tight mb-2 line-clamp-2">{article.title}</h4>
                      <div className="flex items-center gap-2 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                         <Calendar size={10} /> {article.date}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!showArchive && (
          <div className="flex justify-center mt-12">
             <button 
                onClick={() => setShowArchive(true)}
                className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] hover:text-primary-600 transition-colors"
             >
                Развернуть весь архив
                <ChevronDown size={14} />
             </button>
          </div>
        )}
      </div>

      {/* Модальное окно статьи */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:scale-110 transition-all shadow-lg"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto custom-scrollbar">
                <div className="relative h-64 sm:h-80 w-full">
                  <img 
                    src={selectedArticle.image} 
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 right-8">
                     <span className="px-3 py-1 rounded-full bg-primary-600 text-white text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                       {selectedArticle.category}
                     </span>
                     <h3 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
                       {selectedArticle.title}
                     </h3>
                  </div>
                </div>

                <div className="p-8 sm:p-12 pt-4">
                  <div className="flex items-center gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8 pb-8 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-primary-500" />
                      {selectedArticle.readTime} на чтение
                    </div>
                    <div>Опубликовано: {selectedArticle.date}</div>
                  </div>

                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium">
                    {selectedArticle.content}
                  </div>

                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="text-center sm:text-left">
                        <p className="text-lg font-bold mb-1">Готовы к автопилоту?</p>
                        <p className="text-slate-400 text-sm">Внедрите систему Avonro и забудьте о рутине.</p>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedArticle(null);
                          document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary-500/20 active:scale-95 flex items-center gap-2"
                      >
                        Узнать стоимость
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Вспомогательный компонент карточки
const ArticleCard: React.FC<{ article: Article, onClick: () => void, index: number }> = ({ article, onClick, index }) => (
  <motion.article 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    onClick={onClick}
    className="group cursor-pointer bg-slate-50/50 p-4 rounded-[2.5rem] border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
  >
    <div className="relative rounded-[2rem] overflow-hidden mb-6 aspect-[16/10] shadow-xl shadow-slate-200/20">
      <img 
        src={article.image} 
        alt={article.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-wider text-slate-900 shadow-sm">
          {article.category}
        </span>
      </div>
    </div>

    <div className="px-2">
      <div className="flex items-center gap-4 text-slate-400 text-[11px] font-bold uppercase tracking-widest mb-3">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          {article.readTime}
        </div>
        <span>•</span>
        <div>{article.date}</div>
      </div>
      
      <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-primary-600 transition-colors leading-tight">
        {article.title}
      </h3>
      
      <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2 font-medium">
        {article.excerpt}
      </p>

      <div className="flex items-center gap-2 text-primary-600 font-bold text-xs uppercase tracking-widest">
        Читать полностью
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </motion.article>
);

export default Blog;