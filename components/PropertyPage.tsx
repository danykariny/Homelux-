
import React, { useState, useEffect } from 'react';
import { Property, SiteSettings, User } from '../types';
import { 
  MapPin, Bed, Bath, Maximize2, Share2, ArrowLeft, 
  Check, Calendar, MessageCircle, X, Clock 
} from 'lucide-react';
import { addVisitToDB, getAllVisits } from '../services/db';
import { LeafletMap } from './LeafletMap';

interface PropertyPageProps {
  property: Property;
  onBack: () => void;
  settings: SiteSettings;
  autoOpenSchedule?: boolean;
  user: User | null;
}

export const PropertyPage: React.FC<PropertyPageProps> = ({ property, onBack, settings, autoOpenSchedule, user }) => {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [scheduleData, setScheduleData] = useState({
    name: '',
    phone: '',
    date: '',
    time: ''
  });

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (autoOpenSchedule) {
      if (!user) {
        alert("Para realizar um agendamento, você precisa estar inscrito e ter feito login no site.");
        return;
      }
      setIsScheduleOpen(true);
    }
  }, [autoOpenSchedule, property.id, user]);

  const mainImage = property.images && property.images.length > 0 ? property.images[0] : property.imageUrl;
  
  const handleOpenSchedule = () => {
    if (!user) {
      alert("Acesso Restrito: Por favor, faça login ou cadastre-se para agendar uma visita.");
      return;
    }
    setIsScheduleOpen(true);
    // Reinicia dados para garantir campos limpos para o usuário (conforme solicitado anteriormente)
    setScheduleData({ name: '', phone: '', date: '', time: '' });
  };

  const handleWhatsAppContact = () => {
    if (!user) {
      alert("Acesso Restrito: Por favor, faça login ou cadastre-se para entrar em contato com nossos consultores.");
      return;
    }
    const phone = settings.whatsapp.replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Me chamo ${user.name} e gostaria de mais informações sobre o imóvel: ${property.title} (Código: LUX-${property.id}).`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!scheduleData.name || !scheduleData.phone || !scheduleData.date || !scheduleData.time) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    try {
        const allVisits = await getAllVisits();
        // Verifica se já existe agendamento para este DIA e HORA exatos (prevenção de conflitos)
        const hasConflict = allVisits.some(v => v.date === scheduleData.date && v.time === scheduleData.time);
        
        if (hasConflict) {
            alert("Sentimos muito, mas este horário já está reservado por outro cliente para este dia. Por favor, tente outro horário ou data.");
            return;
        }

        await addVisitToDB({
            propertyId: property.id,
            propertyTitle: property.title,
            propertyImageUrl: mainImage,
            visitorName: scheduleData.name,
            visitorPhone: scheduleData.phone,
            date: scheduleData.date,
            time: scheduleData.time,
            createdAt: Date.now()
        });
        alert("Visita agendada com sucesso! Nossa equipe entrará em contato para confirmar.");
        setIsScheduleOpen(false);
    } catch (error) {
        alert("Ocorreu um erro ao processar seu agendamento. Tente novamente.");
    }
  };

  // Horários restritos conforme solicitado: 08:00 às 17:00
  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  // Regra de horário futuro para o dia atual
  const availableTimeSlots = scheduleData.date === todayStr 
    ? timeSlots.filter(t => {
        const [hour] = t.split(':').map(Number);
        const currentHour = new Date().getHours();
        return hour > currentHour;
      })
    : timeSlots;

  return (
    <div className="bg-[#FAFAF9] min-h-screen pt-24 pb-12 animate-fade-in relative">
      {isScheduleOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl relative">
                <button onClick={() => setIsScheduleOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"><X className="w-6 h-6" /></button>
                <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-[#C7A97B]/20 rounded-full flex items-center justify-center mx-auto mb-3 text-[#C7A97B]"><Calendar className="w-6 h-6" /></div>
                    <h3 className="text-2xl font-bold text-[#5D5447]">Agendar Visita</h3>
                    <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest font-bold">Atendimento: 08h às 17h</p>
                </div>
                <form onSubmit={handleScheduleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-stone-600 mb-1">Seu Nome</label>
                        <input 
                          name="name" 
                          autoFocus
                          value={scheduleData.name} 
                          onChange={e => setScheduleData({...scheduleData, name: e.target.value})} 
                          type="text" 
                          className="w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 ring-[#C7A97B]/30" 
                          placeholder="Como gostaria de ser chamado?" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-600 mb-1">Telefone / WhatsApp</label>
                        <input 
                          name="phone" 
                          value={scheduleData.phone} 
                          onChange={e => setScheduleData({...scheduleData, phone: e.target.value})} 
                          type="tel" 
                          className="w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 ring-[#C7A97B]/30" 
                          placeholder="(00) 00000-0000" 
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-stone-600 mb-1">Data</label>
                            <input 
                              name="date" 
                              min={todayStr}
                              value={scheduleData.date} 
                              onChange={e => setScheduleData({...scheduleData, date: e.target.value, time: ''})} 
                              type="date" 
                              className="w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 ring-[#C7A97B]/30" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-stone-600 mb-1">Horário</label>
                            <select 
                              name="time" 
                              value={scheduleData.time} 
                              onChange={e => setScheduleData({...scheduleData, time: e.target.value})} 
                              className="w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 ring-[#C7A97B]/30"
                            >
                                <option value="">Escolher</option>
                                {availableTimeSlots.map(t => (
                                  <option key={t} value={t}>{t}</option>
                                ))}
                                {availableTimeSlots.length === 0 && scheduleData.date === todayStr && (
                                  <option disabled>Sem horários hoje</option>
                                )}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-[#5D5447] text-white py-4 rounded-xl font-bold hover:bg-[#4A4238] transition-all mt-4 shadow-xl transform active:scale-95">Confirmar Agendamento</button>
                </form>
            </div>
        </div>
      )}

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
             <button onClick={onBack} className="flex items-center text-stone-500 hover:text-[#5D5447] mb-4 text-sm font-medium"><ArrowLeft className="w-4 h-4 mr-1" /> Voltar</button>
             <h1 className="text-2xl md:text-3xl font-bold text-[#5D5447] mb-2">{property.title}</h1>
             <div className="flex items-center text-stone-500 text-sm">
                <span className="mr-2">Código: LUX-{property.id}</span>
                <span className="mx-2">•</span>
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-[#C7A97B]" />{property.location}</span>
             </div>
          </div>
          <div className="flex flex-col items-end">
            <h2 className="text-3xl font-bold text-[#5D5447]">{property.price}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[500px] mb-12 rounded-2xl overflow-hidden shadow-sm">
          <div className="col-span-1 md:col-span-2 row-span-2 relative"><img src={mainImage} className="w-full h-full object-cover" /></div>
          {property.images.slice(1, 3).map((img, i) => <div key={i} className="hidden md:block col-span-1 row-span-1"><img src={img} className="w-full h-full object-cover" /></div>)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="flex flex-wrap gap-8 py-6 border-y border-stone-200">
               <div className="flex items-center gap-3"><Maximize2 className="w-6 h-6 text-[#5D5447]" /><div><span className="block text-xl font-bold text-[#5D5447]">{property.area} m²</span><span className="text-sm text-stone-500">Área Útil</span></div></div>
               <div className="flex items-center gap-3"><Bed className="w-6 h-6 text-[#5D5447]" /><div><span className="block text-xl font-bold text-[#5D5447]">{property.bedrooms}</span><span className="text-sm text-stone-500">Quartos</span></div></div>
               <div className="flex items-center gap-3"><Bath className="w-6 h-6 text-[#5D5447]" /><div><span className="block text-xl font-bold text-[#5D5447]">{property.bathrooms}</span><span className="text-sm text-stone-500">Banheiros</span></div></div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#5D5447] mb-4">Sobre o Imóvel</h3>
              <p className="text-stone-600 leading-relaxed mb-12">{property.description}</p>
              
              {/* Mapa de Localização (Restaurado) */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#5D5447] flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-[#C7A97B]" />
                  Localização
                </h3>
                <div className="h-[400px] rounded-2xl overflow-hidden shadow-md border border-stone-100 bg-stone-100">
                  <LeafletMap address={property.location} />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
             <div className="bg-white p-6 rounded-xl shadow-lg border sticky top-24">
                <div className="mb-6 pb-6 border-b flex justify-between items-center"><span className="text-stone-500 font-medium">{property.type}</span><span className="text-2xl font-bold text-[#5D5447]">{property.price}</span></div>
                <div className="space-y-4">
                   <button onClick={handleOpenSchedule} className="w-full bg-[#2c3e50] text-white py-4 rounded-lg font-bold hover:bg-[#34495e] flex justify-center items-center gap-2 transition-all"><Calendar className="w-5 h-5" />Agendar visita</button>
                   <button onClick={handleWhatsAppContact} className="w-full bg-[#25D366] text-white py-4 rounded-lg font-bold hover:bg-[#20bd5a] flex justify-center items-center gap-2 transition-all"><MessageCircle className="w-5 h-5" />Quero mais informações</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
