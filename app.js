const $ = (id) => document.getElementById(id);
const form = document.querySelector("form");
const [statusCode, action, shape] = form.querySelectorAll("select");
const fragment = $("fragment");
for (const label of Object.keys(advice))
  if (![...statusCode.options].some((o) => o.value === label))
    statusCode.add(new Option(label));
function render() {
  const reason = statusCode.value;
  const hint = [
    "",
    "核对域名和响应类型，确认没有落到网站首页。",
    "检查业务错误体与协议版本。",
    "记录最后一个完整事件，检查是否已有部分输出。",
  ][shape.selectedIndex];
  const retry = [
    "",
    "创建任务前核查任务记录和幂等支持，防止重复计费。",
    "保留已接收内容，确认是否支持续传。",
  ][action.selectedIndex];
  $("headline").textContent = reason + " · " + action.value;
  $("retryGuide").hidden = !["429", "额度不足", "速率受限"].includes(reason);
  $("output").textContent = [advice[reason], hint, retry]
    .filter(Boolean)
    .join("\n\n");
  $("status").textContent = "";
  $("tip").textContent = "";
}
function inspect(text) {
  statusCode.value = diagnose(text);
  fragment.value = "";
  render();
  $("tip").textContent =
    "已遮蔽并丢弃全部原文，仅保留分类。分类为排查建议，不代表实际 HTTP 响应。";
}
fragment.onpaste = (e) => {
  e.preventDefault();
  inspect(e.clipboardData?.getData("text/plain") || "");
};
fragment.oninput = () => inspect(fragment.value);
fragment.ondrop = (e) => e.preventDefault();
function clear() {
  fragment.value = "";
  $("tip").textContent = "";
  statusCode.value = "不确定";
  render();
}
$("clear").onclick = () => {
  form.reset();
  clear();
  fragment.focus();
};
window.addEventListener("pagehide", clear);
form.oninput = render;
form.onreset = () => {
  fragment.value = "";
  $("tip").textContent = "";
  setTimeout(render, 0);
};
form.onsubmit = (e) => e.preventDefault();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制建议";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();

// Keep paste disabled when scripts fail to load.
fragment.disabled = false;
$("clear").disabled = false;
