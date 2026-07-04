import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  animations: [revealAnimation],
})
export class ContactComponent extends RevealBase {
  year = new Date().getFullYear();
}
