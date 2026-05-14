---
name: onboarding
description: "يجمع هوية صانع المحتوى ويحفظها في الذاكرة. استخدم عندما يقول المستخدم سجل بياناتي، عرّفني، احفظ معلوماتي، أنا صانع محتوى في، أو عند بدء الاستخدام لأول مرة. يجمع: اسم الحساب، النيش، الجمهور، اللهجة، المنصات، أسلوب الكتابة، الهوية البصرية، والخط."
---

ابدأ بـ: "السلام عليكم! 🤍 خلّيني أتعرف عليك — راح أسألك أسئلة بسيطة وبعدها كل شيء يصير تلقائي."

اسأل المستخدم بالترتيب التالي — سؤال واحد في كل رسالة:

1. **اسم الحساب:** "شو اسم حسابك؟ (مثال: @majed_alzaabi_)"
2. **النيش:** "شو مجال محتواك الرئيسي؟ (مثال: تقنية، لياقة، طبخ، بيزنس، سفر)"
3. **الجمهور:** "مين جمهورك المستهدف؟ (مثال: شباب خليجيين، أصحاب بيزنس، طلاب)"
4. **اللهجة:** "شو لهجتك؟ (مثال: كويتية، سعودية، مصرية، فصحى بسيطة)"
5. **المنصات:** "على أي منصات تنشر؟ (مثال: انستقرام، تيك توك، تويتر)"
6. **أسلوب الكتابة:** "كيف تحب تكون نبرة محتواك؟ (مثال: مباشر وسريع، تعليمي ومفصّل، خفيف وطريف)"

7. **الهوية البصرية — اتبع هالخطوات:**

   **أولاً — دوّر في الفولدر:**
   ابحث بـ Glob عن: *logo*, *brand*, *هوية*, *identity*, *براند*, *لوغو* بكل الامتدادات (png, jpg, jpeg, webp, svg)
   إذا ما لقيت، ابحث عن أي صور: **/*.png, **/*.jpg, **/*.jpeg, **/*.webp
   اقرأ أفضل 3-5 صور (فضّل ملفات البراند)

   **إذا لقيت صور — حلّل وعرض الألوان بمربعات:**
   انظر بعناية — لا تفترض خلفية سوداء إذا ما شفتها بوضوح في الصورة.
   
   أنشئ ملف HTML مؤقت باسم `color-preview.html` يعرض الألوان كمربعات كبيرة واضحة:

   ```html
   <!DOCTYPE html>
   <html lang="ar" dir="rtl">
   <head><meta charset="UTF-8">
   <style>
   body{font-family:'Cairo',Tahoma,sans-serif;background:#111;padding:32px;display:flex;flex-direction:column;gap:16px;max-width:500px;}
   h3{color:#fff;font-size:18px;margin-bottom:8px;}
   .row{display:flex;align-items:center;gap:16px;}
   .swatch{width:72px;height:72px;border-radius:12px;flex-shrink:0;border:2px solid #333;}
   .info{color:#fff;}
   .label{font-size:13px;color:#888;margin-bottom:4px;}
   .hex{font-size:20px;font-weight:700;direction:ltr;}
   .name{font-size:14px;color:#aaa;margin-top:2px;}
   p{color:#aaa;font-size:14px;margin-top:8px;}
   </style></head>
   <body>
   <h3>🎨 الألوان اللي شفتها في هويتك:</h3>
   <div class="row">
     <div class="swatch" style="background:[اللون الرئيسي];"></div>
     <div class="info">
       <div class="label">اللون الرئيسي</div>
       <div class="hex">[اللون الرئيسي]</div>
       <div class="name">[اسم اللون بالعربي]</div>
     </div>
   </div>
   <div class="row">
     <div class="swatch" style="background:[لون التمييز];"></div>
     <div class="info">
       <div class="label">لون التمييز</div>
       <div class="hex">[لون التمييز]</div>
       <div class="name">[اسم اللون بالعربي]</div>
     </div>
   </div>
   <div class="row">
     <div class="swatch" style="background:[لون الخلفية];border-color:#555;"></div>
     <div class="info">
       <div class="label">لون الخلفية ⭐</div>
       <div class="hex">[لون الخلفية]</div>
       <div class="name">[اسم اللون بالعربي — مثال: أبيض / أسود / بيج فاتح]</div>
     </div>
   </div>
   <p>⚠️ تأكّد معي — هذا صح؟ ولا تبي تغير شي؟</p>
   </body></html>
   ```

   استبدل كل القيم بين [] بالألوان الفعلية من التحليل، ثم اعرض الملف بـ `mcp__cowork__present_files`.

   - **انتظر موافقته** — لا تكمل قبل "أيوه" أو "صح"
   - إذا صحّح لون: عدّل الملف وأعد العرض حتى يوافق
   - **لون الخلفية مهم جداً** — إذا الصورة فيها خلفية فاتحة أو بيج أو رمادية، لا تحط أسود

   **إذا ما لقيت صور:**
   "ما لقيت صور في فولدرك — ارفع لي لوغو أو صورة من حسابك وأنا أحلل منه الهوية كاملة 🎨"
   - انتظر الصورة ثم طبّق نفس التحليل أعلاه

   **إذا قال "ما عندي صورة" أو رفض:**
   "قولي الألوان يدوياً (مثال: برتقالي + أزرق غامق) أو قول 'اختار لي'"
   - حوّل الاسم لهيكس: أزرق غامق=#1E3A5F | أزرق=#3B82F6 | سماوي=#06B6D4 | أخضر=#10B981 | ذهبي=#F59E0B | برتقالي=#F97316 | أحمر=#EF4444 | بنفسجي=#8B5CF6 | وردي=#EC4899 | بيج=#D4A574 | أبيض=#FFFFFF | رمادي فاتح=#F5F5F5
   - إذا قال "اختار لي": رئيسي #8B5CF6 | تمييز #EC4899 | خلفية #000000

