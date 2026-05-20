import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  imports: [],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.scss',
})
export class WhatsappButton {
  readonly whatsappUrl = 'https://wa.me/521234567890?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20de%20flores%20%F0%9F%8C%B8';
}
