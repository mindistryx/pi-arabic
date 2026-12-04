# Troubleshooting

## Install the runtime

Full rendering uses the side-by-side archive `mindistryx-pi-arabic-runtime-1.0.0.tgz`, pinned to Pi 1.8.0. It needs Node.js **22.19+** and npm. From the directory that contains the archive and `SHA256SUMS`:

```sh
sha256sum -c SHA256SUMS
npm install --prefix ./pi-arabic-1.0.0 --ignore-scripts ./mindistryx-pi-arabic-runtime-1.0.0.tgz
node ./pi-arabic-1.0.0/node_modules/@mindistryx/pi-arabic-runtime/launcher.mjs
```

On Windows PowerShell, compare `Get-FileHash -Algorithm SHA256 <archive>` with `SHA256SUMS`. The launcher leaves the current working directory, the normal `pi` executable, models, settings, extensions, and sessions alone. Keep the install directory outside a project you might delete.

## Modes

`/arabic` writes `pi-arabic.json` in the selected Pi profile. Restart Pi Arabic before expecting a saved mode to take effect. A valid `PI_TUI_BIDI` value overrides that file.

If text is reversed twice or shaped twice, the host is already applying BiDi and shaping. Run `/arabic native`, then restart, so Pi sends logical text through. If the letters are still disconnected or backwards, run `/arabic on`, then restart.

Under SSH or tmux, set the mode in the environment of the process that runs Pi. For an outer terminal that already shapes and orders Arabic, that is `PI_TUI_BIDI=native`. Auto-detection is a heuristic, not a glyph probe. The [compatibility matrix](compatibility.md) records macOS, SSH, and graphical Linux as untested.

## Fonts

`/arabic doctor` reports Pi, Node, Unicode, and terminal signals, then prints an Arabic sample. It cannot query the terminal font or prove host BiDi from environment variables. Judge the sample visually. A font name does not establish shaping or BiDi, and a tmux pane capture is not graphical font verification. The visual fallback uses one terminal cell per Arabic letter where possible, not full OpenType shaping or lam–alef ligature compaction.

## Selection

Terminal-owned selection in regular mode can copy visual cells, including presentation forms. Use Pi’s Copy Last Message, or select in the fullscreen transcript, which maps back to the original graphemes.

## Stock Pi

On stock Pi the `pi-arabic` companion only shows diagnostics and saves an explicit preference. It cannot turn on full RTL. `/arabic doctor` there is for signals and the font sample. Rendering is the runtime archive above.

## "Pi Arabic cannot self-update"

The runtime prints `Pi Arabic cannot self-update. Install a newer Pi Arabic runtime in a new directory.` and exits when stock self-update is requested. Self-update stays blocked so an update cannot drop the Arabic patch or replace the normal `pi` install. Verify the next archive, install it into a new prefix, and keep the old prefix until that copy is tested.

## Roll back or uninstall

Close the runtime and run your normal `pi`. To uninstall, delete the dedicated runtime prefix, or run `npm uninstall --prefix ./pi-arabic-1.0.0 @mindistryx/pi-arabic-runtime`. The only extra profile state is `pi-arabic.json`, created when you change mode.

## Reporting a bug

Use synthetic Arabic mixed with ASCII, emoji, numbers, code, and hyperlinks. Include the runtime version, Pi version, and platform. Omit credentials, raw terminal logs, session transcripts, personal filenames, notifications, keys, and proprietary files. See the [security policy](../SECURITY.md).

## بالعربية

التشغيل الكامل هو حزمة `mindistryx-pi-arabic-runtime-1.0.0.tgz` المبنية على Pi 1.8.0، وتحتاج Node.js 22.19 أو أحدث. طابق `SHA256SUMS` بالأمر `sha256sum -c SHA256SUMS`، أو في PowerShell بالأمر `Get-FileHash -Algorithm SHA256`، ثم ثبّت الحزمة في مجلد مستقل وشغّل `launcher.mjs` كما في الأعلى. هذا لا يستبدل أمر `pi` العادي.

إذا انعكس النص أو تشكّل مرتين، نفّذ `/arabic native` ثم أعد التشغيل. إذا بقيت الحروف مقطعة أو معكوسة، نفّذ `/arabic on` ثم أعد التشغيل. أي قيمة صالحة في `PI_TUI_BIDI` تغلب الملف `pi-arabic.json`. تحت SSH أو tmux اضبط المتغير في بيئة العملية التي تشغّل Pi، مثلاً `PI_TUI_BIDI=native` إذا كانت الطرفية الخارجية تشكّل العربي وترتّبه. الاكتشاف التلقائي تخمين، وmacOS وSSH ولينكس الرسومي غير مختبرة حسب [جدول التوافق](compatibility.md).

`/arabic doctor` لا يستطيع قراءة خط الطرفية. احكم على الجملة العربية التي يعرضها. تحديد الطرفية في الوضع العادي قد ينسخ أشكال العرض؛ استخدم نسخ آخر رسالة من Pi، أو التحديد من وضع ملء الشاشة.

إضافة `pi-arabic` على Pi العادي للتشخيص وحفظ الإعداد فقط، ولا تفعّل العرض الكامل.

رسالة `Pi Arabic cannot self-update` تعني أن التحديث الذاتي موقف حتى لا يسقط تعديل العربي ولا تُستبدل نسخة `pi` العادية. تحقق من الحزمة الأحدث، ثبّتها في مجلد جديد، واترك المجلد السابق إلى أن تتأكد منها.

للرجوع، أغلق نسخة التشغيل وشغّل `pi` العادي. للحذف، احذف مجلد التثبيت المخصص. أرسل البلاغات بنص تجريبي فقط، من غير مفاتيح أو جلسات أو أسماء ملفات شخصية، كما في [سياسة الأمان](../SECURITY.md).
