import { Component } from '@angular/core';

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services: Service[] = [
    {
      id: 1,
      icon: '💍',
      title: 'Bodas',
      description: 'Bouquets, centros de mesa y decoraciones completas para el día más especial de tu vida.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 2,
      icon: '🎉',
      title: 'Eventos',
      description: 'Decoración floral para fiestas, cumpleaños, bautizos y celebraciones corporativas.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 3,
      icon: '💐',
      title: 'Ramos & Arreglos',
      description: 'Ramos personalizados, arreglos de temporada y canastas para regalar en cualquier ocasión.',
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 4,
      icon: '🏢',
      title: 'Empresas',
      description: 'Suscripciones semanales y decoración de espacios de oficina para mantener tu ambiente fresco.',
      image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 5,
      icon: '🕊️',
      title: 'Condolencias',
      description: 'Coronas y arreglos fúnebres elaborados con respeto y sensibilidad para acompañar en momentos difíciles.',
      image: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 6,
      icon: '🚚',
      title: 'Entrega a Domicilio',
      description: 'Llevamos tus flores a cualquier punto de la ciudad el mismo día. Pide antes del mediodía.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&auto=format&fit=crop',
    },
  ];
}
