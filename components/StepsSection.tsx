import React, { useState } from 'react';
import { Lightbulb, PenTool, Key } from 'lucide-react';

export const StepsSection: React.FC = () => {
  return (
    <section className="bg-[#EEEAE4] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5D5447] mb-4">
            Transforme Seu Jeito de Viver em Três Passos Simples
          </h2>
          <p className="text-stone-600">
            Processo fácil e transparente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white p-8 rounded-2xl text-center shadow-sm h-full flex flex-col items-center">
            <div className="w-20 h-20 bg-[#C7A97B]/20 rounded-full flex items-center justify-center mb-6 text-[#C7A97B]">
              <Lightbulb className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#5D5447] mb-4">Consultoria Personalizada</h3>
            <p className="text-stone-500 leading-relaxed">
              Entendemos suas necessidades para encontrar o imóvel perfeito para comprar ou alugar.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-8 rounded-2xl text-center shadow-sm h-full flex flex-col items-center">
            <div className="w-20 h-20 bg-[#C7A97B]/20 rounded-full flex items-center justify-center mb-6 text-[#C7A97B]">
              <PenTool className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#5D5447] mb-4">Visitação e Negociação</h3>
            <p className="text-stone-500 leading-relaxed">
              Acompanhamos todas as visitas, ajudamos na negociação e esclarecemos toda documentação.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-8 rounded-2xl text-center shadow-sm h-full flex flex-col items-center">
            <div className="w-20 h-20 bg-[#C7A97B]/20 rounded-full flex items-center justify-center mb-6 text-[#C7A97B]">
              <Key className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#5D5447] mb-4">Entrega e Pós-venda</h3>
            <p className="text-stone-500 leading-relaxed">
              Garantimos a entrega do imóvel e apoio contínuo para sua total satisfação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};