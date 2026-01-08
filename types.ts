
export interface Property {
  id: number;
  type: 'Venda' | 'Aluguel';
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number; // in m²
  description: string;
  price: string;
  imageUrl: string; // Kept for backward compatibility (represents the cover image)
  images: string[]; // New: Array of base64 strings for the gallery
  videoUrl?: string;
  features: string[]; // New: Array of features (e.g., 'Ar Condicionado', 'Mobiliado')
}

export interface Visit {
  id: number;
  propertyId: number;
  propertyTitle: string;
  propertyImageUrl: string;
  visitorName: string;
  visitorPhone: string;
  date: string;
  time: string;
  createdAt: number;
}

export interface FilterState {
  type: string;
  location: string;
  minBedrooms: number;
  minPrice: string;
  maxPrice: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  password?: string; // Optional for safety in frontend display, but used for auth logic
  phone?: string;
  isAdmin: boolean;
}

export interface SiteSettings {
  id?: string; // usually 'default'
  companyName: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  aboutHistory: string;
  officeImage: string;
  officeDescription: string;
  excellenceText: string;
}
