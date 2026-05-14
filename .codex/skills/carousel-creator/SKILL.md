---
name: carousel-creator
description: يولّد كاروسيل انستقرام احترافي من خبر أو موضوع. استخدم عندما يقول المستخدم "اعمل كاروسيل عن"، "سوي لي كاروسيل"، "حوّل هذا الخبر لكاروسيل"، أو عند إرسال نص خبر مباشرة.
---

## الخطوات

1. **اقرأ هوية المستخدم** من `.auto-memory/creator-profile.md`:
   - النيش، اللهجة، الجمهور، أسلوب الكتابة، اسم الحساب
   - اللون الرئيسي، لون التمييز، **لون الخلفية** (مهم جداً)، طابع التصميم
   - الخط، مصدر الخط
   - إذا ما وجد الملف: "ما عندي بياناتك — قول 'مكينة محتوى' أول عشان نسجّل هويتك"
   - إذا ما وجدت ألوان: رئيسي #8B5CF6 | تمييز #EC4899 | خلفية #000000 | خط Cairo

2. **صمّم الكاروسيل** (6 شرائح دايماً):
   - **شريحة 1 — الغلاف:** عنوان جذّاب + شعار الخبر + زر CTA + سهم للأمام
   - **شريحة 2 — المشكلة/السياق:** إيموجي كبير + سؤال يلمس الجمهور
   - **شريحة 3 — ما الجديد:** قائمة مرقّمة (4 نقاط) بأبرز تفاصيل الخبر
   - **شريحة 4 — كيف تستفيد:** خطوات عملية (4 نقاط) مخصّصة للجمهور
   - **شريحة 5 — CTA:** احفظ / شارك + أيقونة بصرية
   - **شريحة 6 — تفاعل:** سؤال رأي + خيارات تفاعل + اسم الحساب

