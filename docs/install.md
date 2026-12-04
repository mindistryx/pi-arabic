# Install Pi Arabic

Public beta **1.0.0-beta.1**. This is the install path for Arabic rendering. The `pi-arabic` extension on stock Pi only saves a preference and prints diagnostics. **It does not enable Arabic rendering.**

Repository: <https://github.com/MindistryX/pi-arabic>. npm: [pi-arabic](https://www.npmjs.com/package/pi-arabic), [@mindistryx/pi-arabic-runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime). Release: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>.

## Requirements

- Node.js **22.19 or newer**. That install includes npm.
- A terminal font with Arabic coverage. Any font that can draw the letters is enough. `/arabic doctor` cannot read the font name for you; judge the sample it prints.
- An existing Pi setup is optional. `pi-arabic` can be the copy you use for Arabic. If `pi` is already installed, it stays installed and keeps working.

## Install

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

This adds a `pi-arabic` command. It does not replace or modify the `pi` command. Pi’s self-update is blocked inside `pi-arabic`, so a later Pi update cannot silently remove the Arabic changes.

## First run

```sh
pi-arabic
```

`pi-arabic` accepts the same arguments as `pi`. It uses the same Pi profile, providers, logins, models, settings, skills, extensions, and sessions as normal `pi`.

To try it without sharing that profile:

```sh
pi-arabic --agent-dir ./arabic-test-profile
```

