# Portfolio — Trần Vũ Thiện

Trang portfolio một trang (single-page), xây dựng bằng **Angular 18 (standalone components)**,
tông màu pastel xanh–tím, có hiệu ứng cuộn mượt mà bằng `@angular/animations` (không phải chỉ CSS thuần).

## Điểm nhấn thiết kế

- Một "đường ống" (pipeline) dọc bên trái trang, có chấm sáng chạy theo tiến độ cuộn — ẩn dụ cho công việc
  backend/ETL/Kafka: dữ liệu chảy qua từng khối (Frontend → Backend → Database → Messaging → Tools).
- Mỗi section dùng directive `appReveal` (IntersectionObserver + Angular `trigger/state/transition`) để
  fade + slide lên khi cuộn tới, không dùng thư viện ngoài (AOS, GSAP...).
- Hero có animation tuần tự khi tải trang (`heroSequence`, dùng `query` + `stagger` của Angular animations).
- Font: **Space Grotesk** (tiêu đề), **Inter** (nội dung), **JetBrains Mono** (nhãn, tag, ngày tháng).

## Chạy thử ở máy local

```bash
npm install
npm start
```

Mở `http://localhost:4200`.

## Build production

```bash
npm run build
```

Kết quả nằm ở `dist/portfolio-tranvuthien/browser`.

## Deploy lên GitHub Pages

Có 2 cách, chọn 1 trong 2 là đủ:

### Cách 1 — Tự động bằng GitHub Actions (khuyên dùng)

1. Tạo repository trên GitHub (ví dụ đặt tên `portfolio-tranvuthien`) rồi đẩy code lên nhánh `main`:

   ```bash
   git init
   git add .
   git commit -m "Portfolio Angular"
   git branch -M main
   git remote add origin https://github.com/<username>/<ten-repo>.git
   git push -u origin main
   ```

2. Vào **Settings → Pages** của repo, ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow tại `.github/workflows/deploy.yml` sẽ tự build và deploy mỗi khi push lên `main`
   (workflow tự lấy tên repo để set `--base-href`, không cần sửa gì thêm).
4. Sau khi workflow chạy xong (tab **Actions**), trang sẽ có ở:
   `https://<username>.github.io/<ten-repo>/`

### Cách 2 — Deploy thủ công bằng `angular-cli-ghpages`

Nếu tên repo của bạn **không phải** `portfolio-tranvuthien`, hãy sửa lại `--base-href` trong script
`deploy` của `package.json` cho khớp tên repo, sau đó chạy:

```bash
npm run deploy
```

Lệnh này build bản production rồi đẩy thẳng nội dung `dist/portfolio-tranvuthien/browser` lên nhánh
`gh-pages`. Nhớ vào **Settings → Pages → Source** chọn nhánh `gh-pages` (chỉ cần chọn 1 lần đầu).

## Cấu trúc thư mục

```
src/app/
  animations/reveal.animations.ts   # 2 trigger dùng chung: reveal (scroll) và heroSequence (page-load)
  directives/reveal.directive.ts    # [appReveal] — IntersectionObserver + animation trigger
  components/
    nav/          # đường ống điều hướng bên trái + tiến độ cuộn
    hero/
    about/
    skills/
    experience/
    projects/
    education/
    contact/
```

## Tuỳ chỉnh nội dung

Toàn bộ nội dung (kỹ năng, kinh nghiệm, dự án...) nằm ngay trong từng file `*.component.ts` dưới dạng
mảng dữ liệu (`stats`, `groups`, `jobs`, `projects`...) — sửa trực tiếp ở đó, không cần đụng vào HTML/SCSS.

Bảng màu định nghĩa ở `src/styles.scss` (biến CSS `--sky`, `--violet`, `--violet-deep`, `--cyan-thread`,
`--ink`...) — đổi ở một chỗ là áp dụng cho toàn bộ trang.
