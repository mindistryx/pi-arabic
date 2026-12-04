# Troubleshooting

**Beta 2 / disconnected glyphs:** First compare `بببببب` with `دب دب` in `/arabic doctor`. If ordering is correct but joins have gaps, changing BiDi mode is not the same as changing fonts. In a **separate** Windows Terminal profile compare Cascadia Mono 2407.024 with Courier New 6.95 at identical size. See the [measured face comparisons](typography/report.md); check DejaVu Sans Mono if available. Do not install fonts or patch terminal DLLs to run Pi. If marks or ligatures are still unsuitable, the candidate can explicitly save a last-reply reading view: `/arabic read sample.html`. It is local, read-only and not a live terminal.

Full Arabic rendering is the `pi-arabic` command from `@mindistryx/pi-arabic-runtime` (public beta **1.0.0-beta.1**, pinned to Pi 1.8.0). Step-by-step install, including Windows and the offline archive, is in [install.md](install.md). **The `pi-arabic` extension on stock Pi does not enable rendering.**

## Install and launch

Node.js **22.19 or newer** (npm included) and a terminal font with Arabic coverage.

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

`pi-arabic` accepts the same arguments as `pi` and uses the same profile, providers, logins, models, settings, skills, extensions, and sessions. Normal `pi` is unchanged. For a separate profile: `pi-arabic --agent-dir ./arabic-test-profile`.

If Windows PowerShell or Windows Terminal says the command is not found, close the terminal and open it again so the npm global bin directory is on `PATH`.

## Modes

`/arabic` writes `pi-arabic.json` in the selected Pi profile only when you change the mode. Restart `pi-arabic` before expecting a saved mode to take effect. A valid `PI_TUI_BIDI` value overrides that file. Accepted values are `visual`, `native`, `auto`, and `off`. `/arabic on` stores `visual`.

If text is reversed twice or shaped twice, the host is already applying BiDi and shaping. Run `/arabic native`, then restart, so Pi sends logical text through. If the letters are still disconnected or backwards, run `/arabic on`, then restart.

Under SSH or tmux, set the mode in the environment of the process that runs `pi-arabic`. For an outer terminal that already shapes and orders Arabic, that is `PI_TUI_BIDI=native`. Auto-detection is a heuristic, not a glyph probe. The [compatibility matrix](compatibility.md) records macOS, SSH, and graphical Linux as untested. VS Code’s integrated terminal and WSL are untested too.

## Fonts

`/arabic doctor` reports Pi, Node, Unicode, and terminal signals, then prints an Arabic sample. It cannot query the terminal font or prove host BiDi from environment variables. Judge the sample visually. A font name does not establish shaping or BiDi, and a tmux pane capture is not graphical font verification. The visual fallback uses one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef ligature compaction.

## Selection

Terminal-owned selection in regular mode can copy visual cells, including presentation forms. Use Pi’s Copy Last Message, or select in the fullscreen transcript, which maps back to the original graphemes.

## Stock Pi

On stock Pi the `pi-arabic` companion only shows diagnostics and saves an explicit preference. It cannot turn on full RTL. `/arabic doctor` there is for signals and the font sample, and it prints: `Arabic rendering needs the Pi Arabic runtime: npm install -g @mindistryx/pi-arabic-runtime@beta, then run pi-arabic.`

