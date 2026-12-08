# دی مد — Day Mode

فروشگاه آنلاین مد و پوشاک بانوان (نسخه‌ی Mock و کاملاً استاتیک از نظر داده، بدون دیتابیس).

**Stack:** Next.js 16.5 (App Router، Turbopack، Cache Components) · React 19.3 · Tailwind CSS 4 · shadcn/ui (Base UI) · GSAP + ScrollTrigger · Motion · React Bits · Lenis

## اجرا

```bash
npm install
npm run dev          # توسعه — http://localhost:3000
npm run build        # بیلد production
npm run start        # اجرای سرور production (Node.js)
```

> پروژه به‌صورت **سرویس Node.js** (`next start`) اجرا می‌شود و از `output: "export"` استفاده **نمی‌کند**.

### اجرای دائمی به‌صورت سرویس

**PM2**
```bash
npm run build
npx pm2 start ecosystem.config.cjs
npx pm2 save && npx pm2 startup
```

**systemd (لینوکس)** — فایل `deploy/daymode.service` را در `/etc/systemd/system/` کپی کنید:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now daymode
```
سپس با Nginx روی پورت 3000 reverse-proxy کنید.

## صفحات

| مسیر | توضیح |
| --- | --- |
| `/` | صفحه اصلی: هیرو، دسته‌بندی‌ها، تازه‌ها (اسکرول افقی پین‌شده)، پرفروش‌ها، تخفیف ویژه با شمارش معکوس، نقاط قوت، نظرات مشتریان، CTA |
| `/shop` | فروشگاه با فیلتر (دسته، رنگ، جنس، سایز، قیمت، تخفیف‌دار)، مرتب‌سازی و صفحه‌بندی — پارامترهای `?cat=` `?sort=` `?deal=1` |
| `/product/[slug]` | جزئیات محصول: گالری با زوم، رنگ/سایز، راهنمای سایز، نظرات، محصولات مشابه |
| `/cart` | سبد خرید + کد تخفیف (کد آزمایشی: `DAYMODE10`) |
| `/checkout` | سه مرحله: اطلاعات خریدار ← شیوه ارسال ← فاکتور و پرداخت (Mock) |
| `/contact` `/about` `/terms` | تماس با ما، درباره ما (تاریخچه و مجوزها)، قوانین و مقررات |

سبد خرید کشویی از همه صفحات در دسترس است و سبد/علاقه‌مندی‌ها در `localStorage` ذخیره می‌شوند.

## ویرایش محتوا

تمام داده‌ها (محصولات، دسته‌بندی‌ها، نظرات، اطلاعات تماس و شبکه‌های اجتماعی) در `src/lib/data.ts` است. تصاویر در `public/img` (WebP، به‌صورت محلی میزبانی می‌شوند).
