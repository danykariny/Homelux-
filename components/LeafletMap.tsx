
import React, { useEffect, useRef } from 'react';

interface LeafletMapProps {
  address: string;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({ address }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapContainerRef.current || mapInstanceRef.current) return;

    // Inicialização focada no Brasil com visual limpo
    const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
    }).setView([-14.235, -51.925], 4);

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    const resizeObserver = new ResizeObserver(() => {
      if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
        resizeObserver.disconnect();
        map.remove();
        mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const L = (window as any).L;
    const map = mapInstanceRef.current;
    if (!map || !L || !address) return;

    // Limpa elementos anteriores para evitar sobreposição em atualizações do admin
    markersRef.current.forEach(layer => map.removeLayer(layer));
    markersRef.current = [];

    const updateMapWithResult = (data: any, precision: 'exact' | 'approx') => {
        const lat = parseFloat(data.lat);
        const lon = parseFloat(data.lon);
        
        const markerIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color: #5D5447; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3);"></div>`,
            iconSize: [16, 16], iconAnchor: [8, 8]
        });

        const marker = L.marker([lat, lon], { icon: markerIcon }).addTo(map)
            .bindPopup(`<div class="text-sm font-sans text-stone-700 p-1"><b>Localização do Imóvel</b><br>${address}</div>`);

        // Círculo de área aproximada para dar contexto visual de "bairro"
        const circle = L.circle([lat, lon], { 
          color: '#C7A97B', 
          fillColor: '#C7A97B', 
          fillOpacity: 0.15, 
          weight: 1, 
          radius: precision === 'exact' ? 100 : 300 
        }).addTo(map);

        markersRef.current.push(marker, circle);
        
        // Ajusta o zoom: 17 para locais exatos, 15 para bairros/áreas
        map.setView([lat, lon], precision === 'exact' ? 17 : 15, { animate: true });
    };

    const performSearch = (query: string, attempt: number) => {
        const encodedQuery = encodeURIComponent(query);
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodedQuery}&countrycodes=br&addressdetails=1&limit=1`)
            .then(res => res.json())
            .then(data => {
                if (data.length > 0) {
                    // Se achamos algo, verificamos se é um ponto exato ou área
                    const isApprox = attempt > 1 || !data[0].type.includes('house');
                    updateMapWithResult(data[0], isApprox ? 'approx' : 'exact');
                } else if (attempt < 4) {
                    // LÓGICA DE FALLBACK: Tenta simplificar o endereço se falhar
                    let nextQuery = "";
                    const parts = address.split(/[,-]/).map(p => p.trim());

                    if (attempt === 1) {
                        // REMOVE "Ed.", "Cond.", etc que bloqueiam a busca do Nominatim
                        nextQuery = address.replace(/(Ed\.|Edifício|Cond\.|Condomínio|Residencial|Apartamento|Tower|View|Beira Mar)\s+/gi, '').trim();
                    } 
                    else if (attempt === 2) {
                        // Tenta apenas o BAIRRO + CIDADE + ESTADO
                        if (parts.length >= 2) {
                          nextQuery = `${parts[0]}, ${parts[parts.length - 1]}`;
                        }
                    }
                    else if (attempt === 3) {
                        // Tenta apenas a CIDADE + ESTADO (Último recurso para não dar erro)
                        nextQuery = parts[parts.length - 1];
                    }

                    if (nextQuery && nextQuery !== query) {
                        performSearch(`${nextQuery}, Brasil`, attempt + 1);
                    }
                }
            })
            .catch(err => console.error("Erro na busca do mapa:", err));
    };

    // Inicia a busca sempre adicionando "Brasil" para restringir ao país
    performSearch(`${address}, Brasil`, 1);
  }, [address]);

  return (
    <div className="w-full h-full relative bg-stone-100 z-0">
      <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '100%', backgroundColor: '#f5f5f4' }} />
      <div className="absolute bottom-2 left-2 bg-white/80 backdrop-blur-md px-2 py-1 rounded text-[10px] text-[#5D5447] font-bold uppercase tracking-widest z-[500] pointer-events-none shadow-sm border border-stone-200">
        Mapa Sincronizado
      </div>
    </div>
  );
};
