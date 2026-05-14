---
name: news-dashboard
description: يجلب آخر منصة الأخبار نيش صانع المحتوى ويعرضها كداش بورد HTML تفاعلي. استخدم عندما يقول المستخدم "منصة الأخبار"، "جيب لي منصة الأخبار"، "شو الجديد"، "وش صاير في [المجال]"، أو عند تشغيل المهمة اليومية المجدولة الساعة 9 الصبح.
---

## الخطوات

1. **اقرأ هوية المستخدم** من الذاكرة (`.auto-memory/creator-profile.md`) للحصول على: النيش، اللهجة، اللون الرئيسي، لون التمييز.
   - إذا ما وجدت ملف الهوية، قل: "ما عندي بياناتك بعد — قولي 'عرّفني' أول عشان أحفظ هويتك."
   - إذا ما وجدت الألوان في الملف، استخدم الافتراضي: رئيسي #8B5CF6 | تمييز #EC4899

2. **ابحث عن المنصة الأخبار** باستخدام WebSearch:
   - استخدم استعلامات مثل: `"[النيش] news updates [الشهر الحالي] [السنة الحالية]"`
   - ابحث عن 8 منصة الأخبار على الأقل متنوعة وحديثة

3. **صنّف كل خبر** بواحدة من هذه التصنيفات:
   - 🔥 ساخن (hot) — أكثر المنصة الأخبار تداولاً وتأثيراً
   - ✨ جديد (new) — ميزة أو إعلان جديد
   - 🛡️ أمان (safe) — أمان وخصوصية
   - 💰 مدفوع (paid) — اشتراكات أو خدمات مدفوعة

4. **أنشئ ملف HTML** احفظه في مجلد العمل باسم `news_dashboard_[YYYYMMDD].html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
body{background:#0a0a0a;font-family:'Cairo',Tahoma,Arial,sans-serif;min-height:100vh;padding:20px 16px 120px;direction:rtl;}
h1{text-align:center;font-size:20px;font-weight:900;color:#fff;margin-bottom:4px;}
.sub{text-align:center;font-size:12px;color:#555;margin-bottom:20px;}
.grad-text{background:linear-gradient(90deg,[اللون الرئيسي],[لون التمييز]);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;max-width:860px;margin:0 auto;}
.card{background:#111;border:2px solid #222;border-radius:14px;padding:16px;cursor:pointer;transition:border-color .15s,background .15s;position:relative;}
.card:hover{border-color:[اللون الرئيسي];}
.card.selected{border-color:[لون التمييز];background:[اللون الرئيسي]18;}
.card-tag{display:inline-block;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;margin-bottom:8px;}
.tag-new{background:[اللون الرئيسي]22;color:[اللون الرئيسي]cc;}
.tag-hot{background:[لون التمييز]22;color:[لون التمييز]cc;}
.tag-safe{background:#052e16;color:#4ade80;}
.tag-paid{background:#1c1400;color:#fbbf24;}
.card-emoji{font-size:26px;margin-bottom:6px;display:block;}
.card-title{font-size:15px;font-weight:900;color:#fff;margin-bottom:5px;line-height:1.3;}
.card-desc{font-size:12px;color:#777;line-height:1.7;}
.date-badge{position:absolute;top:12px;left:12px;font-size:10px;color:#444;font-weight:700;direction:ltr;}
.bar{position:fixed;bottom:0;left:0;right:0;background:#0d0d0d;border-top:2px solid [اللون الرئيسي];padding:12px 16px;display:none;flex-direction:column;gap:8px;z-index:99;}
.bar.show{display:flex;}
.bar-label{color:#aaa;font-size:11px;font-weight:700;}
.bar-text{background:#1a1a1a;border:1px solid #333;border-radius:8px;padding:10px 12px;color:#fff;font-size:13px;font-weight:700;font-family:'Cairo',sans-serif;text-align:right;width:100%;}
.bar-hint{color:#666;font-size:11px;text-align:center;}
</style>
</head>
<body>
<h1>🗞️ منصة الأخبار <span class="grad-text">[النيش]</span></h1>
<p class="sub">[الشهر والسنة] — اضغط على خبر ثم أرسل النص لكلود</p>
<div class="grid">
  <!-- بطاقة لكل خبر: -->
  <!-- <div class="card" onclick="pick(this,'اعمل كاروسيل عن: [عنوان الخبر]')">
    <div class="date-badge">[التاريخ]</div>
    <span class="card-tag tag-[hot/new/safe/paid]">[الرمز + التصنيف]</span>
    <span class="card-emoji">[إيموجي]</span>
    <div class="card-title">[العنوان بالعربي]</div>
    <div class="card-desc">[الوصف المختصر بالعربي]</div>
  </div> -->
</div>
<div class="bar" id="bar">
  <div class="bar-label">📌 الخبر المختار — انسخ النص التالي وأرسله لكلود:</div>
  <div class="bar-text" id="bar-text"></div>
  <div class="bar-hint">← اضغط على النص، حدده كله، ثم انسخه وأرسله</div>
</div>
<script>
var sel=null;
function pick(el,txt){if(sel&&sel!==el)sel.classList.remove('selected');el.classList.toggle('selected');sel=el.classList.contains('selected')?el:null;var bar=document.getElementById('bar');var bt=document.getElementById('bar-text');if(sel){bar.classList.add('show');bt.textContent=txt;}else{bar.classList.remove('show');}}
document.getElementById('bar-text').addEventListener('click',function(){var r=document.createRange();r.selectNodeContents(this);var s=window.getSelection();s.removeAllRanges();s.addRange(r);});
</script>
</body>
</html>
```

5. **اعرض الملف** باستخدام `mcp__cowork__present_files` — لا تستخدم `create_artifact` أو `update_artifact`.

6. بعد العرض، قل للمستخدم بالنص التالي بالضبط:
   > "جاهز — اضغط على الخبر اللي يعجبك، انسخ النص، وأرسله لي وأسوي عليه كاروسيل فوراً 🎯
   >
   > وبشر — إذا تبي أعدّل شي في الألوان أو الشكل أو أي معلومة، بلّغني على طول. ماجد الزعابي موصّي عليكم حيل وما يبي يفشّلكم 🤍"

## جدولة يومية

لتفعيل الجلب التلقائي كل يوم الساعة 9 الصبح، قل للمستخدم أن يستخدم أمر `/schedule` أو يطلب "جدول لي منصة الأخبار يومية الساعة 9".
