import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  animations: [revealAnimation],
})
export class EducationComponent extends RevealBase {
  interests = ['Du lịch', 'Bóng đá', 'Xem phim', 'Học ngôn ngữ mới'];
}
