import React from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveDemo from './InteractiveDemo';

const DemoPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50 shrink-0">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center text-slate-600 hover:text-primary-600 font-bold transition-colors group">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-2 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Назад на главную
          </Link>
          <div className="text-sm font-bold text-slate-900 hidden sm:block">
            Демонстрация работы
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex-1">
             <InteractiveDemo />
        </div>
        
        <div className="container mx-auto px-4 py-8 text-center bg-slate-50">
             <h3 className="text-xl font-bold text-slate-900 mb-4">Убедились, что это просто?</h3>
             <Link 
               to="/connect" 
               className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all bg-cta-500 rounded-xl shadow-lg hover:bg-cta-600 hover:shadow-cta-500/30 hover:-translate-y-1"
             >
                <Check className="w-5 h-5 mr-2" />
                Пробовать бесплатно
             </Link>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;