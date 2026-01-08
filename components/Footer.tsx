
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer id="contato" className="bg-[#4A4238] text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Fale Conosco</h2>
        <p className="text-white/70 mb-12">
          Entre em contato e encontre seu imóvel dos sonhos
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Telefone</h4>
            <p className="text-white/70">{settings.phone}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Email</h4>
            <p className="text-white/70">{settings.email}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Endereço</h4>
            <p className="text-white/70">{settings.address}</p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-sm text-white/50">
          © 2025 {settings.companyName}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
