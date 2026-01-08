import React, { useState } from 'react';
import { User } from '../types';

interface SignupProps {
  onSignup: (user: User) => void;
  onNavigate: (view: string) => void;
}

export const Signup: React.FC<SignupProps> = ({ onSignup, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword || !phone) {
      setError('Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      password,
      isAdmin: false
    };

    onSignup(newUser);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side - Visual */}
        <div className="md:w-1/2 bg-[#EEEAE4] p-12 flex flex-col justify-center relative overflow-hidden order-1 md:order-2">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#5D5447]/10 rounded-full -translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#C7A97B]/20 rounded-full translate-x-10 translate-y-10"></div>
          
          <div className="relative z-10 text-right">
             <div className="bg-white p-4 rounded-2xl shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500 mb-8 ml-auto w-3/4">
               <img 
                 src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                 alt="Signup Visual" 
                 className="rounded-xl w-full h-40 object-cover"
               />
            </div>
            <h2 className="text-3xl font-bold text-[#5D5447] mb-2">Junte-se a nós</h2>
            <p className="text-stone-500">Crie sua conta e encontre seu lar.</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white order-2 md:order-1">
          <div className="text-left mb-8 md:mb-16">
            <button onClick={() => onNavigate('home')} className="text-stone-400 hover:text-[#5D5447]">
              &larr; Voltar
            </button>
          </div>

          <h1 className="text-3xl font-bold text-[#5D5447] mb-2">Cadastrar</h1>
          <p className="text-stone-500 mb-8">Crie uma conta, é grátis.</p>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Nome Completo</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                placeholder="Seu nome"
              />
            </div>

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
              <label className="block text-sm font-medium text-stone-600 mb-2">Telefone (WhatsApp)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                placeholder="(00) 00000-0000"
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

            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Confirmar Senha</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                placeholder="********"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-[#C7A97B] text-white rounded-full font-bold shadow-lg hover:bg-[#b39366] transition-all transform hover:scale-[1.02] mt-4"
            >
              Cadastrar
            </button>
          </form>

          <p className="mt-8 text-center text-stone-500 text-sm">
            Já tem uma conta? <button onClick={() => onNavigate('login')} className="text-[#5D5447] font-bold">Log In</button>
          </p>
        </div>
      </div>
    </div>
  );
};