"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { NavBar } from "@/components/NavBar";
import { Textarea } from "@/components/Textarea";
import { formatEventDate, toEventAt } from "@/lib/date";
import { LivePreview } from "./LivePreview";
import { publishInvitation } from "./publish";
import { PublishedView } from "./PublishedView";

// 제목은 두 줄까지만 쓴다. 두 번째부터의 줄바꿈은 공백으로 바꾼다
function limitToTwoLines(text: string) {
  const [firstLine, ...rest] = text.split("\n");
  return rest.length > 1 ? `${firstLine}\n${rest.join(" ")}` : text;
}

export function CreateScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [eventAt, setEventAt] = useState(""); // 날짜 선택기의 값. 예: "2026-11-14T09:00"
  const [location, setLocation] = useState("");
  const [body, setBody] = useState("");
  const [published, setPublished] = useState<{ id: string; hostKey: string } | null>(null);

  const canPublish = Boolean(title.trim() && eventAt && location.trim() && body.trim());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canPublish) return;

    const { id, host_key } = await publishInvitation({
      title: title.trim(),
      event_at: toEventAt(eventAt),
      location: location.trim(),
      body: body.trim(),
    });
    setPublished({ id, hostKey: host_key });
  }

  if (published) {
    const invitationPath = `/i/${published.id}`;
    const invitationUrl = `${window.location.origin}${invitationPath}`;

    return (
      <PublishedView
        invitationUrl={invitationUrl}
        responsesUrl={`${invitationUrl}/responses?key=${published.hostKey}`}
        onViewInvitation={() => router.push(invitationPath)}
      />
    );
  }

  // 내용만 스크롤하고 버튼은 아래에 따로 자리를 잡아, 버튼이 내용을 가리지 않는다
  return (
    <form onSubmit={handleSubmit} className="flex h-dvh flex-col bg-surface-default">
      <main className="min-h-0 flex-1 overflow-y-auto scrollbar-gutter-stable">
        <div className="mx-auto flex w-full max-w-375 flex-col gap-control-compact">
          <NavBar title="초대장 만들기" />
          <div className="flex flex-col gap-section-lg px-page-horizontal pb-cover-inset">
            <div className="flex flex-col gap-stack-lg">
              <Textarea
                label="제목"
                required
                rows={2}
                maxLength={100}
                placeholder={"예) 허들링 클럽 2번째\n오프라인 밋업"}
                helper="엔터로 줄을 나눌 수 있어요 · 최대 2줄"
                value={title}
                onChange={(event) => setTitle(limitToTwoLines(event.target.value))}
              />
              <Input
                label="일시"
                required
                type="datetime-local"
                min="2000-01-01T00:00"
                max="9999-12-31T23:59"
                helper="예) 2026년 11월 14일 (토) 09:00"
                value={eventAt}
                onChange={(event) => setEventAt(event.target.value)}
              />
              <Input
                label="장소"
                required
                maxLength={200}
                placeholder="예) 세종 남극 기지"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
              <Textarea
                label="본문"
                required
                rows={4}
                maxLength={2000}
                placeholder="게스트에게 전할 초대 글을 적어주세요"
                value={body}
                onChange={(event) => setBody(event.target.value)}
              />
            </div>
            <LivePreview
              title={title}
              date={eventAt && formatEventDate(toEventAt(eventAt))}
              location={location}
              body={body}
            />
          </div>
        </div>
      </main>
      {/* scrollbar-gutter-stable: 위아래에 스크롤바 자리를 똑같이 비워 버튼과 폼의 줄을 맞춘다 */}
      <div className="shrink-0 overflow-hidden scrollbar-gutter-stable">
        <div className="mx-auto flex w-full max-w-375 flex-col p-page-horizontal">
          <Button type="submit" size="lg" disabled={!canPublish}>
            발행하기
          </Button>
        </div>
      </div>
    </form>
  );
}
