import React from 'react';
import { Property } from '../types';
import { X, MapPin, Bed, Bath, Maximize2, Video } from 'lucide-react';
import { LeafletMap } from './LeafletMap';

interface PropertyDetailsModalProps {
  property: Property;
  onClose: () => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({ property, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl animate-fade-in relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white text-stone-800"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left: Image & Info */}
        <div className="md:w-1/2 flex flex-col overflow-y-auto">
          <div className="h-64 md:h-80 relative flex-shrink-0">
             <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
             <div className="absolute top-4 left-4 bg-[#C7A97B] text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
               {property.type}
             </div>
          </div>
          
          <div className="p-8">
            <h2 className="text-2xl font-bold text-[#5D5447] mb-2">{property.title}</h2>
            <div className="flex items-center text-stone-500 mb-6">
              <MapPin className="w-5 h-5 mr-2 text-[#C7A97B]" />
              <span className="text-lg">{property.location}</span>
            </div>

            <div className="flex gap-8 mb-8 border-y border-stone-100 py-6">
              <div className="text-center">
                <Bed className="w-6 h-6 mx-auto mb-2 text-stone-400" />
                <span className="block font-bold text-[#5D5447]">{property.bedrooms}</span>
                <span className="text-xs text-stone-400">Quartos</span>
              </div>
              <div className="text-center">
                <Bath className="w-6 h-6 mx-auto mb-2 text-stone-400" />
                <span className="block font-bold text-[#5D5447]">{property.bathrooms}</span>
                <span className="text-xs text-stone-400">Banheiros</span>
              </div>
              <div className="text-center">
                <Maximize2 className="w-6 h-6 mx-auto mb-2 text-stone-400" />
                <span className="block font-bold text-[#5D5447]">{property.area}m²</span>
                <span className="text-xs text-stone-400">Área</span>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-[#5D5447] mb-2">Sobre o imóvel</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                {property.description}
              </p>

              {property.videoUrl && (
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-bold text-[#5D5447] mb-3">
                    <Video className="w-5 h-5" />
                    Tour Virtual
                  </h4>
                  <div className="bg-black rounded-xl overflow-hidden shadow-lg aspect-video">
                    <video 
                      src={property.videoUrl} 
                      controls 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mt-auto pt-4">
              <div>
                <span className="block text-sm text-stone-400">Valor Total</span>
                <span className="text-3xl font-bold text-[#C7A97B]">{property.price}</span>
              </div>
              <button className="bg-[#5D5447] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#4A4238] transition-colors">
                Tenho Interesse
              </button>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="md:w-1/2 bg-stone-100 min-h-[300px] md:min-h-full relative hidden md:block">
           {/* Leaflet Custom Map */}
           <LeafletMap address={property.location} />
        </div>
      </div>
    </div>
  );
};