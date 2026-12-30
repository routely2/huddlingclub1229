import { Image } from "@/components/Image";
import { InfoRow } from "@/components/InfoRow";
import { InvitationCover } from "@/components/InvitationCover";

type InvitationContentProps = {
  title: string;
  date: string; // 화면에 보여줄 글자. 예: "2026년 11월 14일 (토) 09:00"
  location: string;
  body: string;
  titleAs?: "h1" | "h2";
};

// 초대장 모습. /create 미리보기와 /i/[id]에서 함께 쓴다
export function InvitationContent({
  title,
  date,
  location,
  body,
  titleAs,
}: InvitationContentProps) {
  return (
    <div className="flex w-full flex-col bg-surface-default">
      <InvitationCover title={title} date={date} location={location} titleAs={titleAs} />

      <div className="flex flex-col items-center gap-52 px-page-horizontal py-cover-inset">
        <Image type="flag" alt="" />
        {/* 입력한 줄바꿈과 공백을 그대로 보여준다 */}
        <p className="w-full whitespace-pre-wrap wrap-anywhere text-center typo-preserved-regular-15-10 text-text-primary">
          {body}
        </p>
      </div>

      <div className="px-page-horizontal pt-stack-lg pb-section-lg">
        <div className="flex flex-col gap-control-compact rounded-card bg-surface-subtle p-page-horizontal">
          <InfoRow label="일시" value={date} />
          <InfoRow label="장소" value={location} />
        </div>
      </div>
    </div>
  );
}
