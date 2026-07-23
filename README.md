# Jupiter Solution

Landing page Next.js cho Jupiter Solution — doanh nghiệp giải pháp phần mềm,
dữ liệu, AI và hạ tầng.

## Chạy local

Yêu cầu Node.js 22 trở lên.

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploy Vercel

Import repository GitHub vào Vercel và dùng framework preset Next.js. Vercel có
thể dùng trực tiếp các lệnh mặc định trong `package.json`:

- Install Command: `npm install`
- Build Command: `npm run build`

## Chỉnh nội dung

Nội dung hero, dịch vụ, năng lực, đội ngũ, quy trình, đối tác và liên hệ nằm
trong [`config/content.ts`](./config/content.ts). Giao diện và hiệu ứng nằm
trong [`app/globals.css`](./app/globals.css).
