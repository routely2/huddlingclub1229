"use server"; // 이 파일의 함수는 서버에서만 실행된다

import { mockInvitation, type Invitation } from "@/lib/mock";

type InvitationInput = Pick<Invitation, "title" | "event_at" | "location" | "body">;
type PublishResult = Pick<Invitation, "id" | "host_key">;

// 가짜 발행: 입력값을 저장하지 않고 항상 예시 초대장의 ID와 비밀 키를 돌려준다.
// Supabase 저장을 붙일 때는 여기서 입력값을 검사한 뒤 저장한다.
export const publishInvitation: (input: InvitationInput) => Promise<PublishResult> = async () => ({
  id: mockInvitation.id,
  host_key: mockInvitation.host_key,
});
