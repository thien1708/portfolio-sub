import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { heroSequence } from '../../animations/reveal.animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  animations: [heroSequence],
  host: { '[@heroSequence]': '' },
})
export class HeroComponent {
  stackTags = ['Java', 'Spring Boot', 'Angular', 'Oracle / MySQL', 'Kafka', 'gRPC'];

  scrollToProjects(): void {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact(): void {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
