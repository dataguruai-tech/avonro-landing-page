import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-teal-400 bg-clip-text text-transparent mb-2">Avonro</h3>
            <p className="text-slate-400 text-sm">
              Автопилот для бьюти-мастеров. <br />
              Наши клиенты — мастера со всей России.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <p className="font-medium text-slate-300">Свяжитесь с нами для консультации:</p>
            <div className="flex gap-4">
               <a 
                 href="https://t.me/dataguru_ai" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-2 bg-[#2AABEE] hover:bg-[#2AABEE]/90 text-white px-4 py-2 rounded-lg font-medium transition-colors"
               >
                  <MessageCircle className="w-5 h-5" /> Telegram
               </a>
               <a 
                 href="https://wa.me/79774638615" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white px-4 py-2 rounded-lg font-medium transition-colors"
               >
                  <Phone className="w-5 h-5" /> WhatsApp
               </a>
            </div>
          </div>

        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-600 text-xs">
          © {new Date().getFullYear()} Avonro. Все права защищены. По всей России.
        </div>
      </div>
    </footer>
  );
};

export default Footer;