Install that companion only if you want those diagnostics: `pi install npm:pi-arabic@beta`. Remove it with `pi remove npm:pi-arabic`. From GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`.

## "Pi Arabic cannot self-update"

The runtime prints `Pi Arabic cannot self-update. Update it with: npm install -g @mindistryx/pi-arabic-runtime@beta` and exits when stock self-update is requested. Self-update stays blocked so an update cannot drop the Arabic changes or replace the normal `pi` install.

Update with the npm command, which replaces the global package:

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

The sentence in the error is the launcher text. It is not a second install method.

## Roll back or uninstall

Roll back to this beta:

```sh
npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1
```

Or close `pi-arabic` and run normal `pi`. To uninstall:

```sh
npm uninstall -g @mindistryx/pi-arabic-runtime
```

The only extra profile state is `pi-arabic.json`, created when you change mode. Default folder: `~/.pi/agent/`.

Offline install from `mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz` is in [install.md](install.md). Verify with `sha256sum -c SHA256SUMS`, or in PowerShell `Get-FileHash -Algorithm SHA256`, then `npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.1.tgz`.

## Reporting a bug

Use synthetic Arabic mixed with ASCII, emoji, numbers, code, and hyperlinks. Never paste API keys, credentials, private prompts, or session files. Include the `pi-arabic` version, Pi version, and platform.

- Bug: <https://github.com/MindistryX/pi-arabic/issues/new?template=bug_report.yml>
- Terminal rendering: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>
- Vulnerabilities: [SECURITY.md](../SECURITY.md) (GitHub Security tab → “Report a vulnerability”), not a public issue.

## بالعربية

عرض العربي الكامل هو أمر `pi-arabic` من `@mindistryx/pi-arabic-runtime` (النسخة التجريبية العامة **1.0.0-beta.1**، على Pi 1.8.0). خطوات التثبيت، ومنها ويندوز والحزمة بدون إنترنت، في [install.md](install.md). **إضافة `pi-arabic` على Pi العادي ما تفعّل العرض.**

التثبيت والتشغيل:

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
pi-arabic
```

الأمر ياخذ نفس معاملات `pi` ونفس الملف والجلسات. `pi` العادي ما يتغير. ملف تجربة منفصل: `pi-arabic --agent-dir ./arabic-test-profile`. إذا PowerShell أو Windows Terminal قال الأمر مو موجود، سكّر الطرفية وافتحها حتى ينضاف مجلد أوامر npm العام إلى `PATH`.

`/arabic` يكتب `pi-arabic.json` فقط لما تغيّر الوضع. أعد تشغيل `pi-arabic` حتى يشتغل الوضع. `PI_TUI_BIDI` يغلب الملف. القيم: `visual` و`native` و`auto` و`off`. أمر `/arabic on` يخزّن `visual`.

إذا انعكس النص أو تشكّل مرتين، نفّذ `/arabic native` ثم أعد التشغيل. إذا بقيت الحروف مقطعة أو معكوسة، نفّذ `/arabic on` ثم أعد التشغيل. تحت SSH أو tmux اضبط المتغير في بيئة العملية اللي تشغّل `pi-arabic`، مثلاً `PI_TUI_BIDI=native` إذا الطرفية الخارجية تشكّل العربي وترتّبه. الاكتشاف التلقائي تخمين. macOS وSSH ولينكس الرسومي غير مختبرة حسب [جدول التوافق](compatibility.md)، وكذلك طرفية VS Code المدمجة وWSL.

`/arabic doctor` ما يقرأ خط الطرفية. احكم على الجملة العربية. تحديد الطرفية في الوضع العادي قد ينسخ أشكال العرض؛ استخدم نسخ آخر رسالة من Pi، أو التحديد من وضع ملء الشاشة.

على Pi العادي الإضافة للتشخيص وحفظ الإعداد فقط. `/arabic doctor` هناك يطبع: `Arabic rendering needs the Pi Arabic runtime: npm install -g @mindistryx/pi-arabic-runtime@beta, then run pi-arabic.` التثبيت الاختياري: `pi install npm:pi-arabic@beta`، والحذف `pi remove npm:pi-arabic`. من GitHub: `pi install git:github.com/MindistryX/pi-arabic@v1.0.0-beta.1`.

رسالة `Pi Arabic cannot self-update. Update it with: npm install -g @mindistryx/pi-arabic-runtime@beta` تعني إن التحديث الذاتي موقف حتى لا يسقط تعديل العربي ولا تُستبدل نسخة `pi`. التحديث بهالنسخة هو:

```sh
npm install -g @mindistryx/pi-arabic-runtime@beta
```

للرجوع: `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1`، أو شغّل `pi`. للحذف: `npm uninstall -g @mindistryx/pi-arabic-runtime`. الملف الزايد الوحيد هو `pi-arabic.json`، افتراضياً داخل `~/.pi/agent/`.

أرسل البلاغات بنص تجريبي فقط، من غير مفاتيح أو بيانات دخول أو برومبتات خاصة أو ملفات جلسات. نموذج الخطأ: <https://github.com/MindistryX/pi-arabic/issues/new?template=bug_report.yml>. توافق الطرفية: <https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml>. الثغرات عبر [سياسة الأمان](../SECURITY.md) (تبويب Security ثم “Report a vulnerability”)، مو Issue عام.
