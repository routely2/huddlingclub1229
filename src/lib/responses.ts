import "server-only";
import { mockInvitation, mockResponses } from "@/lib/mock";

// 주소의 ?key= 값. 없으면 undefined, 여러 번 적으면 배열로 들어온다
type HostKey = string | string[] | undefined;

// 호스트에게 보여줄 초대장 정보와 응답을 가져온다. id나 key가 틀리면 null을 돌려준다.
// 비밀 키(host_key)는 돌려주는 값에 넣지 않는다.
export function getHostResponses(id: string, key: HostKey) {
  if (id !== mockInvitation.id) return null;

  // 가짜 데이터 단계에서만 demo를 key 없이 연다. Supabase를 연결할 때 이 예외를 지운다.
  const isDemoWithoutKey = id === "demo" && key === undefined;
  if (!isDemoWithoutKey && key !== mockInvitation.host_key) return null;

  const { title, event_at, location } = mockInvitation;
  const responses = mockResponses.filter((response) => response.invitation_id === id);

  return { invitation: { id, title, event_at, location }, responses };
}
