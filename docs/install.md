# Install and update / التثبيت والتحديث

Node.js **22.19+**. These commands work in Windows PowerShell and Linux shells. `@beta` matters: `latest` was intentionally left on Beta 1. الأوامر نفسها على ويندوز ولينكس؛ استخدم `@beta` حتى تاخذ بيتا ٢.

| Action / العملية | Command |
|---|---|
| Install or update after closing Pi Arabic / تثبيت أو تحديث | `npm install -g @mindistryx/pi-arabic-runtime@beta` |
| Pin Beta 2 / تثبيت نفس النسخة بالضبط | `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.2` |
| Start / تشغيل | `pi-arabic` |
| Check installed package version / فحص نسخة الحزمة | `npm ls -g @mindistryx/pi-arabic-runtime` |
| Roll back / رجوع لبيتا ١ | `npm install -g @mindistryx/pi-arabic-runtime@1.0.0-beta.1` |
| Remove runtime / حذف حزمة التشغيل | `npm uninstall -g @mindistryx/pi-arabic-runtime` |

Use `pi-arabic --agent-dir ./arabic-test-profile` to try an isolated profile. Otherwise the runtime uses your Pi profile. Uninstalling the runtime does not remove your profile. Do not delete your settings or auth files to update. The `pi` executable is separate. On Windows, if `pi-arabic` isn't found, check that the npm global prefix is on `PATH` and open a new terminal. `pi-arabic --version` reports upstream Pi 1.8.0, not the npm version. Update through npm, not built-in self-update.

للتجربة المنفصلة شغّل `pi-arabic --agent-dir ./arabic-test-profile`. بالحالة العادية يستخدم ملف Pi الموجود. الحذف ما يمسح جلساتك ولا تحتاج تمسح تسجيلات الدخول حتى تحدّث. `pi` الأصلي يبقى مستقل.

## Offline / بدون إنترنت

Download **both** `.tgz` archives and `SHA256SUMS` from [the Beta 2 prerelease](https://github.com/MindistryX/pi-arabic/releases/tag/v1.0.0-beta.2). From that folder:

```sh
sha256sum -c SHA256SUMS
npm install -g ./mindistryx-pi-arabic-runtime-1.0.0-beta.2.tgz
```

On PowerShell, run `Get-FileHash -Algorithm SHA256 *.tgz` and compare **both** values with `Get-Content SHA256SUMS` before using the same `npm install` command. نزّل الحزمتين وملف البصمات وقارن الأرقام قبل التثبيت.

## Optional stock-Pi companion / الإضافة الاختيارية

`pi install npm:pi-arabic@beta` installs the companion into stock Pi; `pi remove npm:pi-arabic` removes it. The runtime already includes the commands. Installing the companion alone does **not** add rendering hooks to stock Pi. إذا تريد عرض العربي نصّب حزمة التشغيل، مو الإضافة وحدها.

[Modes and font recommendations](../README.md#choose-a-mode-and-font) · [بالعربي](../README.ar.md) · [Terminal compatibility](compatibility.md)
