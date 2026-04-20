# English Learning — Monorepo

README này mô tả cấu trúc và cách dùng cơ bản cho repository monorepo (Next.js frontend, Nest/Express backend, packages chia sẻ, dùng pnpm/turborepo).

## Tổng quan

Project là một monorepo chứa nhiều ứng dụng và packages dùng cho việc phát triển full‑stack:

- Ứng dụng web chính: `apps/web`
- Bảng quản trị (admin): `apps/admin`
- Dịch vụ gateway / API: `apps/services/gateway`
- Packages dùng chung: `packages/` (config, ui, utils, core, etc.)
- Cấu hình hạ tầng/devops: `infra/` (docker, k8s, prisma, terraform...)

Mục tiêu: cung cấp một template sẵn để phát triển nhanh với TypeScript, Turborepo và pnpm.

## Tính năng nổi bật

- Kiến trúc monorepo với Turborepo
- Frontend: Next.js (React + TypeScript)
- Backend: NestJS / Express (TypeScript)
- Chia sẻ code giữa các app qua packages trong `packages/`
- Dockerfiles và cấu hình để đóng gói container
- Linting/format (ESLint, Prettier) và hook pre-commit

## Yêu cầu hệ thống

- Node.js >= 18 (khuyến nghị)
- pnpm (dùng pnpm workspace)
- Docker (nếu muốn chạy container)

## Bắt đầu nhanh (Quickstart)

1. Cài pnpm nếu chưa có:

```bash
npm install -g pnpm
```

2. Cài đặt dependencies cho toàn workspace:

```bash
pnpm install
```

3. Chạy một app trong workspace (ví dụ chạy frontend `web` hoặc `admin`):

```bash
pnpm --filter ./apps/web dev
# hoặc
pnpm --filter ./apps/admin dev
```

Lưu ý: tuỳ repo, tên package trong `package.json` của từng app có thể khác; bạn cũng có thể cd vào thư mục ứng dụng và chạy `pnpm dev` trực tiếp.

4. Chạy service gateway (server):

```bash
pnpm --filter ./apps/services/gateway dev
```

5. Chạy tất cả tasks đã được cấu hình trong pipeline Turborepo (ví dụ build tất cả):

```bash
pnpm -w run build
```

## Cấu trúc thư mục (tóm tắt)

- `apps/` — các ứng dụng (web, admin, services)
- `packages/` — thư viện/chung dùng giữa các app (ui, utils, core...)
- `infra/` — cấu hình hạ tầng (docker, k8s, prisma schema)
- `docs/` — tài liệu, ADR, hệ thống thiết kế

Mỗi app thường có `package.json`, `tsconfig.json` và folder `src/` hoặc `app/` (Next.js 13+ app router).

## Lint, format, test

- Lint: `pnpm -w run lint` (hoặc vào từng package/app chạy `pnpm lint`)
- Format: `pnpm -w run format` (sử dụng Prettier)
- Test: `pnpm -w run test` hoặc chạy từng workspace test riêng

## Docker / Docker Compose

Một số thư mục có `Dockerfile` (ví dụ `apps/web`, `apps/services/gateway`). Để build image hoặc chạy compose, tham khảo file `infra/docker/docker-compose.yml` hoặc `compose.yml` ở root (nếu có).

Ví dụ build image cho `web`:

```bash
# từ root hoặc folder tương ứng (tùy cấu hình Dockerfile)
docker build -t my-web:local -f apps/web/Dockerfile .
```

## Lưu ý về Turborepo & pnpm

- Repository dùng Turborepo để tối ưu pipeline (caching, parallel tasks). Nếu bạn không muốn dùng Turborepo, có thể loại bỏ `turbo.json` và dependency liên quan.
- Các lệnh workspace dùng `pnpm` với flag `--filter` để chỉ chạy trên một package/app cụ thể.

## Góp phần (Contributing)

- Xin vui lòng đọc `docs/CONTRIBUTING.md` để biết quy trình đóng góp.
- Trước khi tạo PR, đảm bảo code đã qua lint và test cơ bản.

## Tài nguyên & License

- Thêm thông tin license nếu cần (file `LICENSE`), hoặc liên hệ maintainer để biết chi tiết.

## Troubleshooting nhanh

- Nếu gặp lỗi dependencies: xóa `node_modules` và lockfile rồi chạy `pnpm install` lại.
- Nếu gặp lỗi TypeScript giữa packages: kiểm tra `paths` và `tsconfig` của từng package.
