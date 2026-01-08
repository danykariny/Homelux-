
import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { SiteSettings } from '../types';

interface ContactPageProps {
  settings: SiteSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const whatsappNumber = settings.whatsapp.replace(/\D/g, ''); 
  const whatsappMessage = encodeURIComponent(`Olá! Estou no site da ${settings.companyName} e gostaria de mais informações.`);

  return (
    <div className="bg-[#FAFAF9] min-h-screen pt-24 pb-12 animate-fade-in">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <span className="text-[#C7A97B] font-bold tracking-widest uppercase text-sm mb-2 block">Estamos aqui por você</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#5D5447] mb-6">Entre em Contato</h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Seja para comprar, alugar ou apenas tomar um café conosco, nossa equipe está pronta para atender você com a excelência {settings.companyName}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          <div className="space-y-6">
            
            <div className="bg-[#25D366] rounded-2xl p-8 shadow-xl text-white relative overflow-hidden group transform hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                   <div className="bg-white/20 p-3 rounded-full">
                     <MessageCircle className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-bold">WhatsApp Online</h3>
                </div>
                <p className="text-white/90 mb-8">
                  Atendimento instantâneo com nossos corretores especialistas. Clique abaixo para iniciar uma conversa.
                </p>
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-white text-[#25D366] px-6 py-3 rounded-full font-bold hover:bg-stone-100 transition-colors shadow-lg"
                >
                  Iniciar Conversa <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:border-[#C7A97B]/30 transition-colors">
                <div className="bg-stone-50 w-12 h-12 rounded-full flex items-center justify-center text-[#5D5447] mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-[#5D5447] mb-1">Telefone</h4>
                <p className="text-stone-500">{settings.phone}</p>
                <p className="text-xs text-stone-400 mt-1">Seg a Sex, 9h às 18h</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:border-[#C7A97B]/30 transition-colors">
                <div className="bg-stone-50 w-12 h-12 rounded-full flex items-center justify-center text-[#5D5447] mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-[#5D5447] mb-1">Email</h4>
                <p className="text-stone-500 text-sm break-all">{settings.email}</p>
                <p className="text-xs text-stone-400 mt-1">Respondemos em até 24h</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:border-[#C7A97B]/30 transition-colors md:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="bg-stone-50 w-12 h-12 rounded-full flex items-center justify-center text-[#5D5447] flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#5D5447] mb-1">Sede</h4>
                    <p className="text-stone-500">{settings.address}</p>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#C7A97B] text-sm font-bold mt-2 inline-block hover:underline"
                    >
                      Ver no Google Maps &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="bg-[#EEEAE4] rounded-[2.5rem] p-12 flex flex-col justify-center relative overflow-hidden shadow-xl min-h-[500px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C7A97B]/20 rounded-full translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#5D5447]/10 rounded-full -translate-x-10 translate-y-10"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-[#5D5447] mb-4">Visite nossa Sede</h2>
              <p className="text-stone-500 mb-8 leading-relaxed">
                {settings.officeDescription}
              </p>
              
              <div className="bg-white p-4 rounded-2xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
                 <img 
                   src={settings.officeImage} 
                   alt="Sede LuxHome" 
                   className="rounded-xl w-full h-64 object-cover"
                 />
                 <div className="mt-4 flex gap-3 items-center">
                   <div className="w-10 h-10 rounded-full bg-[#EEEAE4] flex items-center justify-center text-[#5D5447]">
                      <MapPin className="w-5 h-5" />
                   </div>
                   <div className="flex-1 space-y-2">
                     <p className="font-bold text-[#5D5447] text-sm">{settings.excellenceText}</p>
                     <div className="h-2 bg-[#EEEAE4] rounded w-1/2"></div>
                   </div>
                 </div>
              </div>

              <div className="mt-8 flex justify-end">
                  <div className="text-right">
                      <p className="font-bold text-[#5D5447] text-lg">{settings.companyName}</p>
                      <p className="text-sm text-stone-400 uppercase tracking-widest">Excelência em Atendimento</p>
                  </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
