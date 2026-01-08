
import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

interface RecoverPasswordProps {
  onNavigate: (view: string) => void;
  onSendResetLink: (email: string) => void;
}

export const RecoverPassword: React.FC<RecoverPasswordProps> = ({ onNavigate, onSendResetLink }) => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulando envio de e-mail
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      onSendResetLink(email);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md w-full p-10 text-center relative">
        <button 
          onClick={() => onNavigate('login')}
          className="absolute top-6 left-6 text-stone-400 hover:text-[#5D5447] transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        {!isSent ? (
          <>
            <div className="w-20 h-20 bg-[#C7A97B]/20 rounded-full flex items-center justify-center mx-auto mb-8 text-[#C7A97B]">
              <Mail className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-[#5D5447] mb-4">Recuperar Conta</h1>
            <p className="text-stone-500 mb-8 leading-relaxed">
              Informe seu e-mail abaixo. Enviaremos um link seguro para você redefinir sua senha.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">E-mail cadastrado</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-4 bg-[#FAFAF9] rounded-xl border-none focus:ring-2 focus:ring-[#C7A97B] outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 bg-[#5D5447] text-white rounded-full font-bold shadow-lg transition-all transform hover:scale-[1.02] ${isLoading ? 'opacity-70' : 'hover:bg-[#4A4238]'}`}
              >
                {isLoading ? 'Enviando...' : 'Enviar Link de Recuperação'}
              </button>
            </form>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-[#5D5447] mb-4">E-mail Enviado!</h1>
            <p className="text-stone-500 mb-8 leading-relaxed">
              Verifique sua caixa de entrada. Enviamos as instruções de recuperação para <strong>{email}</strong>.
            </p>
            <div className="bg-blue-50 p-4 rounded-xl text-blue-800 text-sm mb-8 border border-blue-100">
              <strong>Dica de Teste:</strong> Como estamos em ambiente de demonstração, clique no botão abaixo para simular a abertura do link recebido no e-mail.
            </div>
            <button 
              onClick={() => onNavigate('reset')}
              className="w-full py-4 bg-[#C7A97B] text-white rounded-full font-bold shadow-lg hover:bg-[#b39366] transition-all transform hover:scale-[1.02]"
            >
              Simular Clique no Link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
