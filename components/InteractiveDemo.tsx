import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, Clock, Check, ChevronLeft, ChevronRight, User, Calendar as CalendarIcon, MoreVertical, Smartphone, LayoutDashboard, Bell, Settings, Edit2, ToggleRight, ToggleLeft, Plus, X, MapPin, Lock, LogOut, MessageCircle, Sparkles, Activity, Zap, TrendingUp, Shield, Wallet, Smile, Bot, Globe, Menu, Navigation, Phone, RefreshCw, Share2, Copy, PieChart, ChevronDown, Sun, ArrowRightLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- CSS Styles for Custom Scrollbar ---
const scrollbarStyles = `
  .custom-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: #cbd5e1 transparent;
  }
  .custom-scrollbar::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: #cbd5e1;
    border-radius: 20px;
    border: 1px solid transparent;
    background-clip: content-box;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background-color: #94a3b8;
  }
  /* Telegram Background Pattern */
  .bg-telegram {
    background-color: #E6EBEF;
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 15h10v10H15zM55 55h10v10H55zM85 25h10v10H85zM25 85h10v10H25z' fill='%239CA3AF' fill-opacity='0.1'/%3E%3C/svg%3E");
  }
  .animate-pop {
    animation: pop 0.3s ease-out;
  }
  @keyframes pop {
    0% { transform: scale(0.9); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  .animate-fade-in-up {
    animation: fadeInUp 0.5s ease-out forwards;
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// --- Types ---

interface LogItem {
    id: number;
    text: string;
    time: string;
    type: 'user' | 'bot' | 'system' | 'money' | 'alert';
    value?: string; // For highlighting money
}

interface Message {
  id: number;
  text?: string;
  sender: 'bot' | 'user' | 'system';
  time: string;
  buttons?: { text: string; action: string; primary?: boolean }[];
  type?: 'text' | 'location' | 'calendar'; // Added calendar type
  locationData?: { title: string; address: string };
  calendarData?: { availableSlots: string[], dateLabel: string, actionPrefix?: string };
}

// --- Shared Components ---

const Hotspot = ({ x, y, text, align = 'right', color = 'blue' }: { x: string, y: string, text: string, align?: 'left' | 'right' | 'center', color?: 'blue' | 'purple' | 'emerald' | 'rose' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ top: 0, left: 0 });

    const handleMouseEnter = () => {
        if (triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setPos({
                top: rect.bottom + 12,
                left: rect.left + (rect.width / 2)
            });
            setIsOpen(true);
        }
    };

    const colorClasses = {
        blue: 'bg-primary-600 border-white',
        purple: 'bg-accent-600 border-white',
        emerald: 'bg-emerald-500 border-white',
        rose: 'bg-rose-500 border-white'
    };

    const pingClasses = {
        blue: 'bg-primary-400',
        purple: 'bg-accent-400',
        emerald: 'bg-emerald-400',
        rose: 'bg-rose-400'
    };

    let transformClass = '-translate-x-4'; 
    if (align === 'center') transformClass = '-translate-x-1/2';
    if (align === 'left') transformClass = '-translate-x-[90%]';

    return (
        <>
            <div 
                ref={triggerRef}
                className="absolute z-50 pointer-events-auto" 
                style={{ top: y, left: x }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setIsOpen(false)}
            >
                <div className="relative group cursor-pointer">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${pingClasses[color]}`}></span>
                    <div className={`relative w-6 h-6 rounded-full border-2 shadow-lg flex items-center justify-center text-white transition-transform hover:scale-110 ${colorClasses[color]}`}>
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                </div>
            </div>
            {isOpen && createPortal(
                <div 
                    className={`fixed z-[9999] pointer-events-none ${transformClass}`}
                    style={{ top: pos.top, left: pos.left }}
                >
                     <div className="w-56 bg-slate-900/95 backdrop-blur text-white text-[11px] p-3 rounded-xl shadow-xl animate-pop">
                        <div className="font-semibold mb-0.5 text-primary-200">Как это работает:</div>
                        {text}
                     </div>
                </div>,
                document.body
            )}
        </>
    );
};

// --- Calendar Message Component ---

