import { Component } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  testimonials: Testimonial[] = [
    {
      name: 'María González',
      role: 'Novia — Boda 2024',
      quote: 'Floral Élite transformó nuestra boda. Cada detalle floral fue exactamente lo que soñé. El bouquet era tan hermoso que no quería soltarlo. ¡100% recomendados!',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Carlos Martínez',
      role: 'Gerente de Recursos Humanos',
      quote: 'Llevamos 2 años con su servicio de suscripción para la oficina. Las flores siempre llegan frescas y el equipo es muy profesional. Nuestros empleados las aman.',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Laura Sánchez',
      role: 'Organizadora de eventos',
      quote: 'Como event planner, necesito proveedores confiables. Floral Élite nunca me ha fallado: creatividad, puntualidad y flores de primerísima calidad. Mi proveedor favorito.',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      name: 'Diego Ramírez',
      role: 'Cliente recurrente',
      quote: 'Pedí un arreglo sorpresa para el aniversario de mis padres. Me asesoraron perfecto, quedó precioso y lo entregaron a tiempo. Mi mamá lloró de emoción.',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
  ];
}
