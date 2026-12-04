import { createAssistantMessageEventStream } from "@earendil-works/pi-ai";
import { writeFileSync } from "node:fs";

const lines = [
  "مرحبا، شلونك اليوم؟",
  "أريد منك تطوير المشروع وإصلاح جميع المشاكل.",
  "استخدم **Python** و`TypeScript` لتطوير المشروع.",
  "الإصدار v1.2.0 يحتوي على 150 مشكلة.",
  "المسار هو /src/components/terminal.ts",
  "هل يمكنك إصلاح المشكلة بدون التأثير على الكود الحالي؟",
  "السَّلَامُ عَلَيْكُمْ",
  "گول لي شنو المشكلة وشلون نحلها؟",
  "- افتح [التوثيق](https://example.org/docs).",
  "- الإنجليزية: emoji 🧪 and ASCII.",
  "| الحالة | Build |\n| --- | --- |\n| ناجح | v1.2.0 |",
  '```ts\nconst path = "/src/terminal.ts"; // مسار الملف\n```',
];

export default function (pi) {
  pi.on("input", async (event) => {
    if (process.env.ARABIC_PROMPT_LOG) writeFileSync(process.env.ARABIC_PROMPT_LOG, event.text, "utf8");
    return { action: "continue" };
  });
  pi.registerProvider("arabic-fixture", {
    baseUrl: "https://unused.invalid", apiKey: "fixture-not-a-secret", api: "arabic-fixture",
    models: [{ id: "local", name: "Offline Arabic fixture", reasoning: false, input: ["text"], cost: {input:0,output:0,cacheRead:0,cacheWrite:0}, contextWindow: 8192, maxTokens: 1024 }],
    streamSimple(model, context) {
      if (process.env.ARABIC_PROVIDER_LOG) {
        const lastUser = context.messages.findLast((message) => message.role === 'user');
        writeFileSync(process.env.ARABIC_PROVIDER_LOG, JSON.stringify(lastUser?.content ?? null), 'utf8');
      }
      const stream = createAssistantMessageEventStream();
      const block = { type:"text", text:"" };
      const partial = { role:"assistant", provider:model.provider, api:model.api, model:model.id, content:[block], usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}}, stopReason:"stop", timestamp:Date.now() };
      void (async () => {
        stream.push({type:"start", partial});
        stream.push({type:"text_start",contentIndex:0,partial});
        for (const delta of lines.join("\n\n").match(/[\s\S]{1,4}/gu) ?? []) {
          await new Promise(resolve => setTimeout(resolve,14));
          block.text += delta;
          stream.push({type:"text_delta",contentIndex:0,delta,partial:structuredClone(partial)});
        }
        stream.push({type:"text_end",contentIndex:0,content:block.text,partial});
        stream.push({type:"done",reason:"stop",message:partial});
        stream.end();
      })();
      return stream;
    },
  });
}
