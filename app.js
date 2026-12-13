"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  const notes = {
    400: "参数不符合接口约定。检查模型、字段类型和必填项，先缩成一条消息再逐项恢复。",
    401: "检查服务端运行环境是否配置了正确的认证凭据，核对所选服务的认证方式。",
    403: "核对账号、分组和模型权限，请管理员确认授权范围。",
    404: "比对服务根地址、版本前缀和资源 ID；确认是否把 /v1 写了两次。",
    413: "缩小单次请求体或拆分附件，注意 Base64 编码后的体积。",
    422: "请求可解析但字段组合不被接受。核对嵌套对象和互斥选项。",
    429: "区分配额耗尽与速率限制。前者先解决额度；后者依照 Retry-After 降低并发。",
    500: "记录时间和请求编号，核对服务状态；持续失败时提交最小复现。",
    502: "网关未获得可用的上游响应。用同样协议的小样本检查上游状态。",
    503: "服务暂时不可用，检查状态页与 Retry-After。",
    504: "网关等待超时，后台任务可能仍在执行，先查询任务状态。",
    "200 / 输出异常":
      "核对 Content-Type 与结束标记，再检查返回内容中是否有业务错误、截断或空结果。",
  };
  const hint = [
    "",
    "核对域名与响应类型，确认请求没有落到网站首页。",
    "检查返回的 error、业务状态码和协议版本。",
    "记录最后一个完整事件，先检查是否已经生成部分结果。",
  ][inputs[2].selectedIndex];
  const retry =
    b === "创建生成任务"
      ? "提交前先查任务记录和幂等支持，避免重复生成或计费。"
      : b === "流式回答中断"
        ? "保留已接收内容；核对是否支持续传，避免拼接重复文本。"
        : ["429", "500", "502", "503", "504"].includes(a)
          ? "仅在确认临时故障后有限次退避重试，达到上限即停止。"
          : "先纠正原因，再发起查询。";
  return [a + " · " + b, [notes[a], hint, retry].filter(Boolean).join("\n\n")];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
