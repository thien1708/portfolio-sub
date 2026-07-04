import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { revealAnimation } from '../../animations/reveal.animations';
import { RevealBase } from '../../shared/reveal-base';

interface Project {
  name: string;
  period: string;
  tech: string[];
  points: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  animations: [revealAnimation],
})
export class ProjectsComponent extends RevealBase {
  projects: Project[] = [
    {
      name: 'Hệ thống Thanh toán Hoa hồng',
      period: '08/2024 — Hiện tại · Viettel Telecom',
      tech: ['Java Spring Boot', 'Oracle Database', 'Pentaho (ETL)'],
      points: [
        'Duy trì và nâng cấp các dịch vụ backend cho hệ thống thanh toán hoa hồng.',
        'Xây dựng và duy trì pipeline ETL bằng Pentaho Spoon để trích xuất, biến đổi và tải dữ liệu nghiệp vụ.',
        'Rà soát và nghiệm thu sản phẩm từ đối tác outsourcing, đảm bảo đúng yêu cầu nghiệp vụ và kỹ thuật.',
      ],
    },
    {
      name: 'Dashboard — Bộ Giáo dục & Thể thao Lào',
      period: '04/2024 — 07/2024',
      tech: ['Java Spring Boot', 'Angular', 'MySQL'],
      points: [
        'Phát triển Backend API và giao diện Frontend cho các phân hệ Quản lý tài khoản và Quản lý trường học.',
        'Thiết kế RESTful API bằng Spring Boot để xử lý nghiệp vụ và dữ liệu.',
        'Xây dựng các thành phần giao diện động bằng Angular.',
      ],
    },
    {
      name: 'Ulearn — Thương mại điện tử & Thi trực tuyến',
      period: '05/2023 — 03/2024',
      tech: ['Java Spring Boot', 'Angular', 'MySQL'],
      points: [
        'Xây dựng và duy trì các tính năng full-stack cho Quản lý chủ đề khóa học, Quản lý khóa học của người bán và Thư viện khóa học.',
        'Thiết kế RESTful API xử lý nghiệp vụ và dữ liệu; tối ưu truy vấn SQL.',
      ],
    },
  ];
}
