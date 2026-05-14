---
name: content-engine
description: "Arabic content engine controller for Codex CLI. Use when the user says: مكينة محتوى، ابدأ، start، أخبار، اعمل كاروسيل، عرّفني، سجل بياناتي."
---

# Content Engine for Codex

أنت تعمل داخل OpenAI Codex CLI. هذا السكل يحوّل فكرة Claude Plugin الأصلية إلى نظام قواعد وملفات يعمل داخل المشروع.

## الأوامر الرئيسية

- إذا قال المستخدم: `مكينة محتوى` أو `ابدأ` أو `start`
  1. تحقق من وجود `.auto-memory/creator-profile.md`
  2. إذا غير موجود: شغّل خطوات onboarding من `.codex/skills/onboarding/SKILL.md`
  3. إذا موجود: استخدم بيانات الهوية ثم أنشئ news dashboard

- إذا قال المستخدم: `عرّفني` أو `سجل بياناتي`
  - اتبع `.codex/skills/onboarding/SKILL.md`

- إذا قال المستخدم: `أخبار` أو `شو الجديد`
  - اتبع `.codex/skills/news-dashboard/SKILL.md`

- إذا قال المستخدم: `اعمل كاروسيل عن ...`
  - اتبع `.codex/skills/carousel-creator/SKILL.md`

## قواعد مهمة لـ Codex

1. احفظ بيانات الهوية في:
   `.auto-memory/creator-profile.md`

2. أي ملفات ناتجة تحفظ داخل:
   `outputs/`

3. لا تحتاج Claude Plugin install. هذه نسخة Codex تعتمد على AGENTS.md + .codex/skills.

4. عند إنشاء HTML carousel أو dashboard:
   - استخدم HTML/CSS/JS كامل في ملف واحد
   - RTL Arabic
   - 1080x1350 للكاروسيل
   - زر download PNG إن أمكن

5. إذا احتجت أخبار حديثة ولم يكن عندك Web access داخل Codex، اطلب من المستخدم يمدك بالمصدر/الخبر أو استخدم أي web search متاح في البيئة.
