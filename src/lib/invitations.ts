import "server-only";
import { mockInvitation, type Invitation } from "@/lib/mock";

// 게스트에게 보여줘도 되는 값. 비밀 키(host_key)는 들어 있지 않다
export type PublicInvitation = Omit<Invitation, "host_key">;

// 초대장을 찾는다. 없으면 null을 돌려준다
// 지금은 가짜 데이터에서 찾는다. Supabase를 연결하면 이 함수 안쪽만 바꾼다
export async function getInvitation(id: string): Promise<PublicInvitation | null> {
  if (id !== mockInvitation.id) return null;

  // 비밀 키가 섞여 나가지 않도록 필요한 값만 골라서 돌려준다
  const { title, event_at, location, body } = mockInvitation;
  return { id, title, event_at, location, body };
}
