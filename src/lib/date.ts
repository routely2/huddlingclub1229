const formatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// 저장된 일시를 한국 시간으로 보여준다. 예: "2026년 11월 14일 (토) 09:00"
export function formatEventDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("year")}년 ${get("month")}월 ${get("day")}일 (${get("weekday")}) ${get("hour")}:${get("minute")}`;
}

// 날짜 선택기의 값("2026-11-14T09:00")을 한국 시간으로 저장할 형식으로 바꾼다
export function toEventAt(inputValue: string): string {
  return `${inputValue}:00+09:00`;
}
