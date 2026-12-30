// 화면을 확인하기 위한 가짜 데이터입니다. Supabase를 연결하면 진짜 데이터로 바꿉니다.
// 항목 이름은 supabase/schema.sql의 표와 같습니다.

export type Invitation = {
  id: string;
  host_key: string; // 응답 현황을 볼 때 쓰는 호스트 전용 비밀 키
  title: string;
  event_at: string;
  location: string;
  body: string;
};

export type InvitationResponse = {
  id: string;
  invitation_id: string;
  name: string;
  attending: boolean;
  companions: number; // 본인을 뺀 인원. 불참이면 0
  created_at: string; // 응답을 보낸 시각
};

export const mockInvitation: Invitation = {
  id: "demo", // 확인용 주소 /i/demo에 쓰는 값. 진짜 초대장은 무작위 UUID를 쓴다
  host_key: "e58a2d07-91bc-4f3a-8d64-5c7f0b9e12a6",
  title: "허들링 클럽 신년 모임",
  event_at: "2027-01-16T14:00:00+09:00", // 한국 시간 오후 2시
  location: "서울시 성동구 성수이로 00, 2층",
  body: "새해를 맞아 함께 모여요.\n맛있는 음식과 이야기를 나누는 자리예요.\n편한 마음으로 와 주세요!",
};

// 참석 2명 + 동반 2명 = 참석 인원 합계 4명, 불참 1명
export const mockResponses: InvitationResponse[] = [
  {
    id: "1f9d3c58-6a27-4e0b-b8f1-93a4d7e2650c",
    invitation_id: mockInvitation.id,
    name: "김허들",
    attending: true,
    companions: 2,
    created_at: "2026-12-28T14:03:00+09:00",
  },
  {
    id: "a4b7e016-2d95-4c38-8e6f-0d51c9f7b382",
    invitation_id: mockInvitation.id,
    name: "이펭귄",
    attending: true,
    companions: 0,
    created_at: "2026-12-28T15:20:00+09:00",
  },
  {
    id: "d82c5f71-b043-4a96-95de-7e18f3a06b2d",
    invitation_id: mockInvitation.id,
    name: "박남극",
    attending: false,
    companions: 0,
    created_at: "2026-12-29T09:41:00+09:00",
  },
];
