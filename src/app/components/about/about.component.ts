import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  animations: [revealAnimation],
})
export class AboutComponent extends RevealBase {
  stats: Stat[] = [
    { value: '4+', label: 'năm kinh nghiệm lập trình' },
    { value: '3', label: 'công ty đã làm việc' },
    { value: '855', label: 'điểm TOEIC' },
    { value: '3', label: 'dự án doanh nghiệp lớn' },
  ];
}
