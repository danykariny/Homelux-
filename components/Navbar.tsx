import React, { useState } from 'react';
import { Home, Menu, X, Plus, User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onNavigate, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (view: string) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-black/60 to-transparent py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 text-white cursor-pointer group"
          onClick={() => handleNav('home')}
        >
          <Home className="w-8 h-8 text-[#C7A97B] group-hover:text-white transition-colors" />
          <span className="text-2xl font-bold tracking-tight">LuxHome</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white/90 font-medium text-sm tracking-wide">
          <button onClick={() => handleNav('home')} className="hover:text-[#C7A97B] transition-colors uppercase">Início</button>
          <button onClick={() => handleNav('properties')} className="hover:text-[#C7A97B] transition-colors uppercase">Imóveis</button>
          <button onClick={() => handleNav('about')} className="hover:text-[#C7A97B] transition-colors uppercase">Sobre</button>
          <button onClick={() => handleNav('contact')} className="hover:text-[#C7A97B] transition-colors uppercase">Contato</button>
          
          {user ? (
            <div className="flex items-center gap-4 ml-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#C7A97B] rounded-full flex items-center justify-center text-white font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                {user.isAdmin && <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded uppercase tracking-wider">Admin</span>}
              </div>
              
              {user.isAdmin && (
                 <button 
                  onClick={() => handleNav('admin')}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-[#C7A97B] hover:border-[#C7A97B] text-white px-4 py-2 rounded transition-all text-xs uppercase"
                >
                  <Plus className="w-4 h-4" />
                  <span>Painel</span>
                </button>
              )}
              
              <button 
                onClick={onLogout}
                className="text-white/80 hover:text-white"
                title="Sair"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => handleNav('login')}
              className="flex items-center gap-2 bg-[#C7A97B] hover:bg-[#b39366] text-white px-6 py-2 rounded transition-all shadow-md uppercase text-xs font-bold"
            >
              <UserIcon className="w-4 h-4" />
              <span>Entrar</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#5D5447] text-white p-4 shadow-xl z-50">
          <div className="flex flex-col gap-4">
            <button className="text-left py-2 border-b border-white/10 uppercase font-medium" onClick={() => handleNav('home')}>Início</button>
            <button className="text-left py-2 border-b border-white/10 uppercase font-medium" onClick={() => handleNav('properties')}>Imóveis</button>
            <button className="text-left py-2 border-b border-white/10 uppercase font-medium" onClick={() => handleNav('about')}>Sobre</button>
            <button className="text-left py-2 border-b border-white/10 uppercase font-medium" onClick={() => handleNav('contact')}>Contato</button>
            
            {user ? (
              <>
                 <div className="py-2 mt-2 flex items-center justify-between">
                   <span className="font-bold">Olá, {user.name}</span>
                   <button onClick={onLogout}><LogOut className="w-5 h-5"/></button>
                 </div>
                 {user.isAdmin && (
                   <button onClick={() => handleNav('admin')} className="text-left py-2 flex items-center gap-2 text-[#C7A97B]">
                     <Plus className="w-4 h-4" /> Painel Admin
                   </button>
                 )}
              </>
            ) : (
              <button onClick={() => handleNav('login')} className="w-full text-left py-2 flex items-center gap-2 font-bold text-[#C7A97B]">
                <UserIcon className="w-4 h-4" /> Entrar / Cadastrar
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};