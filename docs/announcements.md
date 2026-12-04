# Announcement drafts

**DRAFTS — do not post until the owner approves.**

Same facts in every draft. Do not add test results, checksums, or a claim that public installation was verified. Do not say the `pi-arabic` extension turns on Arabic rendering in stock Pi.

Screenshots: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png> and <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>.

Terminal reports: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>. Synthetic text only.

## LinkedIn (English)

Arabic in Pi Coding Agent’s terminal can show up as disconnected letters, or in the wrong order next to a path or a piece of code. The text stored for the model and the session is still the original Unicode. The gap is the terminal rendering.

Pi Arabic 1.0.0-beta.1 is a free MIT-licensed public beta from MindistryX. The `pi-arabic` command, from `@mindistryx/pi-arabic-runtime`, shapes and orders Arabic for display and leaves the stored text unchanged. It uses the same Pi profile, providers, logins, models, settings, skills, extensions, and sessions as `pi`, and it does not replace `pi`. Installing only the `pi-arabic` extension does not enable Arabic rendering on stock Pi.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 or newer (npm included) and a terminal font with Arabic coverage. Update: `npm install -g @mindistryx/pi-arabic-runtime@beta`. Roll back: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. Run `pi` at any time. Uninstall: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

Optional separate profile: `pi-arabic --agent-dir ./arabic-test-profile`. Optional stock-Pi diagnostics, not rendering: `pi install npm:pi-arabic@beta` (`pi remove npm:pi-arabic`). From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. Offline: download `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` and `SHA256SUMS` from the release, verify with `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`), then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`. Steps: <https://github.com/MindistryX/pi-arabic>.

Before: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
After: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

Tested: Windows Terminal 1.24 + Windows PowerShell (interactive, real), Linux (Debian) in tmux, regular and fullscreen modes, narrow and wide layouts, xterm.js headless. Not tested: the VS Code integrated terminal (blocked), WSL, macOS, SSH, and graphical Linux terminals other than via tmux capture. Persian, Urdu, and Hebrew are not declared supported.

The visual fallback is one cell per Arabic letter where possible, not full OpenType shaping or lam–alef compaction. Soft wraps keep base direction, not arbitrary embeddings across rows. Paragraphs are not globally right-aligned. Regular-mode terminal selection can copy visual cells; Pi’s Copy Last Message, or fullscreen selection, copies the original text.

If you can try another terminal, please open a terminal-compatibility report and use synthetic text only: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>.

## LinkedIn (العربية)

العربي داخل طرفية Pi Coding Agent قد يطلع حروفاً متفرقة، أو بترتيب غلط يم مسار أو كود. النص المحفوظ للنموذج وللجلسة يبقى بترتيبه الأصلي. النقص في عرض الطرفية.

Pi Arabic 1.0.0-beta.1 نسخة تجريبية عامة مجانية من MindistryX برخصة MIT. أمر `pi-arabic` من الحزمة `@mindistryx/pi-arabic-runtime` يشكّل الحروف ويرتّبها للعرض، والنص المخزون ما يتغير. يستخدم نفس ملف Pi والمزوّدات وتسجيلات الدخول والنماذج والإعدادات والمهارات والإضافات والجلسات، وما يستبدل أمر `pi`. تثبيت إضافة `pi-arabic` وحدها ما يفعّل عرض العربي على Pi العادي.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

تحتاج Node.js 22.19 أو أحدث (npm يجي وياه) وخط طرفية فيه عربي. التحديث: `npm install -g @mindistryx/pi-arabic-runtime@beta`. الرجوع: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. بأي وقت شغّل `pi`. الحذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

ملف تجربة منفصل: `pi-arabic --agent-dir ./arabic-test-profile`. فحص على Pi العادي، مو عرض: `pi install npm:pi-arabic@beta` والحذف `pi remove npm:pi-arabic`. من GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. بدون إنترنت: نزّل `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` و`SHA256SUMS` من الإصدار، تحقق بـ `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`)، ثم `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`. الخطوات: <https://github.com/MindistryX/pi-arabic>.

قبل: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
بعد: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

انفحص على Windows Terminal 1.24 مع Windows PowerShell (استخدام فعلي)، ولينكس (Debian) داخل tmux، والوضع العادي وملء الشاشة، والعرض الضيّق والواسع، وxterm.js بدون واجهة. ما انفحص: طرفية VS Code المدمجة (التشغيل انحجب)، وWSL، وmacOS، وSSH، وطرفيات لينكس الرسومية بغير التقاط tmux. الفارسية والأردية والعبرية غير معلنة كمدعومة.

العرض الاحتياطي خلية واحدة لكل حرف عربي قدر الإمكان، مو تشكيل OpenType كامل ولا دمج لام-ألف. السطر الملتف يحافظ على اتجاه الفقرة. الفقرات ما تصير محاذاة لليمين بالكامل. تحديد الطرفية في الوضع العادي قد ينسخ شكل العرض؛ نسخ آخر رسالة من Pi، أو التحديد من ملء الشاشة، ينسخ النص الأصلي.

إذا تجرب طرفية ثانية، افتح نموذج توافق الطرفية بنص تجريبي فقط: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>.

## Reddit (English)

Arabic mixed with paths and code in Pi’s terminal was hard to read: letters stayed disconnected, and the order did not follow the sentence. The string sent to the model was already fine. Pi Arabic 1.0.0-beta.1 is a public beta that renders Arabic in a separate `pi-arabic` command. Stock Pi has no hook for the built-in transcript or for stdin decoding, so the `pi-arabic` extension alone does not enable rendering.

MindistryX, MIT license. Same Pi profile and the same providers, logins, models, settings, skills, extensions, and sessions. `pi` itself is unchanged.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 or newer. Update: `npm install -g @mindistryx/pi-arabic-runtime@beta`. Roll back to this beta: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. Run `pi` whenever you want stock Pi. Uninstall: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

Separate profile if you want one: `pi-arabic --agent-dir ./arabic-test-profile`. Diagnostics on stock Pi, still not rendering: `pi install npm:pi-arabic@beta`, remove with `pi remove npm:pi-arabic`. From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. Offline: the `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` asset and `SHA256SUMS` on the release, then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` after `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`).

