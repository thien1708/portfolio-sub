import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';

interface PipelineStage {
  id: string;
  label: string;
}

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent implements OnInit {
  stages: PipelineStage[] = [
    { id: 'hero', label: 'Mở đầu' },
    { id: 'about', label: 'Giới thiệu' },
    { id: 'skills', label: 'Kỹ năng' },
    { id: 'experience', label: 'Kinh nghiệm' },
    { id: 'projects', label: 'Dự án' },
    { id: 'education', label: 'Học vấn' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  progress = 0;
  activeStage = 'hero';
  menuOpen = false;

  ngOnInit(): void {
    this.updateProgress();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateProgress();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateProgress();
  }

  private updateProgress(): void {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    this.progress = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0;

    let current = this.stages[0].id;
    for (const stage of this.stages) {
      const el = document.getElementById(stage.id);
      if (el && el.getBoundingClientRect().top - window.innerHeight * 0.5 <= 0) {
        current = stage.id;
      }
    }
    this.activeStage = current;
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
