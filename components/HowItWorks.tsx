import React from 'react';
import { Smartphone, Bell, RefreshCw, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Smartphone className="w-6 h-6 text-white" />,
      title: "1. Клиент записывается сам",
      desc: "Через ваш личный сайт или прямую ссылку в соцсетях. Без вашего участия.",
      color: "bg-primary-500"
    },
    {
      icon: <Bell className="w-6 h-6 text-white" />,
      title: "2. Напоминаем за 24 ч и 2 ч",
      desc: "Сначала за сутки для подтверждения, затем за 2 часа до визита. Клиент точно не забудет.",
      color: "bg-accent-500"
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      title: "3. Отмена? Новый слот",
      desc: "Если клиент отменил запись, слот мгновенно открывается для других.",
      color: "bg-cta-500"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-white" />,
      title: "4. Вы получаете уведомление",
      desc: "Видите только подтвержденные записи в своем календаре.",
      color: "bg-emerald-500"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Как работает Автопилот
          </h2>
          <p className="text-slate-600">Система работает, пока вы занимаетесь любимым делом</p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-slate-200 -z-0 rounded-full origin-left"
          ></motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                {/* Icon Circle */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-24 h-24 rounded-full ${step.color} shadow-lg shadow-primary-900/10 flex items-center justify-center mb-6 transition-colors border-4 border-slate-50`}
                >
                  {step.icon}
                </motion.div>
                
                {/* Step Number Badge */}
                <div className="absolute top-0 right-1/2 translate-x-10 -translate-y-2 bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-md">
                  {idx + 1}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;