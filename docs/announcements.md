# Announcement drafts — hold until approved

Replace `[release]` with the real, verified release URL. Do not post the placeholder or claim that installing the companion turns on RTL in stock Pi.

## GitHub (English)

**Pi Arabic 1.0.0 — read and write Arabic in Pi's terminal**

Arabic text in Pi could appear disconnected or in the wrong order, especially around paths and code. Pi Arabic adds a visual rendering pass while keeping the original text intact for the model, sessions, and message copy. It is free and MIT-licensed. Install the versioned runtime alongside stock Pi using the two commands in [release]. No model changes or global replacement. Try `/arabic doctor` and report terminal-specific results using synthetic text.

## GitHub (العربية)

**Pi Arabic 1.0.0 — العربي داخل طرفية Pi**

إذا كان العربي يطلع حروف متفرقة أو ترتيب الكلمات يتلخبط يم مسار أو كود، Pi Arabic يعالج العرض ويخلي النص الأصلي مثل ما هو بالنموذج والجلسات. المشروع مجاني وبرخصة MIT. نزّل حزمة التشغيل من [release] وثبّتها يم Pi العادي، وبعدها جرّب `/arabic doctor`. الإضافة وحدها على Pi العادي للفحص والإعدادات، مو لتغيير محرك الطرفية.

## Reddit (English)

I put together Pi Arabic because Arabic and English in the same Pi terminal line were hard to read. It fixes shaping and visual ordering without changing the prompt sent to the model. The first candidate is a separate runtime because stock Pi doesn't expose the needed TUI hooks. Windows Terminal and Linux/tmux are the current test targets. Installation and the before/after are at [release]. I'd especially appreciate terminal reports using a short synthetic phrase, not logs with real prompts.

## Reddit (العربية)

طوّرت Pi Arabic لأن العربي ويّا الإنكليزي والكود كان يطلع مو مقروء داخل Pi. النسخة تشتغل يم نسختك العادية وما تغيّر البرومبت أو المزوّد. طريقة التثبيت وصور قبل/بعد بـ[release]. إذا عندك طرفية ثانية، يفيدني أعرف اسمها ونتيجة جملة اختبار، بدون إرسال جلساتك.

## LinkedIn (English)

MindistryX is preparing Pi Arabic, a free open-source accessibility improvement for Pi Coding Agent. It separates visual RTL rendering from the logical Unicode sent to the model and saved in sessions. The first release includes a side-by-side runtime and a small diagnostic extension. Setup, test evidence and platform limits are documented at [release].

## LinkedIn (العربية)

في MindistryX نجهّز إصدار Pi Arabic، مشروع مفتوح المصدر لتحسين استخدام Pi Coding Agent بالعربية. العرض داخل الطرفية يصير أوضح، والنص الأصلي يبقى محفوظ بترتيبه. تقدر تجرب نسخة التشغيل جنب Pi بدون تغيير إعدادات النموذج. التثبيت والاختبارات والمنصات المدعومة مذكورة في [release].
