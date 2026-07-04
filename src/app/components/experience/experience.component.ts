import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

interface Job {
  company: string;
  role: string;
  period: string;
  points: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  animations: [revealAnimation],
})
export class ExperienceComponent extends RevealBase {
  jobs: Job[] = [
    {
      company: 'Viettel Telecom',
      role: 'Software Development Engineer',
      period: '08/2024 — Hiện tại',
      points: [
        'Phát triển backend và frontend cho các hệ thống hỗ trợ nghiệp vụ nội bộ bằng Java Spring Boot, Angular, Oracle.',
        'Xây dựng pipeline ETL, xử lý và tối ưu truy vấn SQL phục vụ báo cáo và các hệ thống nội bộ.',
        'Tích hợp và vận hành các thành phần backend quy mô lớn: gRPC, Kafka, Redis.',
        'Phối hợp với đối tác outsourcing để kiểm thử và nghiệm thu sản phẩm bàn giao.',
      ],
    },
    {
      company: 'Migi Technology',
      role: 'Java Web Developer',
      period: '01/2023 — 07/2024',
      points: [
        'Phát triển Backend và Frontend bằng Java Spring Boot, Angular, MySQL cho các ứng dụng quản lý trường học và thương mại điện tử.',
      ],
    },
    {
      company: 'HCLTech Vietnam',
      role: 'Java Intern',
      period: '03/2022 — 12/2022',
      points: [
        'Học phát triển ứng dụng web full-stack với Java Spring Boot kết hợp Angular.',
        'Tham gia các chương trình đào tạo nội bộ của công ty.',
      ],
    },
  ];
}