3. **أنشئ ملف HTML** باسم `carousel_[موضوع_مختصر].html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<script src="https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js"></script>
<link href="https://fonts.googleapis.com/css2?family=[اسم_الخط]:wght@400;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{background:#141414;font-family:'[اسم_الخط]',Cairo,Tahoma,Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:24px;}
.slide{width:1080px;height:1350px;background:[لون_الخلفية];border-radius:32px;display:none;flex-direction:column;overflow:hidden;}
.slide.active{display:flex;}
.progress{display:flex;gap:8px;padding:40px 60px 0;}
.progress span{height:8px;border-radius:4px;flex:1;}
.p-done{background:[لون_مناسب_للخلفية_فاتح_أو_غامق];}
.p-active{background:linear-gradient(90deg,[اللون_الرئيسي],[لون_التمييز]);}
.p-next{background:[لون_خفيف_للخلفية];}
.slide-num{color:[لون_ثانوي_يناسب_الخلفية];font-size:32px;font-weight:700;padding:10px 60px 0;text-align:left;direction:ltr;}
.content{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 80px;text-align:center;}
.grad{background:linear-gradient(90deg,[اللون_الرئيسي],[لون_التمييز]);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-weight:900;padding-bottom:12px;display:inline-block;line-height:1.3;}
.main-text{color:[لون_النص_يناسب_الخلفية];font-weight:700;line-height:1.4;}
.sub-text{color:[لون_نص_ثانوي_يناسب_الخلفية];line-height:1.6;}
.cta-btn{background:[اللون_الرئيسي]33;border:4px solid [اللون_الرئيسي];border-radius:60px;padding:24px 80px;color:[لون_النص_يناسب_الخلفية];font-size:36px;font-weight:700;margin-top:40px;display:inline-block;}
.arrow-btn{width:90px;height:90px;background:[اللون_الرئيسي];border-radius:50%;display:flex;align-items:center;justify-content:center;margin:24px auto 0;font-size:40px;color:#fff;font-weight:900;direction:ltr;}
.list-item{display:flex;flex-direction:row;align-items:center;gap:30px;width:100%;margin-bottom:36px;}
.num-circle{width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,[اللون_الرئيسي],[لون_التمييز]);display:flex;align-items:center;justify-content:center;color:#fff;font-size:36px;font-weight:900;flex-shrink:0;}
.item-text{color:[لون_النص_يناسب_الخلفية];font-size:38px;font-weight:700;text-align:right;flex:1;line-height:1.5;}
.nav{display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:center;}
.nav-btn{background:#333;border:none;color:#fff;font-size:32px;width:72px;height:72px;border-radius:50%;cursor:pointer;}
.nav-info{color:#888;font-size:24px;}
.dl-btn{background:linear-gradient(90deg,[اللون_الرئيسي],[لون_التمييز]);border:none;border-radius:20px;padding:16px 40px;color:#fff;font-size:24px;font-weight:700;cursor:pointer;}
.dl-all-btn{background:#1a1a1a;border:2px solid [اللون_الرئيسي];border-radius:20px;padding:16px 40px;color:#fff;font-size:24px;font-weight:700;cursor:pointer;}
</style>
</head>
<body>
<!-- الشرائح هنا -->
<div class="nav">
  <button class="nav-btn" onclick="go(-1)">‹</button>
  <span class="nav-info" id="info">1 / 6</span>
  <button class="nav-btn" onclick="go(1)">›</button>
  <button class="dl-btn" onclick="dlCurrent()">📥 حمّل الشريحة PNG</button>
  <button class="dl-all-btn" onclick="dlAll()">⬇️ حمّل الكل</button>
</div>
<script>
let c=1,tot=6;
function go(d){document.getElementById('s'+c).classList.remove('active');c=Math.max(1,Math.min(tot,c+d));document.getElementById('s'+c).classList.add('active');document.getElementById('info').textContent=c+' / '+tot;}
function dlCurrent(){var el=document.getElementById('s'+c);htmlToImage.toPng(el,{width:1080,height:1350,pixelRatio:1}).then(function(url){var a=document.createElement('a');a.download='slide_'+c+'.png';a.href=url;a.click();});}
async function dlAll(){var orig=c;for(var i=1;i<=tot;i++){var el=document.getElementById('s'+i);el.style.display='flex';await new Promise(r=>setTimeout(r,300));var url=await htmlToImage.toPng(el,{width:1080,height:1350,pixelRatio:1});if(i!==orig)el.style.display='none';var a=document.createElement('a');a.download='slide_'+i+'.png';a.href=url;a.click();await new Promise(r=>setTimeout(r,500));}document.getElementById('s'+orig).style.display='flex';document.getElementById('info').textContent=orig+' / '+tot;}
</script>
</body>
</html>
```

## قواعد التصميم الأساسية

- الحجم: **1080×1350px** دايماً
- **الخط:** استخدم الخط المحفوظ في ملف الهوية — إذا `google-fonts` استورده من Google Fonts، إذا `custom-file` استخدم Cairo كبديل
- **لون الخلفية:** استخدم `لون الخلفية` من ملف الهوية بالضبط — لا تحط أسود تلقائياً إذا الخلفية المحفوظة مختلفة
- **لون النصوص:** اختره بناءً على الخلفية — خلفية داكنة = نص أبيض | خلفية فاتحة = نص غامق
- **ألوان progress bar:** الـ `.p-done` و `.p-next` يكونون متناسقين مع لون الخلفية مو أسود/رمادي ثابت
- اللهجة من ملف الهوية — كويتية: شنو، وش، ييجي | سعودية: شو، وش، كيف
- آخر شريحة: اسم الحساب من ملف الهوية

4. **اعرض الملف** بـ `mcp__cowork__present_files` — لا تستخدم `create_artifact` أبداً.

5. بعد العرض قل بالضبط:
   > "جاهز — شوف الكاروسيل 👀
   > تبي تغير لون معين؟ أو لون الخلفية؟ أو حتى الخط؟ أو أي شي ثاني — قوله وأغيّره فوراً 🎯
   >
   > ماجد الزعابي موصّي عليكم حيل وما يبي يفشّلكم 🤍"
