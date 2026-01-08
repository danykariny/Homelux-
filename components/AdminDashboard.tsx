
import React, { useState, useEffect } from 'react';
import { Property, User, Visit, SiteSettings } from '../types';
import { 
  Plus, X, LayoutDashboard, Home, Settings, Trash2, Search, LogOut, ArrowLeft, 
  Upload, Image as ImageIcon, Users, Pencil, Calendar, 
  Eye, EyeOff, Save, Mail, Lock, Camera, MessageSquare, Send, Smartphone,
  Bed, Bath, Maximize2, MapPin, MessageCircle
} from 'lucide-react';
import { getAllVisits, deleteVisitFromDB } from '../services/db';

interface AdminDashboardProps {
  onAddProperty: (property: Property) => void;
  onUpdateProperty: (property: Property) => void;
  onNavigate: (view: string) => void;
  properties: Property[];
  onDeleteProperty: (id: number) => void;
  users: User[];
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => void;
  currentUser: User | null;
  onUpdateUser: (user: User) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  onAddProperty, 
  onUpdateProperty,
  onNavigate,
  properties,
  onDeleteProperty,
  users,
  settings,
  onUpdateSettings,
  currentUser,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [visits, setVisits] = useState<Visit[]>([]);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);
  const [adminEmail, setAdminEmail] = useState(currentUser?.email || '');
  const [adminPassword, setAdminPassword] = useState(currentUser?.password || '');
  
  // Estados para Edição/Cadastro de Imóveis
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);

  // Estados para o sistema de mensagens
  const [msgModalOpen, setMsgModalOpen] = useState(false);
  const [selectedUserForMsg, setSelectedUserForMsg] = useState<User | null>(null);
  const [customMsg, setCustomMsg] = useState('');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const totalValue = properties
    .filter(p => p.type === 'Venda')
    .reduce((acc, curr) => {
      const val = parseInt(curr.price.replace(/\D/g, '')) || 0;
      return acc + val;
    }, 0);

  const loadVisits = async () => {
    try {
      const loadedVisits = await getAllVisits();
      setVisits(loadedVisits.sort((a, b) => b.createdAt - a.createdAt));
    } catch (error) { console.error("Error loading visits", error); }
  };

  const handleDeleteVisit = async (id: number) => {
    if (confirm('Deseja excluir este agendamento?')) {
      await deleteVisitFromDB(id);
      loadVisits();
    }
  };

  useEffect(() => { loadVisits(); }, [activeTab]);

  const handleOpenPropertyModal = (property?: Property) => {
    if (property) {
      // Importante: criar uma cópia para evitar mutação direta antes do submit
      setEditingProperty({ ...property });
    } else {
      setEditingProperty({
        id: Date.now(),
        type: 'Venda',
        title: '',
        location: '',
        bedrooms: 0,
        bathrooms: 0,
        area: 0,
        description: '',
        price: '',
        imageUrl: '',
        images: [],
        features: []
      });
    }
    setIsPropertyModalOpen(true);
  };

  const handlePropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    // Sincroniza imageUrl com a primeira imagem se houver fotos na galeria
    const finalProperty = { 
      ...editingProperty,
      imageUrl: editingProperty.images?.[0] || editingProperty.imageUrl || ''
    } as Property;

    // Verifica se já existe pelo ID para decidir se adiciona ou atualiza
    const isExisting = properties.some(p => p.id === finalProperty.id);
    if (isExisting) {
      onUpdateProperty(finalProperty);
      alert("Imóvel alterado com sucesso e salvo permanentemente!");
    } else {
      onAddProperty(finalProperty);
      alert("Novo imóvel cadastrado e salvo permanentemente!");
    }
    
    setIsPropertyModalOpen(false);
    setEditingProperty(null);
  };

  const handlePropertyImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setEditingProperty(prev => ({
          ...prev,
          images: [...(prev?.images || []), base64]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePropertyImage = (index: number) => {
    setEditingProperty(prev => ({
      ...prev,
      images: prev?.images?.filter((_, i) => i !== index) || []
    }));
  };

  const handleUpdateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
        onUpdateUser({ ...currentUser, email: adminEmail, password: adminPassword });
        alert("Dados administrativos atualizados!");
    }
  };

  const handleOpenMsgModal = (user: User) => {
    setSelectedUserForMsg(user);
    setMsgModalOpen(true);
    setCustomMsg('');
  };

  const sendWhatsApp = (text: string) => {
    if (!selectedUserForMsg?.phone) return;
    const phone = selectedUserForMsg.phone.replace(/\D/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const sendEmail = (text: string) => {
    if (!selectedUserForMsg?.email) return;
    const subject = encodeURIComponent("LuxHome - Contato");
    const body = encodeURIComponent(text);
    window.location.href = `mailto:${selectedUserForMsg.email}?subject=${subject}&body=${body}`;
  };

  const handleOfficeImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettingsForm({ ...settingsForm, officeImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const SidebarItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
      <button 
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center justify-center lg:justify-start gap-4 px-0 lg:px-6 py-4 transition-all duration-300 group relative
          ${activeTab === id ? 'text-white' : 'text-[#C7A97B]/60 hover:text-white'}`}
      >
        {activeTab === id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C7A97B] rounded-r-full"></div>}
        <Icon className={`w-6 h-6 ${activeTab === id ? 'text-[#C7A97B]' : ''}`} />
        <span className="font-medium tracking-wide text-sm hidden lg:block">{label}</span>
      </button>
  );

  const StatCard = ({ title, value, icon: Icon, colorClass }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center justify-between">
       <div>
          <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-2xl font-bold text-[#5D5447]">{value}</h3>
       </div>
       <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}><Icon className="w-5 h-5" /></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F2F0E9] flex p-2 md:p-4 font-sans gap-2 md:gap-4 overflow-hidden relative">
      
      {/* Modal de Cadastro/Edição de Imóvel */}
      {isPropertyModalOpen && editingProperty && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-4xl p-8 shadow-2xl relative my-8">
            <button onClick={() => setIsPropertyModalOpen(false)} className="absolute top-6 right-6 text-stone-400 hover:text-stone-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-[#5D5447] mb-6 flex items-center gap-2">
              <Home className="w-6 h-6 text-[#C7A97B]" />
              {properties.some(p => p.id === editingProperty.id) ? 'Alterar Anúncio' : 'Novo Anúncio'}
            </h3>

            <form onSubmit={handlePropertySubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Título do Anúncio</label>
                  <input required value={editingProperty.title} onChange={e => setEditingProperty({...editingProperty, title: e.target.value})} className="w-full p-3 bg-stone-50 border rounded-xl" placeholder="Ex: Mansão Suspensa no Itaim" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Tipo</label>
                    <select value={editingProperty.type} onChange={e => setEditingProperty({...editingProperty, type: e.target.value as any})} className="w-full p-3 bg-stone-50 border rounded-xl">
                      <option value="Venda">Venda</option>
                      <option value="Aluguel">Aluguel</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Preço (R$)</label>
                    <input required value={editingProperty.price} onChange={e => setEditingProperty({...editingProperty, price: e.target.value})} className="w-full p-3 bg-stone-50 border rounded-xl" placeholder="R$ 1.500.000" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Localização Completa</label>
                  <input required value={editingProperty.location} onChange={e => setEditingProperty({...editingProperty, location: e.target.value})} className="w-full p-3 bg-stone-50 border rounded-xl" placeholder="Bairro, Cidade - Estado" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Quartos</label>
                    <input type="number" value={editingProperty.bedrooms} onChange={e => setEditingProperty({...editingProperty, bedrooms: parseInt(e.target.value)})} className="w-full p-3 bg-stone-50 border rounded-xl" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Banheiros</label>
                    <input type="number" value={editingProperty.bathrooms} onChange={e => setEditingProperty({...editingProperty, bathrooms: parseInt(e.target.value)})} className="w-full p-3 bg-stone-50 border rounded-xl" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Área (m²)</label>
                    <input type="number" value={editingProperty.area} onChange={e => setEditingProperty({...editingProperty, area: parseInt(e.target.value)})} className="w-full p-3 bg-stone-50 border rounded-xl" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-stone-400 uppercase mb-1 block">Descrição do Imóvel</label>
                  <textarea value={editingProperty.description} onChange={e => setEditingProperty({...editingProperty, description: e.target.value})} className="w-full p-3 bg-stone-50 border rounded-xl h-24 resize-none" placeholder="Detalhes que valorizam o imóvel..." />
                </div>
                
                <div>
                  <label className="text-xs font-bold text-stone-400 uppercase mb-2 block">Galeria de Imagens (Upload Permanente)</label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {editingProperty.images?.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border group">
                        <img src={img} className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removePropertyImage(idx)} className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                    <label className="aspect-square rounded-lg border-2 border-dashed border-stone-200 flex flex-col items-center justify-center cursor-pointer hover:border-[#C7A97B] text-stone-400 hover:text-[#C7A97B] transition-all">
                      <Plus className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase mt-1">Add</span>
                      <input type="file" multiple accept="image/*" className="hidden" onChange={handlePropertyImageUpload} />
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setIsPropertyModalOpen(false)} className="flex-1 py-4 bg-stone-100 text-stone-600 rounded-2xl font-bold hover:bg-stone-200 transition-all">Cancelar</button>
                  <button type="submit" className="flex-2 px-8 py-4 bg-[#5D5447] text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg">Salvar Anúncio Permanente</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Mensagens */}
      {msgModalOpen && selectedUserForMsg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#C7A97B]"></div>
            <button onClick={() => setMsgModalOpen(false)} className="absolute top-6 right-6 text-stone-400 hover:text-stone-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-[#5D5447] mb-1">Enviar Mensagem</h3>
              <p className="text-stone-400 text-sm">Para: <span className="text-[#C7A97B] font-bold">{selectedUserForMsg.name}</span></p>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3 block">Opções de Envio</label>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setCustomMsg(`Olá ${selectedUserForMsg.name}! Seja bem-vindo à LuxHome. Como podemos ajudar?`)} className="p-3 text-xs bg-stone-50 border rounded-xl hover:border-[#C7A97B] transition-all text-left">Padrão</button>
                  <button onClick={() => setCustomMsg('')} className="p-3 text-xs bg-stone-50 border rounded-xl hover:border-[#C7A97B] transition-all text-left">Personalizado</button>
                </div>
              </div>
              <textarea value={customMsg} onChange={(e) => setCustomMsg(e.target.value)} className="w-full p-4 bg-stone-50 border-none rounded-2xl text-sm h-32 outline-none focus:ring-2 ring-[#C7A97B]/20 transition-all resize-none" placeholder="Escreva aqui..." />
              <div className="flex gap-4">
                <button onClick={() => sendWhatsApp(customMsg)} disabled={!customMsg} className="flex-1 bg-[#25D366] text-white py-4 rounded-2xl font-bold hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"><Smartphone className="w-5 h-5" />WhatsApp</button>
                <button onClick={() => sendEmail(customMsg)} disabled={!customMsg} className="flex-1 bg-[#5D5447] text-white py-4 rounded-2xl font-bold hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"><Mail className="w-5 h-5" />Email</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <aside className="w-16 lg:w-64 bg-[#5D5447] rounded-2xl md:rounded-3xl flex flex-col py-8 shadow-xl text-white shrink-0 h-[calc(100vh-1rem)] md:h-[calc(100vh-2rem)] sticky top-2 md:top-4">
        <div className="px-0 lg:px-8 mb-12 flex items-center justify-center lg:justify-start gap-3">
           <div className="w-8 h-8 bg-[#C7A97B] rounded flex items-center justify-center text-[#5D5447] font-bold">L</div>
           <span className="font-bold text-lg hidden lg:block">LuxHome Admin</span>
        </div>
        <nav className="flex-1 space-y-1 px-1 lg:px-2">
           <SidebarItem id="dashboard" icon={LayoutDashboard} label="Visão Geral" />
           <SidebarItem id="properties" icon={Home} label="Imóveis" />
           <SidebarItem id="visits" icon={Calendar} label="Agendamentos" />
           <SidebarItem id="users" icon={Users} label="Usuários" />
           <SidebarItem id="settings" icon={Settings} label="Configurações" />
        </nav>
        <div className="px-1 lg:px-4 mt-auto">
            <button onClick={() => onNavigate('home')} className="w-full flex items-center justify-center gap-2 text-[#C7A97B]/60 hover:text-white py-2 text-xs font-bold uppercase"><LogOut className="w-4 h-4" /><span className="hidden lg:inline">Sair</span></button>
        </div>
      </aside>

      <main className="flex-1 rounded-2xl md:rounded-3xl overflow-hidden flex flex-col h-[calc(100vh-1rem)] md:h-[calc(100vh-2rem)] bg-transparent">
        <header className="px-4 md:px-8 py-4 md:py-6 flex items-center justify-between bg-transparent">
           <div>
             <h1 className="text-lg md:text-2xl font-bold text-[#5D5447]">Gestão LuxHome</h1>
             <p className="text-[10px] md:text-xs text-stone-500 uppercase tracking-widest">Controle de Anúncios e Usuários</p>
           </div>
           {activeTab === 'properties' && (
             <button onClick={() => handleOpenPropertyModal()} className="bg-[#C7A97B] text-white px-4 md:px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-[#b39366] transition-all shadow-md text-sm">
                <Plus className="w-4 h-4" />
                <span className="hidden md:block">Novo Imóvel</span>
             </button>
           )}
        </header>

        <div className="flex-1 overflow-y-auto px-2 md:px-8 pb-8 scroll-smooth">
           {activeTab === 'dashboard' && (
              <div className="animate-fade-in space-y-6">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard title="Imóveis" value={properties.length} icon={Home} colorClass="bg-blue-50 text-blue-600" />
                    <StatCard title="Valor Venda" value={formatCurrency(totalValue)} icon={LayoutDashboard} colorClass="bg-green-50 text-green-600" />
                    <StatCard title="Agendamentos" value={visits.length} icon={Calendar} colorClass="bg-purple-50 text-purple-600" />
                    <StatCard title="Usuários" value={users.length} icon={Users} colorClass="bg-orange-50 text-orange-600" />
                 </div>
                 <div className="p-12 text-center bg-white rounded-3xl border border-stone-200 shadow-sm">
                    <p className="text-stone-400 font-medium italic">Painel de controle centralizado. Selecione as abas laterais para gerenciar os dados.</p>
                 </div>
              </div>
           )}

           {activeTab === 'properties' && (
              <div className="space-y-4">
                 <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-[#5D5447]">Imóveis Cadastrados</h2>
                 </div>
                 <div className="grid grid-cols-1 gap-4">
                  {properties.map(p => (
                    <div key={p.id} className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border group hover:border-[#C7A97B] transition-all">
                        <img src={p.imageUrl} className="w-20 h-20 rounded-xl object-cover shadow-inner" />
                        <div className="flex-1">
                          <h4 className="font-bold text-[#5D5447] text-lg">{p.title}</h4>
                          <p className="text-xs text-stone-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {p.location}</p>
                          <div className="flex items-center gap-3 mt-1">
                             <span className="text-sm font-bold text-[#C7A97B]">{p.price}</span>
                             <span className="text-[10px] bg-stone-100 px-2 py-0.5 rounded uppercase font-bold text-stone-500">{p.type}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleOpenPropertyModal(p)} className="p-3 text-stone-400 hover:text-[#C7A97B] hover:bg-stone-50 rounded-xl transition-all"><Pencil className="w-5 h-5" /></button>
                          <button onClick={() => { if(confirm('Excluir anúncio permanentemente?')) onDeleteProperty(p.id); }} className="p-3 text-stone-400 hover:text-red-500 hover:bg-stone-50 rounded-xl transition-all"><Trash2 className="w-5 h-5" /></button>
                        </div>
                    </div>
                  ))}
                 </div>
              </div>
           )}

           {activeTab === 'visits' && (
               <div className="space-y-4">
                  <h2 className="text-xl font-bold text-[#5D5447]">Agendamentos Pendentes</h2>
                  {visits.length > 0 ? visits.map(v => (
                    <div key={v.id} className="bg-white p-4 rounded-xl flex items-center gap-4 shadow-sm border">
                        <img src={v.propertyImageUrl} className="w-16 h-16 rounded object-cover" />
                        <div className="flex-1">
                          <h4 className="font-bold text-[#5D5447]">{v.visitorName}</h4>
                          <p className="text-xs text-stone-400">Fone: {v.visitorPhone} • Imóvel: {v.propertyTitle}</p>
                          <span className="text-[10px] font-bold px-2 py-1 bg-purple-100 text-purple-600 rounded mt-1 inline-block">{new Date(v.date).toLocaleDateString()} às {v.time}</span>
                        </div>
                        <button onClick={() => handleDeleteVisit(v.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  )) : <div className="p-12 text-center bg-white rounded-xl text-stone-400 italic">Nenhum agendamento para hoje.</div>}
               </div>
           )}

           {activeTab === 'users' && (
               <div className="space-y-4">
                  <h2 className="text-xl font-bold text-[#5D5447] mb-6">Clientes Cadastrados</h2>
                  {users.map(u => (
                    <div key={u.id} className="bg-white p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4 shadow-sm border">
                       <div className="flex items-center gap-4 flex-1">
                         <div className="w-12 h-12 bg-[#5D5447] text-white rounded-full flex items-center justify-center font-bold text-lg">
                           {u.name.charAt(0).toUpperCase()}
                         </div>
                         <div>
                            <h4 className="font-bold text-[#5D5447]">{u.name}</h4>
                            <p className="text-xs text-stone-400">{u.email} • {u.phone}</p>
                         </div>
                       </div>
                       <button onClick={() => handleOpenMsgModal(u)} className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#C7A97B] text-white px-6 py-3 rounded-xl text-xs font-bold hover:shadow-lg transition-all"><MessageCircle className="w-4 h-4" /> Enviar Mensagem</button>
                    </div>
                  ))}
               </div>
           )}

           {activeTab === 'settings' && (
              <div className="space-y-8 max-w-4xl">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                     <h2 className="text-xl font-bold text-[#5D5447] mb-6 flex items-center gap-2"><Settings className="w-5 h-5 text-[#C7A97B]" /> Configurações Gerais</h2>
                     <form onSubmit={(e) => { e.preventDefault(); onUpdateSettings(settingsForm); alert('Configurações salvas!'); }} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div><label className="text-xs font-bold text-stone-400 uppercase">Nome da Empresa</label><input value={settingsForm.companyName} onChange={e => setSettingsForm({...settingsForm, companyName: e.target.value})} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                           <div><label className="text-xs font-bold text-stone-400 uppercase">WhatsApp (Sem formatação)</label><input value={settingsForm.whatsapp} onChange={e => setSettingsForm({...settingsForm, whatsapp: e.target.value})} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                        </div>
                        <div><label className="text-xs font-bold text-stone-400 uppercase">Endereço Principal</label><input value={settingsForm.address} onChange={e => setSettingsForm({...settingsForm, address: e.target.value})} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                        <div className="pt-4 border-t">
                           <h3 className="text-sm font-bold text-[#5D5447] mb-4">História da Empresa (Sobre)</h3>
                           <textarea value={settingsForm.aboutHistory} onChange={e => setSettingsForm({...settingsForm, aboutHistory: e.target.value})} className="w-full p-4 bg-stone-50 rounded-xl border h-40 resize-none text-sm leading-relaxed" />
                        </div>
                        <div className="pt-4 border-t">
                           <h3 className="text-sm font-bold text-[#5D5447] mb-4">Página de Contato (Sede)</h3>
                           <div className="space-y-4">
                              <div><label className="text-xs font-bold text-stone-400 uppercase">Frase de Destaque</label><input value={settingsForm.excellenceText} onChange={e => setSettingsForm({...settingsForm, excellenceText: e.target.value})} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                              <div>
                                <label className="text-xs font-bold text-stone-400 uppercase">Foto da Sede</label>
                                <div className="flex items-center gap-4 mt-1">
                                  {settingsForm.officeImage && <img src={settingsForm.officeImage} className="w-12 h-12 rounded object-cover border" />}
                                  <label className="flex-1 cursor-pointer bg-stone-50 p-3 rounded-xl border-2 border-dashed border-stone-200 hover:border-[#C7A97B] transition-all flex items-center justify-center gap-2 text-stone-500 text-sm">
                                    <Upload className="w-4 h-4" />
                                    <span>Trocar Imagem da Sede</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleOfficeImageUpload} />
                                  </label>
                                </div>
                              </div>
                           </div>
                        </div>
                        <button type="submit" className="bg-[#5D5447] text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg"><Save className="w-5 h-5" /> Salvar Conteúdo Permanente</button>
                     </form>
                  </div>

                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                     <h2 className="text-xl font-bold text-[#5D5447] mb-6 flex items-center gap-2"><Lock className="w-5 h-5 text-[#C7A97B]" /> Dados de Acesso</h2>
                     <form onSubmit={handleUpdateAdmin} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div><label className="text-xs font-bold text-stone-400 uppercase">E-mail Administrativo</label><input type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                           <div><label className="text-xs font-bold text-stone-400 uppercase">Nova Senha</label><input type="password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border" /></div>
                        </div>
                        <button type="submit" className="bg-[#C7A97B] text-white px-8 py-3 rounded-full font-bold hover:bg-[#b39366] transition-all">Atualizar Acesso</button>
                     </form>
                  </div>
              </div>
           )}
        </div>
      </main>
    </div>
  );
};