<https://github.com/MindistryX/pi-arabic>
Before: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
After: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

Tested: Windows Terminal 1.24 + Windows PowerShell (interactive, real), Linux (Debian) in tmux, regular and fullscreen, narrow and wide layouts, xterm.js headless. Not tested: VS Code’s integrated terminal (blocked), WSL, macOS, SSH, graphical Linux terminals other than via tmux capture. Persian, Urdu, and Hebrew are not declared supported.

Limits: one cell per Arabic letter where possible, not full OpenType or lam–alef compaction; soft wraps keep base direction only; paragraphs are not globally right-aligned; regular-mode selection can copy visual cells (use Copy Last Message or fullscreen selection).

I would like reports from other terminals. Use the terminal-compatibility form and synthetic text only, not real prompts or session files: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>.

## Reddit (العربية)

العربي ويّا المسارات والكود داخل طرفية Pi كان يطلع مو مقروء: حروف متفرقة، وترتيب ما يمشي مع الجملة. النص اللي يروح للنموذج أصلاً سليم. Pi Arabic 1.0.0-beta.1 نسخة تجريبية عامة تعرض العربي بأمر منفصل اسمه `pi-arabic`. Pi العادي ما فيه نقطة ربط لعرض الردود المدمجة ولا لقراءة الإدخال، فإضافة `pi-arabic` وحدها ما تفعّل العرض.

من MindistryX، برخصة MIT. نفس ملف Pi ونفس المزوّدات وتسجيلات الدخول والنماذج والإعدادات والمهارات والإضافات والجلسات. أمر `pi` ما يتغير.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 أو أحدث. التحديث: `npm install -g @mindistryx/pi-arabic-runtime@beta`. الرجوع لهالنسخة: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. شغّل `pi` بأي وقت. الحذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

ملف منفصل إذا تبيه: `pi-arabic --agent-dir ./arabic-test-profile`. فحص على Pi العادي، مو عرض: `pi install npm:pi-arabic@beta`، والحذف `pi remove npm:pi-arabic`. من GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. بدون إنترنت: ملف `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` و`SHA256SUMS` من الإصدار، ثم `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` بعد `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`).

<https://github.com/MindistryX/pi-arabic>
قبل: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
بعد: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

انفحص: Windows Terminal 1.24 مع Windows PowerShell (استخدام فعلي)، لينكس (Debian) داخل tmux، الوضع العادي وملء الشاشة، العرض الضيّق والواسع، وxterm.js بدون واجهة. ما انفحص: طرفية VS Code المدمجة (التشغيل انحجب)، WSL، macOS، SSH، وطرفيات لينكس الرسومية بغير التقاط tmux. الفارسية والأردية والعبرية غير معلنة كمدعومة.

الحدود: خلية واحدة لكل حرف عربي قدر الإمكان، مو OpenType كامل ولا دمج لام-ألف. السطر الملتف يحافظ على اتجاه الفقرة فقط. الفقرات مو محاذاة لليمين بالكامل. تحديد الوضع العادي قد ينسخ شكل العرض (استخدم نسخ آخر رسالة أو تحديد ملء الشاشة).

