
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyCard } from './components/PropertyCard';
import { StepsSection } from './components/StepsSection';
import { Footer } from './components/Footer';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { RecoverPassword } from './components/RecoverPassword';
import { ResetPassword } from './components/ResetPassword';
import { AdminDashboard } from './components/AdminDashboard';
import { PropertyPage } from './components/PropertyPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Property, FilterState, User, SiteSettings } from './types';
import { AIChatBot } from './components/AIChatBot';
import { 
  initDB, 
  addPropertyToDB, 
  updatePropertyInDB, 
  deletePropertyFromDB, 
  getAllProperties,
  addUserToDB,
  updateUserInDB,
  getAllUsers,
  updateSettingsInDB,
  saveUserSession,
  getUserSession,
  getUserByEmail,
  DEFAULT_SETTINGS
} from './services/db';

const App: React.FC = () => {
  const [view, setView] = useState('home'); 
  const [user, setUser] = useState<User | null>(getUserSession());
  const [showAll, setShowAll] = useState(false);
  
  const [properties, setProperties] = useState<Property[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [isLoadingDB, setIsLoadingDB] = useState(true);

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [autoOpenSchedule, setAutoOpenSchedule] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const [filters, setFilters] = useState<FilterState>({
    type: 'Todos',
    location: '',
    minBedrooms: 0,
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    let isMounted = true;
    
    const loadData = async () => {
      try {
        const data = await initDB();
        if (isMounted) {
          setProperties([...data.properties].reverse());
          setUsers(data.users);
          setSettings(data.settings);
        }
      } catch (error) {
        console.error("Falha ao carregar dados, usando fallback:", error);
      } finally {
        if (isMounted) {
          setTimeout(() => setIsLoadingDB(false), 100);
        }
      }
    };

    loadData();
    return () => { isMounted = false; };
  }, []);

  const handleLogin = (u: User) => { setUser(u); saveUserSession(u); setView('home'); };
  const handleLogout = () => { setUser(null); saveUserSession(null); setView('home'); };
  const handleSignup = async (u: User) => { await addUserToDB(u); setUsers(p => [...p, u]); setUser(u); saveUserSession(u); setView('home'); };
  
  const handleNavigation = (target: string) => {
    setSelectedProperty(null); 
    setAutoOpenSchedule(false);
    if (target === 'properties') { setView('home'); setShowAll(true); setTimeout(() => document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' }), 100); }
    else { setView(target); }
    window.scrollTo(0, 0);
  };

  const handleSendResetLink = async (email: string) => { setResetEmail(email); };
  const handleResetComplete = async (pass: string) => {
    if (resetEmail) {
      const u = await getUserByEmail(resetEmail);
      if (u) { 
        await updateUserInDB({ ...u, password: pass }); 
        const list = await getAllUsers(); 
        setUsers(list); 
        setResetEmail(''); 
      }
    }
  };

  const normalize = (str: string) => str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() : "";

  const filteredProperties = properties.filter(p => {
    const search = normalize(filters.location);
    if (filters.type !== 'Todos' && p.type !== filters.type) return false;
    if (search && !normalize(p.title).includes(search) && !normalize(p.location).includes(search)) return false;
    if (filters.maxPrice && parseInt(p.price.replace(/\D/g, '')) > parseInt(filters.maxPrice)) return false;
    return true;
  });

  const displayedProperties = showAll ? filteredProperties : filteredProperties.slice(0, 6);

  if (isLoadingDB) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#C7A97B] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#C7A97B] font-bold tracking-widest uppercase text-xs">LuxHome está carregando...</p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    if (selectedProperty) {
      return (
        <PropertyPage 
          property={selectedProperty} 
          onBack={() => setSelectedProperty(null)} 
          settings={settings} 
          autoOpenSchedule={autoOpenSchedule} 
          user={user} 
        />
      );
    }

    switch (view) {
      case 'about': return <AboutPage settings={settings} />;
      case 'contact': return <ContactPage settings={settings} />;
      case 'login': return <Login onLogin={handleLogin} onNavigate={handleNavigation} users={users} />;
      case 'signup': return <Signup onSignup={handleSignup} onNavigate={handleNavigation} />;
      case 'recover': return <RecoverPassword onNavigate={handleNavigation} onSendResetLink={handleSendResetLink} />;
      case 'reset': return <ResetPassword onNavigate={handleNavigation} onResetComplete={handleResetComplete} />;
      case 'admin': return (
        <AdminDashboard 
          onAddProperty={async (p) => { await addPropertyToDB(p); setProperties([...(await getAllProperties())].reverse()); }} 
          onUpdateProperty={async (p) => { await updatePropertyInDB(p); setProperties([...(await getAllProperties())].reverse()); }} 
          onNavigate={handleNavigation} 
          properties={properties} 
          onDeleteProperty={async (id) => { await deletePropertyFromDB(id); setProperties([...(await getAllProperties())].reverse()); }} 
          users={users} 
          settings={settings} 
          onUpdateSettings={async (s) => { await updateSettingsInDB(s); setSettings(s); }} 
          currentUser={user} 
          onUpdateUser={async (u) => { await updateUserInDB(u); if(user?.id === u.id) setUser(u); saveUserSession(u); }} 
        />
      );
      default: return (
        <>
          <Hero filters={filters} setFilters={setFilters} />
          <main id="imoveis" className="pt-32 pb-24 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-[#5D5447] mb-4">
                    {showAll ? 'Todos os Imóveis' : 'Imóveis em Destaque'}
                  </h2>
                  <div className="w-24 h-1 bg-[#C7A97B] mx-auto"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedProperties.map(p => <PropertyCard key={p.id} property={p} onClick={setSelectedProperty} />)}
              </div>
              {!showAll && filteredProperties.length > 6 && (
                <div className="mt-12 text-center">
                  <button onClick={() => setShowAll(true)} className="bg-[#5D5447] text-white px-8 py-3 rounded-full font-bold hover:bg-[#4A4238] transition-all">Ver Todos os Imóveis</button>
                </div>
              )}
            </div>
          </main>
          <StepsSection />
        </>
      );
    }
  };

  const isPublicView = view !== 'login' && view !== 'signup' && view !== 'recover' && view !== 'reset' && view !== 'admin';

  return (
    <div className="min-h-screen font-sans bg-[#FAFAF9]">
      {isPublicView && (
        <Navbar user={user} onNavigate={handleNavigation} onLogout={handleLogout} />
      )}
      {renderView()}
      {isPublicView && (
        <Footer settings={settings} />
      )}
      {isPublicView && (
        <AIChatBot properties={properties} onAction={(n, a) => {
          if (n === 'ir_para_sessao') handleNavigation(a.destino);
          if (n === 'visualizar_imovel' || n === 'agendar_visita') { 
            const p = properties.find(x => x.id === a.id); 
            if(p) { setSelectedProperty(p); if(n === 'agendar_visita') setAutoOpenSchedule(true); } 
          }
        }} />
      )}
    </div>
  );
};

export default App;
