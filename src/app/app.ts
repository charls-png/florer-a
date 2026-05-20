import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { About } from './components/about/about';
import { Testimonials } from './components/testimonials/testimonials';
import { WhatsappButton } from './components/whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Services, About, Testimonials, WhatsappButton],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
