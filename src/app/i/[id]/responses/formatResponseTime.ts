const formatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// 응답을 보낸 시각을 한국 시간으로 보여준다. 예: "10월 12일 14:03"
export function formatResponseTime(iso: string): string {
  const parts = formatter.formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("month")}월 ${get("day")}일 ${get("hour")}:${get("minute")}`;
}
