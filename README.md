# Content Engine UI — Codex Local Dashboard

واجهة محلية بسيطة لتشغيل OpenAI Codex CLI من المتصفح بدل التيرمنال، مع نظام هوية براند، محادثة، بث مباشر، ومجلد مخرجات للكاروسيلات وصفحات الأخبار والملفات الناتجة.

> النسخة دي منظّفة للنشر على GitHub: لا تحتوي على بيانات شخصية، لا تاريخ محادثات، لا شعارات خاصة، ولا ملفات مخرجات قديمة.

![Content Engine UI Screenshot](docs/screenshot-dashboard.png)

## المميزات

- تشغيل أوامر Codex من واجهة ويب محلية.
- بث مباشر لرد Codex داخل الشات.
- إدارة هوية البراند من الواجهة: الاسم، النيش، الجمهور، الألوان، اللهجة، اللوجو.
- دعم أكثر من هوية Brand Profiles.
- اختصارات جاهزة لإنشاء كاروسيل أو أخبار أو تشغيل ماكينة المحتوى.
- حفظ كل المخرجات داخل `outputs/`.
- مهارات Codex محلية داخل `.codex/skills/`.
- لا يحتاج Framework؛ السيرفر Node.js Native فقط.

## المتطلبات

- Node.js 18 أو أحدث.
- OpenAI Codex CLI مثبت على الجهاز.
- تسجيل دخول Codex CLI قبل التشغيل.

## التشغيل المحلي

```bash
npm install
npm run ui
```

ثم افتح:

```text
http://127.0.0.1:8787
```

لو عايز تغير البورت:

```bash
PORT=3000 npm run ui
```

## طريقة الاستخدام

1. افتح الواجهة.
2. عدّل هوية البراند من زر **تعديل**.
3. اكتب طلبك في صندوق الشات.
4. اضغط **تشغيل**.
5. راجع النتائج من **مخرجات النظام** أو من مجلد `outputs/`.

أمثلة أوامر:

```text
اعمل كاروسيل 6 شرائح عن: 5 أدوات AI تساعد المصممين
```

```text
اعمل لوحة أخبار عن آخر تحديثات الذكاء الاصطناعي للمصممين
```

```text
حوّل الفكرة دي إلى كاروسيل عربي RTL بخطوات عملية
```

## هيكل المشروع

```text
.
├── AGENTS.md
├── package.json
├── ui/
│   ├── server.js
│   └── public/
│       ├── index.html
│       ├── styles.css
│       └── app.js
├── .codex/
│   └── skills/
├── .auto-memory/
│   ├── creator-profile.md
│   ├── active-profile.txt
│   └── profiles/
├── brand-assets/
├── outputs/
└── docs/
    └── screenshot-dashboard.png
```

## ملاحظات الخصوصية قبل النشر

قبل رفع أي نسخة شخصية على GitHub، راجع واحذف:

- أي ملفات داخل `outputs/`.
- أي شعارات أو صور داخل `brand-assets/`.
- ملف `.auto-memory/chat-history.json`.
- أي اسم شخصي أو إيميل داخل ملفات الهوية.
- أي مفاتيح API أو ملفات `.env`.

## أوامر GitHub المقترحة

```bash
git init
git add .
git commit -m "Initial clean Content Engine UI release"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

## الترخيص

MIT
