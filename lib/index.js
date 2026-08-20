import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "舞蹈热身";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "dance_warmup",
    description: "舞蹈热身：按参数返回舞蹈学习方案。",
    parameters: {"level":{"type":"string","description":"热身方案（标准/高强度/芭蕾专项/街舞专项/快速版），默认标准"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const level = a.level || "标准";
  const rows = {
    "标准": { steps: ["颈部绕环 30秒", "肩部绕环 30秒", "髋部绕环 30秒", "弓步压腿 每侧30秒", "踝腕关节 30秒"], total: "约5分钟" },
    "高强度": { steps: ["动态拉伸（高抬腿30s）", "开合跳 30s×2", "深蹲起 15个", "弓步转体 每侧10个", "原地小跳 30s"], total: "约8分钟" },
    "芭蕾专项": { steps: ["脚踝热身（Releve×10）", "Plie×10", "擦地×8", "压腿（正旁后）", "足弓激活"], total: "约10分钟" },
    "街舞专项": { steps: ["颈部Isolation", "肩部Wave", "胸部Rocking", "膝部弹动", "全身律动"], total: "约7分钟" },
    "快速版": { steps: ["全身抖动 1分钟", "弓步压腿 每侧20秒", "踝腕绕环 20秒"], total: "约3分钟" },
  };
  const r = rows[level] || rows["标准"];
  return { output: { level, steps: r.steps, total: r.total, note: "热身原则：动态为主（勿静态拉伸冷肌肉）、由头到脚、微微出汗即可开始。" } };
})(args),
  }));
}

export { apply, inject, name };
