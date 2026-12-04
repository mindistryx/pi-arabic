# Troubleshooting / حل المشاكل

| Symptom | What to check |
|---|---|
| Stock `pi` is unchanged after installing the extension | This is intentional. Install `@mindistryx/pi-arabic-runtime@beta` and launch **`pi-arabic`**. The companion alone cannot enable rendering. |
| `pi-arabic --version` says 1.8.0 | That is the upstream Pi version. Run `npm ls -g @mindistryx/pi-arabic-runtime` for the package version. Use `@beta` explicitly when updating. |
| Arabic is ordered twice | Try `/arabic native`, then restart. For a host without native BiDi try `/arabic on`. `/arabic status` reports the setting; `PI_TUI_BIDI` overrides it. |
| `بببببب` has gaps although the word order is right | Run `/arabic doctor`. Compare a separate profile at the same size with Courier New 6.95 or DejaVu Sans Mono 2.35. [Measured results](typography/report.md) do not guarantee every join. No need to install a font silently or patch a system DLL. |
| Stacked marks or lam–alef still look unlike a browser | The terminal grid cannot carry arbitrary shaped glyph positions. Use `/arabic read reply.html` with a **new** local filename, then open that file in a browser. Only the last visible reply is exported; delete it when done if private. |
| Prose aligns right but tables or code do not | Intended: structured blocks keep their grid and indentation. On the visual backend `PI_TUI_ALIGN` accepts `auto`, `left`, `right`. Native mode delegates layout to the host. |
| Copied text contains display forms | Use Pi’s Copy Last Message or fullscreen transcript selection. A terminal's own mouse selection may copy visual cells. |
| Changing mode has no effect | Restart `pi-arabic`, check `/arabic status` and check for `PI_TUI_BIDI` in the process environment. Under SSH/tmux the outer terminal does the painting. `auto` is a heuristic, not proof of shaping. |
| Self-update is blocked | Close Pi Arabic and run `npm install -g @mindistryx/pi-arabic-runtime@beta`. [Install, rollback, uninstall](install.md). |

**بالعربي:** إذا ترتيب الكلمات مضبوط بس الحروف بيها فراغات، قارن خطّين بنفس الحجم بملف طرفية منفصل. `/arabic doctor` ما يقدر يحدّد الخط البديل الحقيقي. إذا المشكلة بالترتيب المزدوج، جرّب `/arabic native` وأعد التشغيل. للحركات والربط الدقيق استخدم قراءة المتصفح. للنسخ المنطقي استخدم نسخ آخر رسالة من Pi.

[Compatibility by terminal](compatibility.md) · [Report a terminal issue](https://github.com/MindistryX/pi-arabic/issues/new?template=terminal_compatibility.yml). Use synthetic examples, not private prompts, session files or credentials. Report security issues [privately](../SECURITY.md).
