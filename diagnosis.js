// Record only a public category. Discard all other text, including unknown credentials.
const advice = {
  400: "参数格式不符。把请求缩成单条消息，核对类型和必填字段；修正前不要重发。",
  401: "认证失败。在本机检查环境变量是否可见，确认 Bearer 或 x-api-key 用法；凭据未修复前停止。",
  403: "账号、分组或访问策略不允许。向管理员确认模型授权；不要反复尝试。",
  404: "资源或路径不存在。核对模型 ID、域名和重复的 /v1；路径未确认时停止。",
  413: "请求体超过限制。检查附件与 Base64 展开后的大小；压缩或拆分前不要重发。",
  422: "字段组合不被接受。查看字段层级和互斥选项；修正前停止。",
  429: "可能触发速率限制或配额不足。先看额度、Retry-After 和并发数；额度耗尽、结果未明或达到重试上限时停止。",
  500: "服务内部异常。核对状态页和请求编号；仅对确认可安全重复的操作有限重试，连续失败就停止并联系支持。",
  502: "网关没有收到有效上游响应。核对状态页和任务记录；无法确认是否已执行时停止。",
  503: "服务暂不可用。先看状态页与 Retry-After；等待窗口超过业务时限或重试预算用尽就停止。",
  504: "网关等待超时，后台可能仍在执行。先查询任务记录；结果未明时不要重新提交。",
  "200 / 输出异常":
    "HTTP 成功不代表业务成功。核对响应类型、错误体和结束标记；已有部分输出时先停止。",
  上下文过长:
    "上下文或预留输出超限。统计历史、工具和附件消耗，压缩后再试；未降到上限内时停止。",
  参数不支持:
    "当前模型或接口不接受该字段。检查所用协议并移除可选参数；兼容性未确认前停止。",
  "无效 JSON":
    "请求体或返回内容不是合法 JSON。检查引号、尾逗号、Content-Type 与截断；解析通过前停止。",
  "SSE 中断":
    "流可能被代理或超时截断。检查最后完整事件和协议结束标志；已有输出或不支持续传时不要整单重放。",
  额度不足:
    "余额或硬配额可能已用尽。停止自动重试，核对账号分组、账期和可用额度。不要将它当作短期限速反复请求。",
  速率受限:
    "请求或 Token 速率超限。暂停共享队列，核对 Retry-After，降低并发。超过业务时限或结果未明时不要重发。",
  不确定:
    "证据不足，不确定。请在本机核对 HTTP 状态、错误类型和任务记录；原因未明前停止自动重试。",
};
function diagnose(fragment) {
  const text = fragment.slice(0, 4096);
  const match = text.match(
    /(?:^\s*|\bHTTP(?:\/\d(?:\.\d)?)?\s+|\b(?:status(?:_?code)?|code|error)["'\s:=]+)(400|401|403|404|413|422|429|500|502|503|504)\b/im,
  );
  const status = match?.[1];
  // These errors often share HTTP 429 but require different retry decisions.
  if (!status || status === "429") {
    if (
      /\binsufficient_quota\b|\binsufficient balance\b|余额不足|额度不足|配额耗尽/i.test(
        text,
      )
    )
      return "额度不足";
    if (
      /\brate_limit_(?:exceeded|error)\b|too many requests|请求过于频繁/i.test(
        text,
      )
    )
      return "速率受限";
  }
  if (status && !["400", "422"].includes(status)) return status;
  if (!status) {
    if (/\b(?:invalid_api_key|authentication_error)\b/i.test(text))
      return "401";
    if (/\bpermission_error\b/i.test(text)) return "403";
    if (/\bmodel_not_found\b/i.test(text)) return "404";
  }
  if (
    /context[_ -](?:length[_ -]exceeded|window)|too many tokens|maximum context|上下文过长|prompt is too long/i.test(
      text,
    )
  )
    return "上下文过长";
  if (
    /unsupported[_ -](?:param|argument)|unrecognized request argument|parameter.*not supported|参数不支持|不支持的参数/i.test(
      text,
    )
  )
    return "参数不支持";
  if (
    /invalid[_ -]json|json[_ -](?:parse|invalid|decode)|unexpected token|无效 JSON|malformed json/i.test(
      text,
    )
  )
    return "无效 JSON";
  if (
    /(?:sse|stream|event-stream|流式).{0,80}(?:abort|interrupt|reset|disconnect|closed|truncat|中断|EOF)|premature close/i.test(
      text,
    )
  )
    return "SSE 中断";
  return status || "不确定";
}
