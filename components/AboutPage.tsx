
import React from 'react';
import { Award, Heart, Shield } from 'lucide-react';
import { SiteSettings } from '../types';

interface AboutPageProps {
  settings: SiteSettings;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings }) => {
  return (
    <div className="bg-[#FAFAF9] min-h-screen animate-fade-in">
      {/* Hero Section of About Page */}
      <div className="relative h-[60vh] bg-stone-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1920&auto=format&fit=crop" 
          alt="História da LuxHome" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#5D5447] via-transparent to-transparent opacity-90"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-md">Nossa História</h1>
          <p className="text-xl text-[#C7A97B] font-light tracking-wider">Mais do que imóveis, construímos legados.</p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container mx-auto px-4 py-20 max-w-5xl">
        <div className="bg-white p-12 md:p-20 rounded-3xl shadow-xl border border-stone-100 relative -mt-32 z-10">
          <div className="w-16 h-1 bg-[#C7A97B] mb-8"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#5D5447] mb-8">
            Onde a luz encontra o lar
          </h2>

          <div className="prose prose-stone prose-lg text-stone-600 leading-relaxed text-justify space-y-6">
            {settings.aboutHistory.split('\n').map((paragraph, idx) => (
              paragraph.trim() && <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-stone-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Heart className="w-12 h-12 text-[#C7A97B] mb-4" />
              <h3 className="font-bold text-[#5D5447] text-lg">Paixão por Servir</h3>
              <p className="text-sm text-stone-500 mt-2">Cuidamos de cada detalhe com amor e dedicação.</p>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-12 h-12 text-[#C7A97B] mb-4" />
              <h3 className="font-bold text-[#5D5447] text-lg">Integridade Absoluta</h3>
              <p className="text-sm text-stone-500 mt-2">Transparência do início ao fim da jornada.</p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-12 h-12 text-[#C7A97B] mb-4" />
              <h3 className="font-bold text-[#5D5447] text-lg">Excelência LuxHome</h3>
              <p className="text-sm text-stone-500 mt-2">30 anos realizando sonhos impossíveis.</p>
            </div>
          </div>
          
          <div className="mt-12 text-right">
            <p className="font-handwriting text-3xl text-[#5D5447] opacity-80" style={{ fontFamily: 'cursive' }}>Helena & Roberto</p>
            <p className="text-xs text-stone-400 uppercase tracking-widest mt-2">Fundadores</p>
          </div>
        </div>
      </div>
    </div>
  );
};
