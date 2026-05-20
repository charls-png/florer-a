import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  features = [
    {
      icon: '🌸',
      title: 'Flores frescas a diario',
      text: 'Surtimos nuestro stock cada mañana directamente del mercado de flores.',
    },
    {
      icon: '✂️',
      title: 'Diseño personalizado',
      text: 'Cada arreglo se adapta a tu estilo, paleta de colores y presupuesto.',
    },
    {
      icon: '⏰',
      title: 'Entrega puntual',
      text: 'Cumplimos los tiempos acordados porque tus momentos no esperan.',
    },
    {
      icon: '💚',
      title: 'Compromiso ecológico',
      text: 'Empaques biodegradables y proveedores con prácticas sostenibles.',
    },
  ];
}
