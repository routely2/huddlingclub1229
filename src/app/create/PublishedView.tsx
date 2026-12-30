import { useEffect, useRef } from "react";
import { Button } from "@/components/Button";
import { CopyLinkField } from "@/components/CopyLinkField";
import { NavBar } from "@/components/NavBar";
import { SuccessIcon } from "@/components/SuccessIcon";

type PublishedViewProps = {
  invitationUrl: string;
  responsesUrl: string;
  onViewInvitation: () => void;
};

export function PublishedView({
  invitationUrl,
  responsesUrl,
  onViewInvitation,
}: PublishedViewProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // 화면이 바뀐 것을 화면 낭독기가 읽도록 완료 제목으로 초점을 옮긴다
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-375 flex-col gap-page-horizontal bg-surface-default">
      <NavBar title="발행 완료" />
      <div className="flex flex-col gap-section-lg px-page-horizontal pb-cover-inset">
        <div className="flex flex-col items-center gap-stack-sm py-stack-lg text-center">
          <SuccessIcon />
          <h2 ref={titleRef} tabIndex={-1} className="typo-title-lg text-text-strong outline-none">
            초대장이 발행됐어요!
          </h2>
          <p className="typo-body-md text-text-secondary">아래 두 링크를 복사해 두세요.</p>
          {/* 저장 기능을 붙이면 이 안내를 지운다 */}
          <p className="typo-caption-md text-text-tertiary">
            아직 저장 기능이 없어요. 아래는 예시 초대장으로 가는 링크예요.
          </p>
        </div>
        <CopyLinkField
          title="초대장 링크"
          description="게스트에게 공유하는 링크예요."
          url={invitationUrl}
        />
        <CopyLinkField
          title="응답 현황 링크"
          description="호스트용이에요. 이 링크를 아는 사람은 응답 목록을 볼 수 있어요."
          url={responsesUrl}
        />
        <Button size="lg" onClick={onViewInvitation}>
          내 초대장 보기
        </Button>
      </div>
    </main>
  );
}