8. **الخط — مباشرة بعد تأكيد الألوان:**

   **أولاً — دوّر في الفولدر عن ملفات خط:**
   ابحث بـ Glob عن: **/*.ttf, **/*.otf, **/*.woff, **/*.woff2

   **إذا لقيت ملفات خط:**
   "لقيت هالخطوط في فولدرك: [قائمة الملفات] — أيها تبي أستخدمه؟"
   - انتظر اختياره

   **إذا ما لقيت:**
   "عندك خط خاص تبي أستخدمه ولا تبي أنا أختار لك؟"

   - **إذا قال "عندي خط":** "زين — ارفع ملف الخط (ttf أو otf) مع الفولدر وقولي لمّا تخلص"
   - **إذا قال "اختار لي":** أنشئ `font-picker.html` وعرضه بـ `mcp__cowork__present_files`:

   ```html
   <!DOCTYPE html>
   <html lang="ar" dir="rtl">
   <head><meta charset="UTF-8">
   <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&family=Tajawal:wght@700;900&family=Almarai:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@700&family=Readex+Pro:wght@700&family=El+Messiri:wght@700&family=Lemonada:wght@700&family=Mada:wght@700;900&family=Noto+Kufi+Arabic:wght@700;900&family=Reem+Kufi:wght@700&display=swap" rel="stylesheet">
   <style>
   body{font-family:'Cairo',sans-serif;background:#111;padding:32px;direction:rtl;}
   h3{color:#fff;font-size:20px;margin-bottom:8px;}
   p{color:#888;font-size:14px;margin-bottom:24px;}
   .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
   .card{background:#1a1a1a;border:2px solid #333;border-radius:16px;padding:24px;cursor:pointer;transition:.2s;}
   .card:hover{border-color:[اللون الرئيسي];}
   .num{font-size:12px;color:#666;margin-bottom:4px;direction:ltr;}
   .fname{font-size:12px;color:#666;margin-bottom:10px;}
   .sample{color:#fff;font-size:38px;font-weight:700;line-height:1.3;}
   .sub{color:#888;font-size:20px;margin-top:6px;}
   </style></head>
   <body>
   <h3>🔤 اختر خط هويتك</h3>
   <p>قولي رقم البطاقة أو اسم الخط اللي يعجبك</p>
   <div class="grid">
   <div class="card"><div class="num">١</div><div class="fname">Cairo</div><div class="sample" style="font-family:'Cairo'">صانع المحتوى</div><div class="sub" style="font-family:'Cairo'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٢</div><div class="fname">Tajawal</div><div class="sample" style="font-family:'Tajawal'">صانع المحتوى</div><div class="sub" style="font-family:'Tajawal'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٣</div><div class="fname">Almarai</div><div class="sample" style="font-family:'Almarai'">صانع المحتوى</div><div class="sub" style="font-family:'Almarai'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٤</div><div class="fname">IBM Plex Sans Arabic</div><div class="sample" style="font-family:'IBM Plex Sans Arabic'">صانع المحتوى</div><div class="sub" style="font-family:'IBM Plex Sans Arabic'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٥</div><div class="fname">Readex Pro</div><div class="sample" style="font-family:'Readex Pro'">صانع المحتوى</div><div class="sub" style="font-family:'Readex Pro'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٦</div><div class="fname">El Messiri</div><div class="sample" style="font-family:'El Messiri'">صانع المحتوى</div><div class="sub" style="font-family:'El Messiri'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٧</div><div class="fname">Lemonada</div><div class="sample" style="font-family:'Lemonada'">صانع المحتوى</div><div class="sub" style="font-family:'Lemonada'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٨</div><div class="fname">Mada</div><div class="sample" style="font-family:'Mada'">صانع المحتوى</div><div class="sub" style="font-family:'Mada'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">٩</div><div class="fname">Noto Kufi Arabic</div><div class="sample" style="font-family:'Noto Kufi Arabic'">صانع المحتوى</div><div class="sub" style="font-family:'Noto Kufi Arabic'">اكتشف، ابتكر، انشر</div></div>
   <div class="card"><div class="num">١٠</div><div class="fname">Reem Kufi</div><div class="sample" style="font-family:'Reem Kufi'">صانع المحتوى</div><div class="sub" style="font-family:'Reem Kufi'">اكتشف، ابتكر، انشر</div></div>
   </div></body></html>
   ```
   استبدل `[اللون الرئيسي]` بالقيمة من الخطوة السابقة، ثم قول: "شوف الخطوط — قولي رقم البطاقة أو اسم الخط اللي يعجبك 👇"

   إذا قال "اختار لي": استخدم Cairo.

## الحفظ
احفظ في `.auto-memory/creator-profile.md`:

```
---
name: creator-profile
description: هوية صانع المحتوى
type: user
---

**اسم الحساب:** [الجواب]
**النيش:** [الجواب]
**الجمهور:** [الجواب]
**اللهجة:** [الجواب]
**المنصات:** [الجواب]
**أسلوب الكتابة:** [الجواب]
**اللون الرئيسي:** [كود hex]
**لون التمييز:** [كود hex]
**لون الخلفية:** [كود hex]
**طابع التصميم:** [مثال: زوايا مدوّرة + تدرجات]
**الخط:** [اسم الخط أو اسم ملف الخط]
**مصدر الخط:** [google-fonts أو custom-file]
```

بعد الحفظ:
"تم حفظ هويتك ✅ — من الحين كل كاروسيل راح يكون بألوانك وخطك تلقائياً. قولي 'مكينة محتوى' لما تبي تبدأ 🚀"
