
import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { FilterState } from '../types';

interface HeroProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop", // Modern Architecture
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920&auto=format&fit=crop", // Bright Pool House
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1920&auto=format&fit=crop"  // Garden/Glass Modern House
];

export const Hero: React.FC<HeroProps> = ({ filters, setFilters }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Transitions every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <header className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center bg-stone-900 overflow-visible mb-32">
      {/* Background Carousel */}
      <div className="absolute inset-0 overflow-hidden">
        {HERO_IMAGES.map((img, index) => (
            <div 
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            >
            <img 
                src={img} 
                alt={`Luxury Home ${index + 1}`} 
                className="w-full h-full object-cover opacity-70"
                loading="eager"
            />
            </div>
        ))}
         {/* Gradient Overlay */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/40 pointer-events-none"></div>
      </div>

      {/* Hero Text Content */}
      <div className="relative z-30 container mx-auto px-4 text-center pb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg tracking-tight">
          O Lar Perfeito Espera por Você
        </h1>
        <p className="text-xl md:text-2xl text-white font-light mb-8 tracking-wider">
          Encontre, Alugue ou Compre com Confiança
        </p>
      </div>

      {/* Floating Search Bar Container */}
      <div className="absolute bottom-0 translate-y-1/2 left-0 w-full px-4 z-40">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden border border-stone-200">
          
          {/* Header of Search Bar - Separation of Function */}
          <div className="bg-[#5D5447] px-5 py-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-[#C7A97B]" />
            <h3 className="text-white font-medium text-base">Buscar Imóveis</h3>
          </div>

          {/* Inputs Section */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            {/* Type Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-[#5D5447] uppercase tracking-wide">Tipo</label>
              <select 
                name="type" 
                value={filters.type} 
                onChange={handleChange}
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded text-sm text-stone-700 focus:outline-none focus:border-[#C7A97B] focus:bg-white transition-colors"
              >
                <option value="Todos">Todos</option>
                <option value="Venda">Venda</option>
                <option value="Aluguel">Aluguel</option>
              </select>
            </div>

            {/* Location Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-[#5D5447] uppercase tracking-wide">Localização</label>
              <input 
                type="text" 
                name="location"
                value={filters.location}
                onChange={handleChange}
                placeholder="Bairro ou região" 
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded text-sm text-stone-700 focus:outline-none focus:border-[#C7A97B] focus:bg-white transition-colors"
              />
            </div>

            {/* Price Filter */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-[#5D5447] uppercase tracking-wide">Preço Máximo</label>
              <input 
                type="number" 
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleChange}
                placeholder="R$" 
                className="w-full p-2 bg-stone-50 border border-stone-200 rounded text-sm text-stone-700 focus:outline-none focus:border-[#C7A97B] focus:bg-white transition-colors"
              />
            </div>

             {/* Search Button */}
             <div className="h-full">
               <button 
                 onClick={() => document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' })}
                 className="w-full h-[38px] bg-[#C7A97B] text-white rounded font-bold hover:bg-[#b39366] transition-all flex justify-center items-center gap-2 uppercase text-xs tracking-wide shadow-md"
               >
                 Buscar
               </button>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
};