يفيدني تقرير من طرفية ثانية. استخدم نموذج توافق الطرفية ونص تجريبي فقط، بلا برومبتات أو ملفات جلسات: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>.

## GitHub (English)

**Pi Arabic 1.0.0-beta.1 — public beta**

Arabic in Pi’s terminal can be disconnected or ordered wrong, especially beside paths and code. Pi Arabic keeps that Unicode unchanged for the model, sessions, and logical copy, and draws a visual line in the `pi-arabic` command.

The runtime package is `@mindistryx/pi-arabic-runtime`. The `pi-arabic` extension is optional and diagnostic. Installing only the extension does not enable Arabic rendering on stock Pi.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 or newer, and a font with Arabic coverage. `pi-arabic` takes the same arguments as `pi` and uses the same profile, providers, logins, models, settings, skills, extensions, and sessions. `pi` is not replaced. Pi self-update is blocked inside `pi-arabic`.

Update: `npm install -g @mindistryx/pi-arabic-runtime@beta`
Roll back: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`
Stock Pi at any time: `pi`
Uninstall: `npm uninstall -g @mindistryx/pi-arabic-runtime`

Separate profile: `pi-arabic --agent-dir ./arabic-test-profile`
Companion, diagnostics only: `pi install npm:pi-arabic@beta` and `pi remove npm:pi-arabic`
Git tag: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`
Offline: `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` plus `SHA256SUMS` on this release, then `sha256sum -c SHA256SUMS` (or PowerShell `Get-FileHash -Algorithm SHA256`) and `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`

Release: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>
npm runtime: <https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime>
npm extension: <https://www.npmjs.com/package/pi-arabic>

Before: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
After: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

Tested: Windows Terminal 1.24 + Windows PowerShell (interactive, real), Linux (Debian) in tmux, regular and fullscreen modes, narrow and wide layouts, xterm.js headless. Not tested: VS Code integrated terminal (blocked), WSL, macOS, SSH, graphical Linux terminals other than via tmux capture. Persian, Urdu, and Hebrew are not declared supported.

Known limits: one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef compaction; soft wraps keep base direction, not arbitrary embeddings; paragraphs are not globally right-aligned; regular-mode selection can copy visual cells. Use Copy Last Message or fullscreen transcript selection for the original text. Modes apply after restarting `pi-arabic`.

Please report other terminals with the terminal-compatibility form. Synthetic text only: no API keys, credentials, private prompts, or session files. <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>

## GitHub (العربية)

**Pi Arabic 1.0.0-beta.1 — نسخة تجريبية عامة**

العربي داخل طرفية Pi قد يطلع متقطع أو بترتيب غلط، خاصة يم مسار أو كود. Pi Arabic يخلي اليونيكود الأصلي مثل ما هو للنموذج والجلسات والنسخ المنطقي، ويرسم سطراً بصرياً داخل أمر `pi-arabic`.

حزمة التشغيل هي `@mindistryx/pi-arabic-runtime`. إضافة `pi-arabic` اختيارية وللتشخيص. تثبيتها وحدها ما يفعّل عرض العربي على Pi العادي.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 أو أحدث، وخط فيه حروف عربية. `pi-arabic` ياخذ نفس معاملات `pi` ويستخدم نفس الملف والمزوّدات وتسجيلات الدخول والنماذج والإعدادات والمهارات والإضافات والجلسات. `pi` ما ينستبدل. التحديث الذاتي موقف داخل `pi-arabic`.

التحديث: `npm install -g @mindistryx/pi-arabic-runtime@beta`
الرجوع: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`
Pi العادي بأي وقت: `pi`
الحذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`

