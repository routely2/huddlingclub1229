import { useId } from "react";
import { InvitationContent } from "@/components/InvitationContent";
import { Label } from "@/components/Label";

type LivePreviewProps = {
  title: string;
  date: string;
  location: string;
  body: string;
};

// 입력한 값을 그대로 보여주고, 빈 칸에는 안내 문구를 보여준다
export function LivePreview({ title, date, location, body }: LivePreviewProps) {
  const labelId = useId();

  return (
    <div className="flex flex-col items-start gap-inline-md">
      <Label id={labelId}>미리보기</Label>
      {/* tabIndex: 키보드로도 이 영역에 들어와 방향키로 스크롤할 수 있게 한다 */}
      <div
        role="region"
        aria-labelledby={labelId}
        tabIndex={0}
        className="h-463 w-full overflow-y-auto rounded-control border border-border-subtle outline-none focus-visible:border-action-primary"
      >
        <InvitationContent
          title={title.trim() ? title : "제목을 입력해 주세요"}
          date={date || "일시를 입력해 주세요"}
          location={location.trim() ? location : "장소를 입력해 주세요"}
          body={body.trim() ? body : "본문을 입력해 주세요"}
        />
      </div>
      <p className="typo-caption-md text-text-tertiary">
        입력하는 내용이 바로 미리보기에 반영돼요.
      </p>
    </div>
  );
}
