# Pi Arabic — باي عربي

**هذا فرع تطوير بيتا ٢، مو نسخة منشورة.** أوامر npm أدناه بعدها تنصّب بيتا ١. [تقرير الخطوط وصور المقارنة](docs/typography/report.md). إذا الحركات بعدها مو واضحة بطرفيتك، جرّب بالنسخة المرشّحة `/arabic read reply.html`: يحفظ النص الظاهر من آخر جواب بملف جديد تفتحه محلياً بالمتصفح. مو محرر ولا جلسة مباشرة، وما يغيّر خط جهازك. احذف الملف من تخلص ولا تحفظ جواب خاص بمجلد مشترك.

نسخة تجريبية عامة **1.0.0-beta.1**. مشروع مجاني ومفتوح المصدر من MindistryX، برخصة MIT، حتى يصير العربي مقروء داخل طرفية Pi Coding Agent. الكلام اللي تكتبه يبقى بترتيبه الأصلي في الجلسة وعند إرساله إلى النموذج. ما تحتاج تغيّر النموذج أو المزوّد أو تعليمات النظام. [English](README.md)

![عرض Pi Arabic لجواب عربي مختلط في Windows Terminal](docs/media/after.png)

في حزمتين، ومو نفس الشي:

- **`@mindistryx/pi-arabic-runtime`** — هذا اللي يفعّل عرض العربي. يضيف أمر `pi-arabic`، مبني على Pi **1.8.0**، ويشتغل يم نسخة `pi` العادية وما يستبدلها. أوامر `/arabic` موجودة داخله.
- **`pi-arabic`** — إضافة على Pi العادي. تحفظ الإعداد وتعرض فحص `/arabic` فقط. **تثبيت الإضافة وحدها ما يفعّل عرض العربي على Pi العادي.**

## التثبيت

تحتاج Node.js **22.19 أو أحدث** (npm يجي وياه)، وأي خط طرفية يعرض الحروف العربية.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

`pi-arabic` ياخذ نفس معاملات `pi`، ويستخدم نفس ملف Pi: المزوّدات، تسجيلات الدخول، النماذج، الإعدادات، المهارات، الإضافات، والجلسات. أمر `pi` العادي يبقى مثل ما هو.

إذا تريد تجربة بملف منفصل:

```sh
pi-arabic --agent-dir ./arabic-test-profile
```

- **تحديث:** `npm install -g @mindistryx/pi-arabic-runtime@beta`
- **رجوع لهذه النسخة التجريبية:** `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`
- **ترجع لـ Pi العادي بأي وقت:** شغّل `pi`
- **حذف:** `npm uninstall -g @mindistryx/pi-arabic-runtime`

الحذف ما يمسح ملف Pi. إذا تريد، احذف `pi-arabic.json` من مجلد الملف الشخصي (افتراضياً `~/.pi/agent/`).

التحديث الذاتي داخل `pi-arabic` موقف، حتى ما يطيح تعديل العربي ولا تنستبدل نسخة `pi`. التحديث يكون بأمر npm فوق.

**إضافة اختيارية للفحص فقط.** إذا بقيت على Pi العادي وتريد أوامر `/arabic` بدون عرض: `pi install npm:pi-arabic@beta`، والحذف `pi remove npm:pi-arabic`. من GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. هذي **ما تفعّل عرض العربي**.

**بدون إنترنت.** نزّل `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` و`SHA256SUMS` من إصدار [v1.0.0-beta.1](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1). تحقق بالأمر `sha256sum -c SHA256SUMS`، أو في PowerShell بالأمر `Get-FileHash -Algorithm SHA256`، ثم `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`.

المستودع: <https://github.com/MindistryX/pi-arabic>. على npm: [pi-arabic](https://www.npmjs.com/package/pi-arabic) و[@mindistryx/pi-arabic-runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime).

الخطوات فوق تكفي للبداية. التفاصيل وملاحظات ويندوز والأوضاع في [دليل التثبيت](docs/install.md).

## الأوامر

داخل `pi-arabic` هالأوامر تغيّر العرض. على Pi العادي تحفظ الإعداد وتعرض الفحص فقط، وما تفعّل العرض.

- `/arabic on` — خلي Pi يرتّب العربي ويشكّل الحروف.
- `/arabic off` — عطّل معالجة Pi للعربي.
- `/arabic auto` — اختيار تلقائي، وهو الافتراضي.
- `/arabic native` — خلي الطرفية نفسها تتولى عرض العربي إذا تدعمه.
- `/arabic status` — شوف وضع التشغيل والإعداد المحفوظ.
- `/arabic doctor` — شوف نسخة Pi وNode وإشارات الطرفية، وجرّب جملة عربية حتى تحكم على الخط.

غيّرت الوضع؟ أعد تشغيل `pi-arabic`. إذا محدد `PI_TUI_BIDI` بقيمة `visual` أو `native` أو `auto` أو `off`، ياخذ الأولوية. أمر `/arabic on` يخزّن `visual`. إذا انعكس النص أو تشكّل مرتين، جرّب `/arabic native`. إذا بقيت الحروف مقطعة أو معكوسة، جرّب `/arabic on`.

## النطاق والحدود

- يغطي كتابة العربي والرد المتدفق، والنص المختلط مع المسارات والكود، وحروف العراقية الشائعة والحركات، وMarkdown، ونسخ الرسالة بترتيبها الأصلي، والتحديد من وضع ملء الشاشة. النص الأصلي هو اللي يروح للمزوّد والسجل والأدوات وملفات الجلسة.
- العرض الاحتياطي يخلي لكل حرف عربي خلية واحدة قدر الإمكان، مو تشكيل OpenType كامل ولا دمج لام-ألف. السطر الملتف يحافظ على اتجاه الفقرة، مو على تضمينات معقدة بين السطور. ترتيب اليمين لليسار يصير تلقائياً، ومحاذاة الواجهة تبقى مثل شبكة Pi، فالفقرات ما تصير كلها محاذاة لليمين.
- تحديد الطرفية في الوضع العادي قد ينسخ أشكال العرض. استخدم نسخ آخر رسالة من Pi، أو التحديد من وضع ملء الشاشة. المحررات الخارجية اللي ترسم المؤشر بنفسها قد تتصرف بشكل مختلف. اللغة المختبرة هي العربية. الفارسية والأردية والعبرية غير معلنة كمدعومة.
- راجع [دليل التثبيت](docs/install.md) و[جدول التوافق](docs/compatibility.md) و[حل المشاكل](docs/troubleshooting.md) و[تدقيق الأمان](docs/security-audit.md) و[سياسة الأمان](SECURITY.md) و[المساهمة](CONTRIBUTING.md). [قبل](docs/media/before.png) · [بعد](docs/media/after.png) · [عرض قصير](docs/media/demo.gif)
