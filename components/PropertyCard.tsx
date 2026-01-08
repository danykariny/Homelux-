import React from 'react';
import { Bed, Bath, Maximize2, MapPin, Video } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick }) => {
  // Use the first image from the gallery array, or fallback to the legacy imageUrl
  const displayImage = (property.images && property.images.length > 0) ? property.images[0] : property.imageUrl;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-stone-100 flex flex-col h-full group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => onClick(property)}>
        <img 
          src={displayImage} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold uppercase tracking-wide text-[#5D5447]">
          {property.type}
        </div>
        {property.videoUrl && (
          <div className="absolute bottom-4 right-4 bg-[#C7A97B] text-white p-2 rounded-full shadow-md animate-pulse">
            <Video className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 
          className="text-xl font-bold text-stone-800 mb-2 line-clamp-1 cursor-pointer hover:text-[#C7A97B] transition-colors"
          onClick={() => onClick(property)}
        >
          {property.title}
        </h3>
        
        <div className="flex items-center text-stone-500 mb-4 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-6 mb-4 text-stone-600 text-sm">
          <div className="flex items-center gap-2" title="Quartos">
            <Bed className="w-4 h-4" />
            <span className="font-semibold">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-2" title="Banheiros">
            <Bath className="w-4 h-4" />
            <span className="font-semibold">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-2" title="Área">
            <Maximize2 className="w-4 h-4" />
            <span className="font-semibold">{property.area}m²</span>
          </div>
        </div>

        <p className="text-stone-500 text-sm mb-6 line-clamp-2">
          {property.description}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-end justify-between">
          <div>
            <span className="text-xs text-stone-400 block mb-1">
              {property.type === 'Aluguel' ? 'Aluguel/mês' : 'Preço'}
            </span>
            <span className="text-2xl font-bold text-[#C7A97B]">
              {property.price}
            </span>
          </div>
          
          <button 
            onClick={() => onClick(property)}
            className="bg-[#5D5447] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#4A4238] transition-colors"
          >
            Ver Mais
          </button>
        </div>
      </div>
    </div>
  );
};