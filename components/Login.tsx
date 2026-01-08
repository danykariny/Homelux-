
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigate: (view: string) => void;
  users: User[];
}

export const Login: React.FC<LoginProps> = ({ onLogin, onNavigate, users }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
       setError('Por favor preencha todos os campos.');
       return;
    }

    // Check "database"
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      onLogin(foundUser);
    } else {
      setError('Email ou senha inválidos.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side - Visual */}
        <div className="md:w-1/2 bg-[#EEEAE4] p-12 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C7A97B]/20 rounded-full translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#5D5447]/10 rounded-full -translate-x-10 translate-y-10"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-[#5D5447] mb-2">Bem-vindo</h2>
            <p className="text-stone-500 mb-8">Faça login com segurança na LuxHome.</p>
            
            <div className="bg-white p-4 rounded-2xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <img 
                 src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                 alt="Login Visual" 
                 className="rounded-xl w-full h-48 object-cover"
               />
               <div className="mt-4 flex gap-2">
                 <div className="w-8 h-8 rounded-full bg-[#EEEAE4]"></div>
                 <div className="flex-1 space-y-2">
                   <div className="h-2 bg-[#EEEAE4] rounded w-3/4"></div>
                   <div className="h-2 bg-[#EEEAE4] rounded w-1/2"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white">
          <div className="text-right mb-8 md:mb-16">
            <button onClick={() => onNavigate('home')} className="text-stone-400 hover:text-[#5D5447]">
              Voltar ao site
            </button>
          </div>

          <h1 className="text-3xl font-bold text-[#5D5447] mb-8">Login</h1>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                placeholder="seu@email.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                placeholder="********"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-[#5D5447] text-white rounded-full font-bold shadow-lg hover:bg-[#4A4238] transition-all transform hover:scale-[1.02]"
            >
              Entrar
            </button>

            <button 
              type="button"
              onClick={() => onNavigate('signup')}
              className="w-full py-4 bg-transparent border-2 border-[#5D5447] text-[#5D5447] rounded-full font-bold hover:bg-[#5D5447] hover:text-white transition-all"
            >
              Criar Conta
            </button>
          </form>

          <p className="mt-8 text-center text-stone-500 text-sm">
            Esqueceu sua senha? <button onClick={() => onNavigate('recover')} className="text-[#C7A97B] font-semibold hover:underline">Recuperar</button>
          </p>
        </div>
      </div>
    </div>
  );
};