When the TUI is open, run `/arabic doctor` and read the Arabic sample. If the letters are missing, switch the terminal font. If the order looks processed twice, see [Choosing a mode](#choosing-a-mode).

## Choosing a mode

| Command | What you get | Saved value |
| --- | --- | --- |
| `/arabic on` | Pi shapes Arabic and applies visual order. | `visual` |
| `/arabic native` | Pi sends logical text. Use this when the terminal already shapes and orders Arabic. | `native` |
| `/arabic auto` | Default. Visual fallback unless a direct native VTE signal is present. | `auto` |
| `/arabic off` | Pi does not apply its visual renderer. The terminal may still draw RTL on its own. | `off` |

A mode takes effect after you restart `pi-arabic`. The choice is written to `pi-arabic.json` in the selected Pi profile (default `~/.pi/agent/`) only when you change it.

A `PI_TUI_BIDI` environment variable overrides that file. The accepted values are `visual`, `native`, `auto`, and `off`. `/arabic on` stores `visual`, so the matching environment value is `PI_TUI_BIDI=visual`, not `on`.

If Arabic is reversed or shaped twice, run `/arabic native` and restart. If the letters stay disconnected or backwards, run `/arabic on` and restart. Auto-detection is a heuristic, not a font probe. Do not change the model, provider, system prompt, or locale to fix rendering.

## Check with /arabic doctor

`/arabic doctor` reports the Pi version, whether you are on the runtime or on stock Pi, the saved mode, the Node and Unicode versions, a grapheme probe, and terminal signals such as Windows Terminal, SSH, or tmux. It then prints an Arabic sample. It cannot query the terminal font or prove that the host already does BiDi.

On stock Pi the same command is diagnostics only. The status line says the rendering mode is not available, and the text points you at the runtime install command.

## Update

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

Close `pi-arabic` first. Do not use Pi’s built-in self-update. If you request it, the program prints `Pi Arabic cannot self-update. Update it with: npm install -g @mindistryx/pi-arabic-runtime@beta` and exits. The update path for this beta is the npm command above.

## Roll back

```sh
npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1
```

At any time you can ignore `pi-arabic` and run normal `pi`. That does not uninstall the runtime.

## Uninstall

```sh
npm uninstall -g @mindistryx/pi-arabic-runtime
```

Optional: delete `pi-arabic.json` from the Pi profile folder, default `~/.pi/agent/`. Leave the rest of the profile alone if you still use `pi`.

## Offline archive

On the GitHub release [v1.0.0-beta.1](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1), download:

- `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`
- `SHA256SUMS`

From the directory that contains both files:

```sh
sha256sum -c SHA256SUMS
npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

In Windows PowerShell, compare the archive hash with the line in `SHA256SUMS`:

```powershell
Get-FileHash -Algorithm SHA256 .\mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

Then:

```powershell
npm install -g .\mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

The published hash value is recorded with the release assets. This guide does not copy a hash that has not been filled in.

## Optional companion

This is only for people who stay on stock Pi and want `/arabic status` and `/arabic doctor` there. **It does not enable Arabic rendering.**

```sh
pi install npm:pi-arabic@beta
```

Remove it with:

```sh
pi remove npm:pi-arabic
```

From GitHub, at this beta’s tag:

```sh
pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1
```

On stock Pi the commands tell you: `Arabic rendering needs the Pi Arabic runtime: npm install -g @mindistryx/pi-arabic-runtime@beta, then run pi-arabic.`

## Windows notes

`pi-arabic` works from Windows PowerShell and from Windows Terminal. Tested combination: Windows Terminal 1.24 with Windows PowerShell.

If the shell says `pi-arabic` is not recognized, close that terminal and open it again so the npm global bin directory is on `PATH`. Then run `pi-arabic`.

The Pi profile folder is `~/.pi/agent/`. On Windows that is the `.pi\agent` directory inside your user folder.

Other platforms and the limits of what was tested are in [compatibility.md](compatibility.md). If something still looks wrong, see [troubleshooting.md](troubleshooting.md).

## بالعربية

هالدليل يشرح تثبيت عرض العربي. إضافة `pi-arabic` على Pi العادي تحفظ الإعداد وتعرض الفحص فقط. **ما تفعّل عرض العربي.**

المستودع: <https://github.com/MindistryX/pi-arabic>. على npm: [pi-arabic](https://www.npmjs.com/package/pi-arabic) و[@mindistryx/pi-arabic-runtime](https://www.npmjs.com/package/@mindistryx/pi-arabic-runtime). الإصدار: <https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1>.

### المتطلبات

- Node.js **22.19 أو أحدث**. npm يجي وياه.
- خط طرفية فيه حروف عربية. أي خط يعرض الحروف يكفي. `/arabic doctor` ما يقرأ اسم الخط؛ احكم على الجملة اللي يطبعها.
- تثبيت Pi من قبل اختياري. `pi-arabic` يقدر يكون النسخة اللي تستخدمها للعربي. إذا `pi` موجود، يبقى ويشتغل.

### التثبيت

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

هذا يضيف أمر `pi-arabic`. ما يستبدل أمر `pi` ولا يعدّله. التحديث الذاتي لـ Pi موقف داخل `pi-arabic`، حتى تحديث Pi لاحقاً ما يشيل تعديل العربي بهدوء.

### أول تشغيل

```sh
pi-arabic
```

`pi-arabic` ياخذ نفس معاملات `pi`، ويستخدم نفس الملف الشخصي والمزوّدات وتسجيلات الدخول والنماذج والإعدادات والمهارات والإضافات والجلسات.

للتجربة بملف منفصل:

```sh
pi-arabic --agent-dir ./arabic-test-profile
```

من داخل الواجهة نفّذ `/arabic doctor` واقرأ الجملة العربية. إذا الحروف ناقصة، غيّر خط الطرفية. إذا الترتيب طالع معالج مرتين، شوف [اختيار الوضع](#اختيار-الوضع).

### اختيار الوضع

| الأمر | النتيجة | القيمة المحفوظة |
| --- | --- | --- |
| `/arabic on` | Pi يشكّل العربي ويرتّبه بصرياً. | `visual` |
| `/arabic native` | Pi يرسل النص بترتيبه المنطقي. استخدمه إذا الطرفية أصلاً تشكّل العربي وترتّبه. | `native` |
| `/arabic auto` | الافتراضي. عرض احتياطي إلا إذا في إشارة VTE أصلية مباشرة. | `auto` |
| `/arabic off` | Pi ما يطبّق عارضه البصري. الطرفية قد تعرض اتجاه اليمين لليسار من نفسها. | `off` |

الوضع يشتغل بعد ما تعيد تشغيل `pi-arabic`. ينكتب في `pi-arabic.json` داخل ملف Pi (افتراضياً `~/.pi/agent/`) فقط لما تغيّره.

متغير `PI_TUI_BIDI` يغلب الملف. القيم المقبولة: `visual` و`native` و`auto` و`off`. أمر `/arabic on` يخزّن `visual`، فالقيمة المطابقة بالبيئة هي `PI_TUI_BIDI=visual` مو `on`.

إذا العربي انعكس أو تشكّل مرتين، نفّذ `/arabic native` ثم أعد التشغيل. إذا بقيت الحروف مقطعة أو معكوسة، نفّذ `/arabic on` ثم أعد التشغيل. الاختيار التلقائي تخمين، مو فحص للخط. لا تغيّر النموذج أو المزوّد أو تعليمات النظام حتى تصلح العرض.

### الفحص بأمر /arabic doctor

`/arabic doctor` يعرض نسخة Pi، وهل أنت على نسخة التشغيل أو على Pi العادي، والوضع المحفوظ، ونسخة Node وUnicode، وفحص حدود الحروف، وإشارات الطرفية مثل Windows Terminal أو SSH أو tmux. بعدها يطبع جملة عربية. ما يقدر يقرأ خط الطرفية ولا يثبت إن الجهاز أصلاً يسوّي BiDi.

على Pi العادي نفس الأمر للفحص فقط. سطر الحالة يقول إن وضع العرض غير متاح، والنص يعطيك أمر تثبيت نسخة التشغيل.

### التحديث

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

سكّر `pi-arabic` أولاً. لا تستخدم التحديث الذاتي داخل Pi. إذا طلبته، البرنامج يطبع `Pi Arabic cannot self-update. Update it with: npm install -g @mindistryx/pi-arabic-runtime@beta` ويوقف. طريق التحديث لهالنسخة هو أمر npm فوق.

### الرجوع لنسخة محددة

```sh
npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1
```

بأي وقت تقدر تتجاهل `pi-arabic` وتشغّل `pi` العادي. هذا ما يحذف نسخة التشغيل.

### الحذف

```sh
npm uninstall -g @mindistryx/pi-arabic-runtime
```

اختياري: احذف `pi-arabic.json` من مجلد ملف Pi، افتراضياً `~/.pi/agent/`. خلّ الباقي إذا لسه تستخدم `pi`.

### حزمة بدون إنترنت

من إصدار GitHub [v1.0.0-beta.1](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.1) نزّل:

- `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`
- `SHA256SUMS`

من المجلد اللي فيه الملفين:

```sh
sha256sum -c SHA256SUMS
npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

في Windows PowerShell قارن بصمة الملف مع السطر داخل `SHA256SUMS`:

```powershell
Get-FileHash -Algorithm SHA256 .\mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

ثم:

```powershell
npm install -g .\mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz
```

قيمة البصمة تنشر مع ملفات الإصدار. هذا الدليل ما يكتب الرقم قبل ما ينحط.

### الإضافة الاختيارية

هذي لمن يبقى على Pi العادي ويريد `/arabic status` و`/arabic doctor` هناك. **ما تفعّل عرض العربي.**

```sh
pi install npm:pi-arabic@beta
```

الحذف:

```sh
pi remove npm:pi-arabic
```

من GitHub، على وسم هالنسخة:

```sh
pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1
```

على Pi العادي الأوامر تقول: `Arabic rendering needs the Pi Arabic runtime: npm install -g @mindistryx/pi-arabic-runtime@beta, then run pi-arabic.`

### ملاحظات ويندوز

`pi-arabic` يشتغل من Windows PowerShell ومن Windows Terminal. التركيبة المختبرة: Windows Terminal 1.24 مع Windows PowerShell.

إذا الطرفية قالت إن `pi-arabic` مو معروف، سكّر هالطرفية وافتحها مرة ثانية حتى ينضاف مجلد أوامر npm العام إلى `PATH`. بعدين شغّل `pi-arabic`.

مجلد ملف Pi هو `~/.pi/agent/`. على ويندوز هذا مجلد `.pi\agent` داخل مجلد المستخدم.

باقي المنصات وحدود اللي انفحص في [compatibility.md](compatibility.md). إذا العرض لسه مو صحيح، شوف [troubleshooting.md](troubleshooting.md).
