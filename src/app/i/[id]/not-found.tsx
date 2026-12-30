import { EmptyState } from "@/components/EmptyState";

// 주소에 맞는 초대장이 없을 때 보이는 화면. 응답 현황 화면도 함께 쓴다
export default function InvitationNotFound() {
  return (
    <main className="mx-auto w-full max-w-375 px-page-horizontal py-cover-inset">
      <EmptyState
        titleAs="h1"
        title="초대장을 찾을 수 없어요"
        description="링크가 맞는지 다시 확인해 주세요."
      />
    </main>
  );
}
