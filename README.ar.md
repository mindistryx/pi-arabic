# Pi Arabic — باي عربي

اكتب واقرأ العربي بطرفية Pi Coding Agent. ترتيب النص اللي يروح للمزوّد وينحفظ بالجلسة يبقى مثل ما كتبته. [English](README.md) · [إصدار بيتا ٢](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.2) · مشروع MindistryX برخصة MIT

## التثبيت أو التحديث — ويندوز ولينكس

تحتاج Node.js 22.19 أو أحدث. سكّر `pi-arabic` إذا مفتوح، وبـ PowerShell أو طرفية لينكس شغّل:

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

وسم **`beta` ينزّل `1.0.0-beta.2`**. خلّينا `latest` على بيتا ١ وقت النشر. [حزمة التشغيل](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime) تضيف أمر `pi-arabic` يم أمر `pi` بدون ما تستبدله، وتستخدم نفس الإعدادات والجلسات افتراضياً. للتجربة بملف منفصل: `pi-arabic --agent-dir ./arabic-test-profile`. حتى تعرف نسخة الحزمة استخدم `npm ls -g @mindistryx/pi-arabic-runtime`؛ أمر `pi-arabic --version` يعرض نسخة Pi الأساسية **1.8.0**.

أوامر `/arabic` موجودة بحزمة التشغيل. [الإضافة الاختيارية](https://www.npmjs.com/package/pi-arabic) للتشخيص وحفظ التفضيلات على Pi العادي؛ **وحدها ما تغيّر عرض العربي**. تثبيتها هناك بـ `pi install npm:pi-arabic@beta` وحذفها بـ `pi remove npm:pi-arabic`.

## شنو تغيّر ببيتا ٢؟

[بيتا ١](docs/typography/terminal/b2-beta1-f0-fullscreen.png) ← [بيتا ٢ بنفس الطرفية والخط](docs/typography/terminal/b2-beta2-f0-fullscreen.png)

- الفقرة العربية بالمحرّر والرد تصير محاذاتها يمين حتى إذا التفّ السطر. المؤشر يبقى مربوط بالحرف الأصلي، والكود والجداول تبقى بشبكتها. `PI_TUI_ALIGN` يقبل `auto` أو `left` أو `right` بدون تغيير ترتيب الحروف.
- تحسّن عرض الحرف المنفرد اللي عليه أكثر من حركة مثل `سَّ`. وانصلح ترتيب الكسر وسط العربي مثل `ت1/2`. [شوف القياسات وصور الحركات](docs/typography/report.md).
- `/arabic read reply.html` يحفظ آخر جواب ظاهر فقط بملف جديد تفتحه محلياً بالمتصفح، حتى تستفيد من تشكيل الخط خارج خلايا الطرفية. مو محرّر مباشر. لا تحفظ جواب خاص بمجلد مشترك.
- نجحت **٩١٬٦٩٩** حالة Unicode 13 بفحص اتجاه الفقرة وترتيب بدايات الحروف المركّبة. [بقياس سجل من ٦٠٠ سطر](docs/typography/bench/README.md) نزل زمن الإطار عند المئين ٩٥ من **٤٠٫٧٢ إلى ١٦٫٠٩ ملي ثانية**. القياس مو لزمن رسم الشاشة الفعلي.

## إذا الحروف بعدها مو واضحة

ابدأ بـ `/arabic doctor` و`/arabic status`. الوضع الافتراضي `/arabic auto`. إذا الطرفية بنفسها ترتّب وتشكّل العربي جرّب `/arabic native`؛ `/arabic on` يفرض معالجة Pi و`/arabic off` يوقفها. أعد التشغيل بعد تغيير الوضع.

إذا شفت فراغات بين حروف `بببببب`، قارن بنفس الحجم بخط Courier New 6.95 أو DejaVu Sans Mono 2.35 بملف طرفية منفصل. بهذي العيّنة الخطّين ما بيّنوا الفراغات المقاسة بـ Cascadia، بس مو ضمان لكل الكلمات. Pi ما يغيّر خط جهازك وما يعرف الخط البديل لكل حرف. لام وألف يبقن حرفين قابلين للتحرير. إذا تريد تنسخ بترتيب النص الأصلي، استخدم نسخ آخر رسالة من Pi بدل تحديد الطرفية.

[التثبيت والرجوع والحذف](docs/install.md) · [جدول التوافق، ومنه VS Code](docs/compatibility.md) · [حل المشاكل](docs/troubleshooting.md) · [سياسة الأمان](SECURITY.md)
