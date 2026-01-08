
import React, { useState } from 'react';
import { Lock, ArrowLeft, CheckCircle, Eye, EyeOff } from 'lucide-react';

interface ResetPasswordProps {
  onNavigate: (view: string) => void;
  onResetComplete: (password: string) => void;
}

export const ResetPassword: React.FC<ResetPasswordProps> = ({ onNavigate, onResetComplete }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    onResetComplete(password);
    setIsDone(true);
    setTimeout(() => {
      onNavigate('login');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md w-full p-10 text-center relative">
        {!isDone ? (
          <>
            <div className="w-20 h-20 bg-[#5D5447]/10 rounded-full flex items-center justify-center mx-auto mb-8 text-[#5D5447]">
              <Lock className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-[#5D5447] mb-4">Nova Senha</h1>
            <p className="text-stone-500 mb-8 leading-relaxed">
              Crie uma senha forte e segura para proteger sua conta LuxHome.
            </p>

            {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="relative">
                <label className="block text-sm font-medium text-stone-600 mb-2">Nova Senha</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all pr-12"
                    placeholder="********"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-stone-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">Confirmar Nova Senha</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                  placeholder="********"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#5D5447] text-white rounded-full font-bold shadow-lg hover:bg-[#4A4238] transition-all transform hover:scale-[1.02]"
              >
                Alterar Senha
              </button>
            </form>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-[#5D5447] mb-4">Senha Alterada!</h1>
            <p className="text-stone-500 mb-8 leading-relaxed">
              Sua senha foi redefinida com sucesso. Redirecionando para o login em instantes...
            </p>
            <div className="flex justify-center">
              <div className="w-8 h-8 border-4 border-[#C7A97B] border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