ملف منفصل: `pi-arabic --agent-dir ./arabic-test-profile`
الإضافة للفحص فقط: `pi install npm:pi-arabic@beta` و`pi remove npm:pi-arabic`
من Git: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`
بدون إنترنت: `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` مع `SHA256SUMS` من هذا الإصدار، ثم `sha256sum -c SHA256SUMS` (أو PowerShell `Get-FileHash -Algorithm SHA256`) وبعدها `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`

الإصدار: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>
حزمة التشغيل: <https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime>
الإضافة: <https://www.npmjs.com/package/pi-arabic>

قبل: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
بعد: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

انفحص: Windows Terminal 1.24 مع Windows PowerShell (استخدام فعلي)، لينكس (Debian) داخل tmux، الوضع العادي وملء الشاشة، العرض الضيّق والواسع، وxterm.js بدون واجهة. ما انفحص: طرفية VS Code المدمجة (التشغيل انحجب)، WSL، macOS، SSH، وطرفيات لينكس الرسومية بغير التقاط tmux. الفارسية والأردية والعبرية غير معلنة كمدعومة.

حدود معروفة: خلية واحدة لكل حرف عربي قدر الإمكان، مو تشكيل OpenType كامل ولا دمج لام-ألف. السطر الملتف يحافظ على اتجاه الفقرة، مو التضمينات المعقدة. الفقرات مو محاذاة لليمين بالكامل. تحديد الوضع العادي قد ينسخ خلايا العرض. للنص الأصلي استخدم نسخ آخر رسالة أو تحديد ملء الشاشة. الوضع يشتغل بعد إعادة تشغيل `pi-arabic`.

إذا عندك طرفية ثانية، أرسل تقرير توافق بنص تجريبي فقط: بلا مفاتيح API أو بيانات دخول أو برومبتات خاصة أو ملفات جلسات. <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>

## Discord (English)

Public beta of Pi Arabic, 1.0.0-beta.1. Arabic in Pi’s terminal was disconnected or in the wrong order around paths and code. `pi-arabic` draws a visual line and leaves the original Unicode for the model and the session. It does not replace `pi`. The stock `pi-arabic` extension only diagnoses; it does not enable rendering.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 or newer and an Arabic-capable font. Same arguments and the same Pi profile as `pi`. Update: `npm install -g @mindistryx/pi-arabic-runtime@beta`. Roll back: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. Run `pi` any time. Uninstall: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

Separate profile: `pi-arabic --agent-dir ./arabic-test-profile`. Companion, not rendering: `pi install npm:pi-arabic@beta`, remove with `pi remove npm:pi-arabic`. From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. Offline: `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`), then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`. Release: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>.

Before: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
After: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

Tested: Windows Terminal 1.24 + Windows PowerShell (interactive, real), Linux (Debian) in tmux, regular and fullscreen, narrow and wide layouts, xterm.js headless. Not tested: VS Code integrated terminal (blocked), WSL, macOS, SSH, graphical Linux terminals other than via tmux capture. Persian, Urdu, and Hebrew are not declared supported.

Limits: one cell per Arabic letter where possible, not full OpenType or lam–alef; soft wraps keep base direction only; not globally right-aligned; regular-mode selection can copy visual cells.

If you try another terminal, use the compatibility form and synthetic text only: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>

## Discord (العربية)

نسخة تجريبية عامة من Pi Arabic، 1.0.0-beta.1. العربي داخل طرفية Pi كان يطلع متقطع أو بترتيب غلط يم المسارات والكود. `pi-arabic` يرسم سطراً للعرض ويخلّي اليونيكود الأصلي للنموذج والجلسة. ما يستبدل `pi`. إضافة `pi-arabic` على Pi العادي للفحص فقط، وما تفعّل العرض.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

Node.js 22.19 أو أحدث وخط يدعم العربي. نفس معاملات `pi` ونفس الملف. التحديث: `npm install -g @mindistryx/pi-arabic-runtime@beta`. الرجوع: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`. شغّل `pi` بأي وقت. الحذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`.

ملف منفصل: `pi-arabic --agent-dir ./arabic-test-profile`. الإضافة للفحص فقط وما تفعّل العرض: `pi install npm:pi-arabic@beta`، والحذف `pi remove npm:pi-arabic`. من GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`. بدون إنترنت: `sha256sum -c SHA256SUMS` (PowerShell: `Get-FileHash -Algorithm SHA256`) ثم `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`. الإصدار: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>.

قبل: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/before.png>
بعد: <https://raw.githubusercontent.com/MindistryX/pi-arabic/main/docs/media/after.png>

انفحص: Windows Terminal 1.24 مع Windows PowerShell (استخدام فعلي)، لينكس (Debian) داخل tmux، الوضع العادي وملء الشاشة، العرض الضيّق والواسع، وxterm.js بدون واجهة. ما انفحص: طرفية VS Code المدمجة (التشغيل انحجب)، WSL، macOS، SSH، وطرفيات لينكس الرسومية بغير التقاط tmux. الفارسية والأردية والعبرية غير معلنة كمدعومة.

الحدود: خلية لكل حرف عربي قدر الإمكان، مو OpenType كامل ولا لام-ألف. السطر الملتف يحافظ على اتجاه الفقرة فقط. مو محاذاة يمين كاملة. تحديد الوضع العادي قد ينسخ شكل العرض.

إذا تجرب طرفية ثانية، استخدم نموذج التوافق ونص تجريبي فقط: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>