const CalendarMessage = ({ data, onSelect }: { data: any, onSelect: (action: string, label: string) => void }) => {
    const [selectedDate, setSelectedDate] = useState<number>(25); // Default to 25th
    const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    
    // Dynamic calendar grid for October 24-30
    const dates = [
        { day: 21, active: false, passed: true },
        { day: 22, active: false, passed: true },
        { day: 23, active: false, passed: true },
        { day: 24, active: true, isToday: true, passed: false }, // Today
        { day: 25, active: true, passed: false }, 
        { day: 26, active: true, passed: false },
        { day: 27, active: true, passed: false },
    ];

    const currentMonthLabel = `${selectedDate} Октября`;

    return (
        <div className="bg-white rounded-xl overflow-hidden min-w-[220px]">
            {/* Calendar Header */}
            <div className="bg-slate-50 border-b border-slate-100 p-3 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800 capitalize">{currentMonthLabel}</span>
                <div className="flex gap-1">
                    <ChevronLeft size={14} className="text-slate-400" />
                    <ChevronRight size={14} className="text-slate-400" />
                </div>
            </div>

            <div className="p-3">
                {/* Days Grid */}
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {days.map(d => <div key={d} className="text-[9px] text-slate-400 font-medium">{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center mb-4">
                    {dates.map((d, i) => {
                        const isSelected = d.day === selectedDate;
                        return (
                            <div 
                                key={i}
                                onClick={() => !d.passed && setSelectedDate(d.day)}
                                className={`
                                    h-7 w-7 flex items-center justify-center text-[10px] rounded-full transition-all
                                    ${isSelected ? 'bg-primary-500 text-white font-bold shadow-md shadow-primary-500/30' : ''}
                                    ${d.isToday && !isSelected ? 'border border-primary-500 text-primary-600 font-bold' : ''}
                                    ${d.passed ? 'text-slate-300 line-through cursor-default' : ''}
                                    ${!d.passed && !isSelected ? 'text-slate-600 hover:bg-slate-100 cursor-pointer' : ''}
                                `}
                            >
                                {d.day}
                            </div>
                        );
                    })}
                </div>

                {/* Time Slots */}
                <div className="border-t border-slate-100 pt-3">
                    <div className="text-[10px] text-slate-400 mb-2 font-medium">
                        Свободное время на {selectedDate} число:
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {data.availableSlots.map((time: string) => (
                            <button
                                key={time}
                                onClick={() => onSelect(`${data.actionPrefix || 'time'}_${time}`, `${selectedDate} Октября, ${time}`)}
                                className="bg-white border border-slate-200 text-slate-700 text-[10px] font-bold py-1.5 rounded-lg hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-all active:scale-95"
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- VIEW 1: ADVANCED CHAT BOT (Telegram Style) ---

const BotView = ({ messages, onAction }: any) => {
    const chatRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (chatRef.current) chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="w-full h-full flex flex-col bg-telegram relative font-sans overflow-hidden">
            {/* TG Header */}
            <div className="bg-white px-4 py-2 flex items-center gap-3 border-b border-slate-200 shrink-0 shadow-sm z-10">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                    A
                </div>
                <div className="flex-1">
                    <div className="text-sm font-bold text-slate-900 leading-none">Avonro Bot</div>
                    <div className="text-[10px] text-blue-500 font-medium mt-0.5">бот</div>
                </div>
                <MoreVertical size={18} className="text-slate-400" />
            </div>

            {/* Messages Area */}
            <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                <div className="text-[10px] text-slate-400 text-center my-2 bg-slate-200/50 inline-block px-2 py-0.5 rounded-full mx-auto self-center">
                    Сегодня
                </div>
                {messages.map((msg: Message) => {
                    if (msg.sender === 'system') {
                        return (
                             <div key={msg.id} className="text-[10px] text-slate-500 font-bold text-center my-4 bg-yellow-50/80 border border-yellow-100 inline-block px-3 py-1 rounded-full mx-auto self-center animate-pop">
                                {msg.text}
                             </div>
                        );
                    }

                    return (
                        <div key={msg.id} className={`flex flex-col max-w-[85%] animate-pop ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
                            {/* Message Bubble */}
                            <div className={`p-1 rounded-xl shadow-sm relative ${
                                msg.sender === 'user' 
                                ? 'bg-blue-500 text-white rounded-br-none p-2.5' 
                                : 'bg-white text-slate-800 rounded-bl-none'
                            }`}>
                                {msg.type === 'location' ? (
                                    <div className="min-w-[180px] p-1.5">
                                        <div className="font-bold text-sm mb-1 text-slate-900">{msg.locationData?.title}</div>
                                        <div className="text-xs text-slate-500 mb-2">{msg.locationData?.address}</div>
                                        <div className="h-24 bg-slate-100 rounded-lg relative overflow-hidden mb-1">
                                            <div className="absolute inset-0 opacity-50" style={{backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500 drop-shadow-md">
                                                <MapPin size={32} fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>
                                ) : msg.type === 'calendar' ? (
                                    <CalendarMessage data={msg.calendarData} onSelect={onAction} />
                                ) : (
                                    <div className="text-[13px] leading-snug whitespace-pre-wrap p-1.5">{msg.text}</div>
                                )}
                                
                                <span className={`text-[9px] block text-right mt-1 px-1.5 pb-0.5 ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                                    {msg.time} {msg.sender === 'user' && <Check size={10} className="inline ml-0.5"/>}
                                </span>
                            </div>
                            
                            {/* Inline Buttons for Bot */}
                            {msg.sender === 'bot' && msg.buttons && (
                                <div className="mt-1.5 flex flex-col gap-1 w-full">
                                    {msg.buttons.map((btn: any, i: number) => (
                                        <button 
                                            key={i} 
                                            onClick={() => onAction(btn.action, btn.text)} 
                                            className={`
                                                text-[11px] font-semibold px-3 py-2.5 rounded-lg transition-all w-full text-left active:scale-95 flex justify-between items-center group shadow-sm
                                                ${btn.primary 
                                                    ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                                                    : 'bg-white/80 backdrop-blur-sm hover:bg-white text-slate-700'}
                                            `}
                                        >
                                            <span className="flex items-center gap-2">
                                                {btn.action === 'share_contact' && <Phone size={12} />}
                                                {btn.action === 'reschedule' && <RefreshCw size={12} />}
                                                {btn.text}
                                            </span>
                                            {btn.action !== 'share_contact' && btn.action !== 'reschedule' && <ChevronRight size={12} className="opacity-50" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Input Area (Visual Only) */}
            <div className="bg-white p-2 flex items-center gap-2 border-t border-slate-200 shrink-0 mb-12">
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                    <Menu size={18} />
                </div>
                <div className="flex-1 bg-slate-100 h-9 rounded-full px-3 text-xs text-slate-400 flex items-center">
                    Сообщение...
                </div>
                <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-md">
                    <Send size={16} />
                </div>
            </div>
            
            <Hotspot x="50%" y="20%" text="Это телеграм-бот. Полный цикл записи без вашего участия." color="blue" align="left"/>
        </div>
    );
};

// --- VIEW 2: CLIENT WEBSITE (Simple Mirror) ---

const WebsiteView = ({ chatProps }: any) => {
    return (
        <div className="w-full h-full bg-white relative font-sans flex flex-col overflow-hidden pb-12">
             {/* Header */}
            <header className="h-14 px-6 flex items-center justify-between bg-white/80 backdrop-blur-sm absolute top-0 left-0 right-0 z-20 border-b border-white/50">
                <span className="font-serif italic text-lg font-bold text-slate-900">Elena.Art</span>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <User size={16} className="text-slate-600"/>
                </div>
            </header>

            {/* Hero Section */}
            <div className="flex-1 relative flex flex-col justify-center items-center text-center px-6 pt-10">
                 {/* Stylish Background */}
                 <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-10" alt="bg"/>
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white"></div>
                 </div>

                 <div className="relative z-10 max-w-sm mt-4">
                     <h1 className="font-serif text-3xl text-slate-900 leading-tight mb-2">
                         Beauty <span className="italic text-primary-500">Minimal</span>
                     </h1>
                     <p className="text-slate-500 text-[11px] mb-6 leading-relaxed px-4">
                         Студия эстетики в центре. <br/> Онлайн запись 24/7.
                     </p>
                     
                     <div className="relative inline-block">
                         <button onClick={() => chatProps.setIsOpen(true)} className="bg-slate-900 text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest shadow-xl shadow-primary-900/10 hover:bg-primary-600 transition transform hover:-translate-y-1 active:scale-95">
                             ЗАПИСАТЬСЯ
                         </button>
                         <Hotspot x="100%" y="50%" text="На сайте бот открывается в виджете. Логика та же, что и в Telegram." color="emerald" />
                     </div>
                 </div>
            </div>
            
            <ChatWidget {...chatProps} />
        </div>
    );
};

const ChatWidget = ({ messages, onAction, isOpen, setIsOpen }: any) => {
    const chatRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (chatRef.current) chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages, isOpen]);

    return (
        <div className="absolute bottom-16 right-4 z-40 flex flex-col items-end">
            <div className={`
                origin-bottom-right transition-all duration-300 ease-out mb-3 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col
                ${isOpen ? 'w-64 h-[350px] opacity-100 scale-100' : 'w-0 h-0 opacity-0 scale-50'}
            `}>
                <div className="bg-slate-900 px-3 py-2 flex justify-between text-white shrink-0">
                    <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                         <span className="text-xs font-bold">Ассистент</span>
                    </div>
                    <button onClick={() => setIsOpen(false)}><X size={14}/></button>
                </div>
                <div ref={chatRef} className="flex-1 p-3 overflow-y-auto bg-slate-50 space-y-3 custom-scrollbar scroll-smooth">
                    {messages.filter((m:Message) => m.sender !== 'system').map((msg: Message) => (
                        <div key={msg.id} className={`flex flex-col max-w-[90%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
                            <div className={`rounded-xl text-[10px] shadow-sm relative ${
                                msg.sender === 'user' 
                                ? 'bg-primary-600 text-white rounded-br-none p-2.5' 
                                : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none p-2'
                            }`}>
                                {msg.type === 'location' ? (
                                    <div className="min-w-[160px]">
                                        <div className="font-bold mb-0.5">{msg.locationData?.title}</div>
                                        <div className="text-[9px] text-slate-500 mb-1.5">{msg.locationData?.address}</div>
                                        <div className="h-20 bg-slate-100 rounded relative overflow-hidden">
                                            <div className="absolute inset-0 opacity-50" style={{backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500">
                                                <MapPin size={24} fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>
                                ) : msg.type === 'calendar' ? (
                                    <CalendarMessage data={msg.calendarData} onSelect={onAction} />
                                ) : (
                                    <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                                )}
                            </div>
                             
                             {msg.sender === 'bot' && msg.buttons && (
                                <div className="mt-1.5 flex flex-col gap-1 w-full">
                                    {msg.buttons.map((btn: any, i: number) => (
                                        <button 
                                            key={i} 
                                            onClick={() => onAction(btn.action, btn.text)} 
                                            className={`
                                                text-[10px] font-semibold px-3 py-2 rounded-lg transition-all w-full text-left active:scale-95 flex justify-between items-center group shadow-sm border
                                                ${btn.primary 
                                                    ? 'bg-emerald-500 text-white border-transparent hover:bg-emerald-600' 
                                                    : 'bg-white text-slate-700 border-slate-100 hover:bg-slate-50'}
                                            `}
                                        >
                                            <span className="flex items-center gap-2">
                                                 {btn.action === 'share_contact' && <Phone size={12} />}
                                                 {btn.action === 'reschedule' && <RefreshCw size={12} />}
                                                 {btn.text}
                                            </span>
                                            {btn.action !== 'share_contact' && btn.action !== 'reschedule' && <ChevronRight size={12} className="opacity-50" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className={`w-12 h-12 bg-slate-900 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-600 transition ${isOpen ? 'rotate-90 scale-0' : 'scale-100'}`}>
                <MessageCircle size={24} />
            </button>
        </div>
    )
}

// --- VIEW 3: ADMIN PANEL ---

const AdminView = ({ stats }: any) => {
    return (
        <div className="w-full h-full bg-slate-50 flex flex-col font-sans overflow-hidden pb-12 relative">
            <Hotspot x="20px" y="90px" text="Выручка считается автоматически. Вы видите реальные деньги." color="emerald" align="left" />
            <Hotspot x="80%" y="280px" text="Слот исчезает с сайта и в боте мгновенно после брони." color="blue" align="left" />
            
            <header className="px-6 py-5 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Привет, Елена 👋</h2>
                    <p className="text-xs text-slate-400 font-medium">Ваш бизнес на автопилоте</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 p-0.5 relative">
                     <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" className="w-full h-full rounded-full object-cover" alt="avatar" />
                     <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
            </header>

            <main className="flex-1 p-4 overflow-y-auto custom-scrollbar">
                 <div className="mb-6 relative">
                     <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-4 text-white shadow-lg shadow-slate-900/10 flex items-center justify-between group cursor-pointer hover:shadow-xl transition-all">
                        <div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Ваша ссылка</div>
                            <div className="text-sm font-bold truncate max-w-[150px]">avonro.site/elena</div>
                        </div>
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-colors">
                            <Share2 size={16} />
                        </div>
                     </div>
                     <Hotspot x="90%" y="100%" text="Отправьте эту ссылку клиенту. Бот сделает остальное." color="rose" align="left" />
                 </div>

                 <div className="grid grid-cols-2 gap-3 mb-6">
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-28 relative overflow-hidden">
                         <div className="absolute top-0 right-0 p-3 opacity-5"><Wallet size={64} /></div>
                         <div className="text-slate-400 mb-1"><Activity size={18} /></div>
                         <div>
                             <div className="text-2xl font-black text-slate-900 tracking-tight">{stats.revenue.toLocaleString()} ₽</div>
                             <div className="text-[10px] text-slate-500 font-bold mt-1">Выручка за день</div>
                         </div>
                     </div>
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-28 relative overflow-hidden">
                         <div className="absolute top-0 right-0 p-3 opacity-5"><User size={64} /></div>
                         <div className="text-slate-400 mb-1"><PieChart size={18} /></div>
                         <div>
                             <div className="text-2xl font-black text-primary-600 tracking-tight">{stats.bookings}</div>
                             <div className="text-[10px] text-slate-500 font-bold mt-1">Записей сегодня</div>
                         </div>
                     </div>
                 </div>

                 <div>
                     <div className="flex justify-between items-end mb-4 px-1">
                        <h3 className="font-bold text-slate-800 text-lg">Расписание</h3>
                        <span className="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-1 rounded-md">24 Октября</span>
                     </div>
                     
                     <div className="space-y-3 relative">
                        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-100 -z-10"></div>
                        <Hotspot x="90%" y="420px" text="Свободное окно можно закрыть в один клик, если решили отдохнуть." color="purple" align="left" />

                        {['10:00', '12:00', '14:00', '16:00', '18:00'].map((time) => {
                             const isBooked = stats.bookedSlots.includes(time);
                             return (
                                 <div key={time} className="flex gap-4 items-start group">
                                     <div className={`text-xs font-bold py-2.5 w-12 text-center rounded-lg border bg-white z-10 ${isBooked ? 'text-slate-900 border-slate-200' : 'text-slate-400 border-transparent'}`}>
                                         {time}
                                     </div>

                                     <div className={`flex-1 transition-all duration-500 ${isBooked ? 'animate-pop' : ''}`}>
                                         {isBooked ? (
                                             <div className="bg-white p-3 rounded-xl shadow-sm border-l-4 border-primary-500 border-y border-r border-slate-100 flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow">
                                                 <div className="flex gap-3 items-center">
                                                     <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-100 to-primary-100 text-primary-700 font-bold text-xs flex items-center justify-center">
                                                         A
                                                     </div>
                                                     <div>
                                                         <div className="text-sm font-bold text-slate-900">Анна К.</div>
                                                         <div className="text-[10px] text-slate-500">Маникюр • 2000 ₽</div>
                                                     </div>
                                                 </div>
                                                 <div className="w-6 h-6 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100">
                                                     <MoreVertical size={14} />
                                                 </div>
                                             </div>
                                         ) : (
                                             <div className="h-[52px] rounded-xl border-2 border-dashed border-slate-200 flex items-center px-4 text-xs font-medium text-slate-400 hover:border-primary-300 hover:text-primary-500 hover:bg-primary-50/50 cursor-pointer transition-colors group-hover:scale-[1.01]">
                                                 <Plus size={14} className="mr-2" /> Свободное окно
                                             </div>
                                         )}
                                     </div>
                                 </div>
                             )
                        })}
                        
                        <div className="text-center pt-4 pb-8">
                             <div className="inline-flex items-center text-[10px] text-slate-400 font-medium bg-slate-100 px-3 py-1.5 rounded-full">
                                 <Lock size={10} className="mr-1.5" /> Рабочий день окончен
                             </div>
                        </div>
                     </div>
                 </div>
            </main>
        </div>
    );
};

// --- SYSTEM MONITOR ---

const SystemMonitor = ({ logs, revenue, bookings, messagesCount, savedTime }: any) => {
    return (
        <div className="h-full flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden min-h-[400px]">
            <div className="bg-white px-6 py-5 border-b border-slate-100 shrink-0">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                            Доброе утро, Елена!
                            <Sun size={18} className="text-amber-500 fill-amber-500" />
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-1">Пока вы спали, бизнес работал:</p>
                    </div>
                </div>
            </div>
            
            <div className="p-4 grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 shrink-0 bg-slate-50/50 border-b border-slate-100">
                 <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm relative overflow-hidden group">
                     <div className="absolute right-0 top-0 w-12 h-12 bg-emerald-50 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                     <div className="relative z-10">
                        <div className="text-emerald-600 mb-1"><Wallet size={16} /></div>
                        <div className="text-lg font-black text-slate-900 leading-none mb-1 animate-pop">+{revenue.toLocaleString()} ₽</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Спасенная выручка</div>
                     </div>
                 </div>

                 <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm relative overflow-hidden group">
                     <div className="absolute right-0 top-0 w-12 h-12 bg-blue-50 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                     <div className="relative z-10">
                        <div className="text-blue-500 mb-1"><MessageCircle size={16} /></div>
                        <div className="text-lg font-black text-slate-900 leading-none mb-1 animate-pop">{messagesCount}</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Сообщения без вас</div>
                     </div>
                 </div>

                 <div className="bg-white p-3 rounded-xl border border-purple-100 shadow-sm relative overflow-hidden group col-span-2 lg:col-span-1 xl:col-span-2">
                     <div className="absolute right-0 top-0 w-12 h-12 bg-purple-50 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                     <div className="relative z-10">
                        <div className="text-purple-500 mb-1"><Clock size={16} /></div>
                        <div className="text-lg font-black text-slate-900 leading-none mb-1 animate-pop">{savedTime} мин</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Ваше личное время</div>
                     </div>
                 </div>
            </div>

            <div className="flex-1 px-5 py-2 overflow-y-auto custom-scrollbar scroll-smooth relative">
                <div className="absolute left-[34px] top-4 bottom-4 w-0.5 bg-slate-100"></div>
                
                <div className="space-y-5 relative py-4">
                    {logs.map((log: LogItem) => {
                        let icon = <Check size={14} />;
                        let bgClass = "bg-slate-100 text-slate-500";
                        let borderClass = "border-white";
                        
                        if (log.type === 'bot') {
                            icon = <Bot size={14} />;
                            bgClass = "bg-primary-100 text-primary-600";
                        } else if (log.type === 'money') {
                             icon = <Wallet size={14} />;
                             bgClass = "bg-emerald-500 text-white";
                             borderClass = "border-emerald-100";
                        } else if (log.type === 'alert') {
                             icon = <Bell size={14} />;
                             bgClass = "bg-amber-100 text-amber-600";
                        } else if (log.type === 'system') {
                             icon = <Activity size={14} />;
                             bgClass = "bg-slate-100 text-slate-400";
                        }

                        return (
                            <div key={log.id} className="flex gap-3 group animate-fade-in-up">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 border-4 shadow-sm transition-all group-hover:scale-110 ${bgClass} ${borderClass}`}>
                                    {icon}
                                </div>
                                <div className="pt-0.5">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider bg-white px-1 rounded">{log.time}</span>
                                    </div>
                                    <div className="text-xs font-medium text-slate-700 leading-snug">
                                        {log.text}
                                        {log.value && (
                                            <span className="inline-block ml-1 bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
                                                {log.value}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none rounded-b-2xl"></div>
        </div>
    )
}

// --- MAIN COMPONENT ---

const InteractiveDemo: React.FC = () => {
  const [viewMode, setViewMode] = useState<'bot' | 'website' | 'admin'>('bot');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>(['10:00']);
  const [activeSlot, setActiveSlot] = useState<string | null>(null);
  const [tempBooking, setTempBooking] = useState<string>(''); 
  
  const [logs, setLogs] = useState<LogItem[]>([
      { id: 1, text: "Новая запись через Instagram (пока вы спали)", time: "02:15", type: "bot" },
      { id: 2, text: "Анна подтвердила запись на 10:00", time: "09:00", type: "bot" },
      { id: 3, text: "Мария отменила запись (14:00)", time: "09:15", type: "alert" },
      { id: 4, text: "Бот предложил окно листу ожидания...", time: "09:15", type: "system" },
      { id: 5, text: "Ольга записалась на освободившееся место!", time: "09:16", type: "money", value: "+2000 ₽" },
      { id: 6, text: "Отправлено 3 напоминания на завтра", time: "09:30", type: "bot" },
  ]);
  
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: 'Здравствуйте! Я бот-помощник Елены. Чем могу помочь?', 
      sender: 'bot', 
      time: '10:00', 
      buttons: [
        {text: '✍️ Записаться', action: 'book', primary: true},
        {text: '💰 Узнать цены', action: 'check_prices'},
        {text: '📍 Как добраться', action: 'get_location'}
      ] 
    }
  ]);

  const [messagesCount, setMessagesCount] = useState(24);
  const [savedTime, setSavedTime] = useState(45); 

  const addLog = (text: string, type: 'user' | 'bot' | 'system' | 'money' | 'alert', value?: string) => {
      setLogs(prev => [{ id: Date.now(), text, time: new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), type, value }, ...prev]);
  };

  const getTime = () => new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});

  const handleAction = (action: string, label: string) => {
      setMessages(prev => [...prev, { id: Date.now(), text: label, sender: 'user', time: getTime() }]);
      
      if (action.startsWith('time_') || action.startsWith('reschedule_time_')) {
          addLog(`Клиент выбрал: ${label}`, 'user');
      } else {
          addLog(`Клиент выбрал: "${label}"`, 'user');
      }
      
      setMessagesCount(prev => prev + 1);

      if (action === 'book') {
          setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: 'Выберите услугу:', 
                  sender: 'bot', 
                  time: getTime(), 
                  buttons: [
                      {text: '💅 Маникюр (2000₽)', action: 'service_manicure'}, 
                      {text: '🦶 Педикюр (2500₽)', action: 'service_pedicure'},
                      {text: '👁️ Брови (1500₽)', action: 'service_brows'}
                  ] 
              }]);
              setMessagesCount(prev => prev + 1);
              if (viewMode === 'website' && !isChatOpen) setIsChatOpen(true);
          }, 600);
      } 
      else if (action === 'check_prices') {
           setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: 'Прайс-лист студии:\n\n💅 Маникюр — 2000₽\n🦶 Педикюр — 2500₽\n👁️ Брови — 1500₽\n\nЗапишемся?', 
                  sender: 'bot', 
                  time: getTime(), 
                  buttons: [
                      {text: '✍️ Записаться', action: 'book', primary: true},
                      {text: '🔙 В меню', action: 'menu'}
                  ] 
              }]);
              addLog('Клиент просматривает прайс', 'user');
              setMessagesCount(prev => prev + 1);
          }, 600);
      }
      else if (action === 'get_location') {
           setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  sender: 'bot', 
                  time: getTime(),
                  type: 'location',
                  locationData: { title: 'Студия "Beauty"', address: 'ул. Ленина, 5' }
              }]);
              addLog('Клиент запросил геолокацию', 'user');
              setMessagesCount(prev => prev + 1);
              
              setTimeout(() => {
                   setMessages(prev => [...prev, { 
                      id: Date.now()+2, 
                      text: 'Ждем вас! Удобно добраться?', 
                      sender: 'bot', 
                      time: getTime(), 
                      buttons: [
                          {text: '✍️ Записаться', action: 'book', primary: true},
                          {text: '🔙 В меню', action: 'menu'}
                      ] 
                  }]);
                  setMessagesCount(prev => prev + 1);
              }, 800);
          }, 600);
      }
      else if (action === 'menu') {
          setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: 'Главное меню. Чем помочь?', 
                  sender: 'bot', 
                  time: getTime(), 
                  buttons: [
                    {text: '✍️ Записаться', action: 'book', primary: true},
                    {text: '💰 Узнать цены', action: 'check_prices'},
                    {text: '📍 Как добраться', action: 'get_location'}
                  ] 
              }]);
              setMessagesCount(prev => prev + 1);
          }, 600);
      }
      else if (action.startsWith('service_')) {
           setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: 'Отлично! Выберите удобное время:', 
                  sender: 'bot', 
                  time: getTime(), 
                  type: 'calendar',
                  calendarData: {
                      dateLabel: 'Октябрь 2024',
                      availableSlots: ['12:00', '14:00', '16:30']
                  }
              }]);
              setMessagesCount(prev => prev + 1);
          }, 600);
      }
      else if (action.startsWith('time_')) {
          setTempBooking(label); 
          
          setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: `Вы выбрали: ${label}. Остался последний шаг.\n\nПожалуйста, нажмите кнопку ниже, чтобы отправить контакт и подтвердить запись.`, 
                  sender: 'bot', 
                  time: getTime(), 
                  buttons: [{text: '📱 Отправить контакт', action: 'share_contact', primary: true}] 
              }]);
              setMessagesCount(prev => prev + 1);
          }, 600);
      }
      else if (action === 'share_contact') {
          setTimeout(() => {
              const fullBookingLabel = tempBooking || "25 Октября, 14:00";
              const timeOnly = fullBookingLabel.split(', ')[1] || "14:00";

              setBookedSlots(prev => [...prev, timeOnly]); 
              setActiveSlot(timeOnly); 
              
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: `✅ Запись подтверждена!\n\nЖду вас ${fullBookingLabel}. Адрес: ул. Ленина, 5 (Студия "Beauty").`, 
                  sender: 'bot', 
                  time: getTime()
              }]);
              addLog(`Запись создана: ${timeOnly}`, 'money', '+2000 ₽');
              setMessagesCount(prev => prev + 1);
              setSavedTime(prev => prev + 15);

              setTimeout(() => {
                  setMessages(prev => [...prev, { 
                      id: Date.now()+2, 
                      sender: 'bot', 
                      time: getTime(),
                      type: 'location',
                      locationData: { title: 'Студия "Beauty"', address: 'ул. Ленина, 5' }
                  }]);
                  setMessagesCount(prev => prev + 1);
              }, 800);

              setTimeout(() => {
                  setMessages(prev => [...prev, { 
                      id: Date.now()+3, 
                      text: '📅 Прошло 24 часа...', 
                      sender: 'system', 
                      time: getTime()
                  }]);
                  
                  setTimeout(() => {
                      setMessages(prev => [...prev, { 
                          id: Date.now()+4, 
                          text: `🔔 Напоминание: у вас запись через 2 часа (${fullBookingLabel}). Вы придете?`, 
                          sender: 'bot', 
                          time: getTime(),
                          buttons: [{text: 'Да, буду', action: 'confirm_yes', primary: true}, {text: 'Перенести', action: 'reschedule'}]
                      }]);
                      addLog('Бот отправил напоминание', 'bot');
                      setMessagesCount(prev => prev + 1);
                  }, 500);
              }, 6000);

          }, 800);
      }
      else if (action === 'confirm_yes') {
           setTimeout(() => {
              setMessages(prev => [...prev, { id: Date.now()+1, text: 'Спасибо! До встречи.', sender: 'bot', time: getTime() }]);
              addLog('Клиент подтвердил визит', 'user');
              setMessagesCount(prev => prev + 1);
              setSavedTime(prev => prev + 5);
           }, 500);
      }
      else if (action === 'reschedule') {
           setTimeout(() => {
              setMessages(prev => [...prev, { 
                  id: Date.now()+1, 
                  text: 'Поняла. На какое время перенести?', 
                  sender: 'bot', 
                  time: getTime(), 
                  type: 'calendar',
                  calendarData: {
                      dateLabel: 'Октябрь 2024',
                      availableSlots: ['16:00', '18:00'],
                      actionPrefix: 'reschedule_time'
                  }
              }]);
              addLog('Клиент запросил перенос записи', 'user');
              setMessagesCount(prev => prev + 1);
           }, 600);
      }
      else if (action.startsWith('reschedule_time_')) {
           const newTimeOnly = label.split(', ')[1] || "16:00";

           setTimeout(() => {
               if (activeSlot) {
                   setBookedSlots(prev => prev.filter(t => t !== activeSlot).concat([newTimeOnly]));
               } else {
                   setBookedSlots(prev => [...prev, newTimeOnly]);
               }
               setActiveSlot(newTimeOnly);

               setMessages(prev => [...prev, { 
                   id: Date.now()+1, 
                   text: `Готово! Перенесла запись на ${label}. Ждем вас!`, 
                   sender: 'bot', 
                   time: getTime()
               }]);
               addLog(`Запись перенесена на ${newTimeOnly}`, 'system');
               addLog(`Обновлено в календаре мастера`, 'bot');
               setMessagesCount(prev => prev + 1);
               setSavedTime(prev => prev + 15);
           }, 800);
      }
  };

  const revenue = bookedSlots.length * 2000;
  const initialRevenue = 4000; 

  return (
    <section id="demo" className="py-12 bg-slate-50 overflow-hidden min-h-screen lg:min-h-0">
      <style>{scrollbarStyles}</style>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
            <span className="inline-block py-1 px-3 rounded-full bg-primary-50 text-primary-600 text-xs font-bold mb-3 tracking-wide uppercase">
                Живая демонстрация
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Попробуйте прямо сейчас
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg mx-auto leading-relaxed">Переключайтесь между вкладками на телефоне, чтобы увидеть процесс со всех сторон</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center max-w-6xl mx-auto min-h-[650px] lg:h-[650px]">
             
             <div className="hidden lg:block w-80 h-full shrink-0">
                 <SystemMonitor 
                    logs={logs} 
                    revenue={initialRevenue + revenue - 2000} 
                    bookings={bookedSlots.length} 
                    messagesCount={messagesCount}
                    savedTime={savedTime}
                 />
             </div>

             <div className="relative w-full max-w-[320px] sm:max-w-[375px] h-[580px] sm:h-[650px] bg-slate-800 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border-[6px] sm:border-8 border-slate-800 overflow-hidden shrink-0 transform transition-all duration-500">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-5 sm:h-6 bg-slate-800 rounded-b-xl z-30"></div>
                  
                  <div className="w-full h-full bg-white relative flex flex-col">
                      <div className="flex-1 relative overflow-hidden">
                          {viewMode === 'bot' && <BotView messages={messages} onAction={handleAction} />}
                          {viewMode === 'website' && <WebsiteView chatProps={{ messages, onAction: handleAction, isOpen: isChatOpen, setIsOpen: setIsChatOpen }} />}
                          {viewMode === 'admin' && <AdminView stats={{ revenue: initialRevenue + revenue - 2000, bookings: bookedSlots.length, bookedSlots }} />}
                      </div>

                      <div className="h-16 sm:h-20 bg-white border-t border-slate-200 flex justify-around items-center px-2 shrink-0 z-40 pb-4">
                          <button 
                             onClick={() => setViewMode('bot')}
                             className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${viewMode === 'bot' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                             <MessageCircle size={22} className={viewMode === 'bot' ? 'fill-current' : ''} />
                             <span className="text-[10px] font-bold">Чат-бот</span>
                          </button>
                          
                          <button 
                             onClick={() => setViewMode('website')}
                             className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${viewMode === 'website' ? 'text-emerald-500' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                             <Globe size={22} />
                             <span className="text-[10px] font-bold">Я - Клиент</span>
                          </button>

                          <button 
                             onClick={() => setViewMode('admin')}
                             className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${viewMode === 'admin' ? 'text-purple-500' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                             <LayoutDashboard size={22} className={viewMode === 'admin' ? 'fill-current' : ''} />
                             <span className="text-[10px] font-bold">Я - Мастер</span>
                          </button>
                      </div>
                  </div>
             </div>

             <div className="lg:hidden w-full max-w-[500px] mt-4">
                 <SystemMonitor 
                    logs={logs} 
                    revenue={initialRevenue + revenue - 2000} 
                    bookings={bookedSlots.length} 
                    messagesCount={messagesCount}
                    savedTime={savedTime}
                 />
             </div>
             
             <div className="hidden lg:flex flex-col justify-center w-64 gap-6 h-full">
                  <div className="bg-white p-5 rounded-2xl shadow-lg border border-slate-100 relative group transition-all hover:-translate-y-1">
                      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white transform rotate-45 border-l border-b border-slate-100"></div>
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mb-3 group-hover:scale-110 transition-transform">
                          <Zap size={20} />
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">Единая база</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                          Неважно, записался клиент через сайт или через бота в Telegram — слот сразу исчезает везде.
                      </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl shadow-lg border border-slate-100 relative group transition-all hover:-translate-y-1">
                      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white transform rotate-45 border-l border-b border-slate-100"></div>
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform">
                          <Smile size={20} />
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">Удобство</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                          Кому-то удобно на сайте, кому-то в мессенджере. Вы даете клиенту выбор, не теряя контроль.
                      </p>
                  </div>

                  <Link 
                    to="/connect" 
                    className="mt-4 bg-slate-900 text-white p-5 rounded-2xl shadow-xl hover:bg-primary-600 transition-all text-center flex items-center justify-center gap-2 group"
                  >
                    <span className="font-bold text-sm uppercase tracking-widest">Пробовать бесплатно</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
             </div>

        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;