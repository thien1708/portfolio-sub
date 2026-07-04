import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

interface SkillGroup {
  stage: string;
  title: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  animations: [revealAnimation],
})
export class SkillsComponent extends RevealBase {
  groups: SkillGroup[] = [
    { stage: 'giao diện', title: 'Frontend', items: ['HTML', 'CSS', 'Angular'] },
    { stage: 'xử lý', title: 'Backend', items: ['Java', 'Spring Boot', 'REST API'] },
    { stage: 'lưu trữ', title: 'Database', items: ['Oracle', 'MySQL'] },
    { stage: 'kết nối', title: 'Messaging / Integration', items: ['Kafka', 'gRPC', 'Redis'] },
    { stage: 'công cụ', title: 'Tools', items: ['Git', 'SVN', 'Postman', 'AI Coding Agents', 'Pentaho Spoon'] },
  ];
}
