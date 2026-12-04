# Pi Arabic 1.0.0-beta.2

**Public npm beta / النسخة التجريبية العامة.** [Runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime) · [optional stock-Pi companion](https://www.npmjs.com/package/pi-arabic). `beta` points to Beta 2; `latest` remains Beta 1. Both public tarballs are byte-identical to the approved CI artifacts from `fc997aa`. The tag identifies that exact build source; updated instructions and public-registry evidence are on `main`.

**Install or update / تثبيت أو تحديث** (PowerShell or Linux; Node 22.19+):

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Rollback / رجوع: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. Remove / حذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

| Archive | SHA-256 |
|---|---|
| `mindistryx-pi-arabic-runtime-1.0.0-beta.2.tgz` | `c5d0239e7ea3778646a28deb66a308711f5af6ffc3f81f089c1ec5dd1be1cc1b` |
| `pi-arabic-1.0.0-beta.2.tgz` | `dbe9fd0b127436366411c95470099103ad1bea02fa8ccf2e9b9cadac0a2b0ee0` |

## English

The runtime installs `pi-arabic` alongside stock `pi` (upstream Pi 1.8.0). The optional `pi-arabic` companion cannot change stock Pi’s renderer. Choose the runtime to get the new typography.

- Arabic prose and editor rows on the visual backend align to the right automatically, including wrapped continuations. Cursor and mouse positions map back to the original graphemes; code, tables and interface borders keep their grid.
- For an isolated marked letter such as `سَّ`, the renderer can now retain the original base instead of forcing a presentation form absent from the primary font. Mixed Arabic and numbers such as `ت1/2` no longer confuse a fraction with a file path. Joins remain font-dependent: the six-beh test showed gaps in Cascadia and none in Courier New 6.95 and DejaVu Sans Mono 2.35 at the tested size. Try a separate terminal profile; no font or settings change is required or applied by Pi.
- `/arabic read reply.html` exports only the last visible reply to a **new local file**. Open it in a browser for font-level shaping; it is not a live editor. Treat the file as private if the reply is private.
- 91,699 Unicode 13 character-test vectors passed **at the paragraph-direction and grapheme-start ordering seam**. On the 600-row history benchmark, frame p95 fell from 40.72 to 16.09 ms. This measured the TUI writing to headless xterm, not the GPU or every workload.
- Windows Terminal passed edit, stream, resize and logical copy checks. VS Code 1.149.0’s integrated terminal ran the final archive in regular and fullscreen modes with an exact logical provider request; that smoke test does not certify every keybinding or clipboard path. xterm and native GTK VTE were also exercised. Real macOS Terminal, interactive WSL and SSH were not verified.

**Limitations:** ANSI cells do not carry arbitrary glyph positions; the visual editor keeps lam–alef as two editable graphemes. The active per-glyph fallback face is unknown. Native mode delegates shaping and alignment. For logical clipboard text, use Pi’s Copy Last Message, not terminal mouse selection.

## العربية

للعرض العربي نصّب حزمة التشغيل `@mindistryx/pi-arabic-runtime` وشغّل `pi-arabic`. تشتغل يم `pi` العادي بدون ما تستبدله. حزمة `pi-arabic` الاختيارية وحدها للتشخيص والإعدادات، مو لتغيير عرض Pi العادي.

- بالمحرّر والرد، الفقرة العربية تبدي من اليمين حتى إذا التفّ السطر. المؤشر يبقى مربوط بالحرف الأصلي؛ الكود والجداول وحدود الواجهة تبقى بشبكتها.
- تحسّن عرض الحرف المنفرد اللي عليه أكثر من حركة مثل `سَّ`، وتصحيح ترتيب `ت1/2` يمنع قراءة الكسر كأنه مسار ملف. اتصال الحروف يعتمد هم على الخط: بنفس الحجم ظهرت فراغات بـ Cascadia في اختبار `بببببب`، وما ظهرت بـ Courier New 6.95 وDejaVu Sans Mono 2.35. تقدر تقارن بخانة طرفية منفصلة بدون تغيير إعداداتك الأصلية.
- `/arabic read reply.html` يحفظ آخر جواب ظاهر فقط بملف جديد تفتحه محلياً بالمتصفح. هذا للقراءة، مو للتحرير المباشر. لا تترك جواب خاص بمجلد مشترك.
- نجحت ٩١٬٦٩٩ حالة Unicode 13 بفحص اتجاه الفقرة وترتيب بدايات الحروف المركّبة؛ هذا مو فحص لجمال الخط. باختبار سجل من ٦٠٠ سطر، نزل زمن الإطار عند المئين ٩٥ من ٤٠٫٧٢ إلى ١٦٫٠٩ ملي ثانية؛ القياس مو لزمن رسم الشاشة الفعلي.
- فحصنا الكتابة والتعديل والبث والنسخ المنطقي بـ Windows Terminal. وجرّبنا طرفية VS Code 1.149.0 المدمجة بالوضعين وتأكدنا من النص الواصل للمزوّد. جرّبنا xterm وGTK VTE أيضاً. ما اختبرنا طرفية macOS الفعلية أو جلسة WSL تفاعلية أو SSH.

**الحدود:** خلايا الطرفية مو بديل كامل لتشكيل المتصفح. لام وألف يبقن حرفين قابلين للتحرير، والخط البديل الفعلي لكل رمز مو معلوم. للنسخ بترتيب النص الأصلي استخدم أمر نسخ آخر رسالة من Pi.

### Compare / قارن بنفسك

![Beta 1 — Windows Terminal, Cascadia Mono](https://raw.githubusercontent.com/MindistryX/pi-arabic/fc997aa4e7cde89b6502c8e2f77f524d6c46251f/docs/typography/terminal/b2-beta1-f0-fullscreen.png)
![Beta 2 — same terminal and face](https://raw.githubusercontent.com/MindistryX/pi-arabic/fc997aa4e7cde89b6502c8e2f77f524d6c46251f/docs/typography/terminal/b2-beta2-f0-fullscreen.png)

[Font lab and reference renders](https://github.com/MindistryX/pi-arabic/blob/fc997aa/docs/typography/report.md) · [Final-archive host tests](https://github.com/MindistryX/pi-arabic/tree/d9d0587/docs/verification/v1.0.0-beta.2) · [CI](https://github.com/MindistryX/pi-arabic/actions/runs/47433870424)
