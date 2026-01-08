
import { Property, User } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 1,
    type: 'Venda',
    title: 'Casa Moderna com 3 Quartos',
    location: 'Bairro Jardim das Flores , São Paulo, SP',
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    description: 'Linda casa moderna com acabamento premium, cozinha planejada e área gourmet completa.',
    price: 'R$ 850.000',
    imageUrl: 'https://picsum.photos/id/1/800/600',
    images: ['https://picsum.photos/id/1/800/600', 'https://picsum.photos/id/2/800/600', 'https://picsum.photos/id/3/800/600'],
    features: ['Ar condicionado', 'Churrasqueira', 'Portão eletrônico', 'Mobiliado']
  },
  {
    id: 2,
    type: 'Venda',
    title: 'Apartamento Luxuoso Centro',
    location: 'Centro - Ed. Premium Tower , Divinopolis, Minas Gerais',
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    description: 'Apartamento de alto padrão com vista panorâmica, varanda gourmet e 2 vagas de garagem.',
    price: 'R$ 650.000',
    imageUrl: 'https://picsum.photos/id/10/800/600',
    images: ['https://picsum.photos/id/10/800/600', 'https://picsum.photos/id/11/800/600'],
    features: ['Armário cozinha', 'Armário quarto', 'Interfone', 'Sem Mobília']
  },
  {
    id: 3,
    type: 'Venda',
    title: 'Cobertura Duplex Vista Mar',
    location: 'Beira Mar - Ed. Ocean View , João Pessoa, Paraiba',
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    description: 'Cobertura duplex com piscina privativa, churrasqueira e vista deslumbrante para o mar.',
    price: 'R$ 1.200.000',
    imageUrl: 'https://picsum.photos/id/13/800/600',
    images: ['https://picsum.photos/id/13/800/600', 'https://picsum.photos/id/14/800/600'],
    features: ['Piscina', 'Ar condicionado', 'Mobiliado', 'Alarme']
  },
  {
    id: 4,
    type: 'Aluguel',
    title: 'Casa Condomínio Fechado',
    location: 'Condomínio Green Valley Edge City, São José do Rio Preto, SP',
    bedrooms: 3,
    bathrooms: 2,
    area: 150,
    description: 'Casa em condomínio com segurança 24h, área de lazer completa e jardim.',
    price: 'R$ 4.500',
    imageUrl: 'https://picsum.photos/id/15/800/600',
    images: ['https://picsum.photos/id/15/800/600', 'https://picsum.photos/id/16/800/600'],
    features: ['Portão eletrônico', 'Rua pavimentada', 'Parcialmente Mobiliado']
  },
  {
    id: 5,
    type: 'Aluguel',
    title: 'Apartamento Studio Mobiliado',
    location: 'Bairro Universitário, Belo Horizonte, Minas Gerais',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    description: 'Studio mobiliado e decorado, pronto para morar. Ideal para estudantes e profissionais.',
    price: 'R$ 2.200',
    imageUrl: 'https://picsum.photos/id/20/800/600',
    images: ['https://picsum.photos/id/20/800/600', 'https://picsum.photos/id/21/800/600'],
    features: ['Mobiliado', 'Interfone', 'Armário banheiro', 'Armário cozinha']
  },
  {
    id: 6,
    type: 'Venda',
    title: 'Casa Térrea com Piscina',
    location: 'Bairro Residencial Primavera , São Paulo, SP',
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
    description: 'Casa térrea espaçosa com piscina, churrasqueira e amplo quintal arborizado.',
    price: 'R$ 720.000',
    imageUrl: 'https://picsum.photos/id/28/800/600',
    images: ['https://picsum.photos/id/28/800/600', 'https://picsum.photos/id/29/800/600'],
    features: ['Piscina', 'Churrasqueira', 'Rua pavimentada', 'Lareira']
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'admin-001',
    name: 'Administrador',
    email: 'adimin@gmail.com',
    password: 'lux12345',
    phone: '(11) 99999-9999',
    isAdmin: true
  }
];
