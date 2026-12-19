# چرتکه (Charteke)

برنامه‌ی حساب طلافروشی، فارسی و راست‌به‌چپ، برای گوشی. HTML + CSS + JavaScript خالص، بدون build.

## اجرا
```bash
python3 -m http.server 8000   # سپس http://localhost:8000
```
برای نصب روی Home Screen، پروژه را روی GitHub Pages (یا هر میزبان HTTPS) بگذار.

## ساختار
```
charteke-project/
├── index.html
├── manifest.json
├── css/style.css
├── js/app.js
├── assets/ (logo-1024.png, icon-180/192/512.png)
└── docs/ (FORMULAS.md, STORAGE.md, PLATFORM.md, PROMPT.md)
```

## بخش‌ها
خرید، فروش، فاکتورها (مشاهده، ویرایش، حذف همه‌ی فاکتورها)، مشتری‌ها، موجودی، سود، آرشیو (چندعکسه و قابل ویرایش)، ماشین‌حساب طلا.

## مهم
- `docs/PROMPT.md` شرح کامل برنامه برای ادامه‌ی توسعه با هر هوش مصنوعی است.
- کد روی Claude ذخیره‌ی دائمی با `db`/`assets` دارد؛ بیرون از Claude با localStorage و IndexedDB کار می‌کند (`docs/PLATFORM.md`).
