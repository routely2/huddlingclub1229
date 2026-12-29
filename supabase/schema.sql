-- Supabase 대시보드의 SQL Editor에 전체를 붙여 넣고 한 번만 실행합니다.
begin;

-- 초대장
create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  host_key uuid not null default gen_random_uuid(), -- 응답 현황을 볼 때 쓰는 호스트 전용 비밀 키
  title text not null check (char_length(title) between 1 and 100),
  event_at timestamptz not null,
  location text not null check (char_length(location) between 1 and 200),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

-- 참석 응답
create table public.responses (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 50),
  attending boolean not null,
  companions integer not null default 0 check (companions between 0 and 20), -- 본인을 뺀 인원
  created_at timestamptz not null default now(),
  check (attending or companions = 0) -- 불참이면 동반 인원은 0
);

create index responses_invitation_id_idx on public.responses (invitation_id);

-- 브라우저의 직접 접근은 막고, 비밀 키를 쓰는 서버만 접근하게 합니다.
alter table public.invitations enable row level security;
alter table public.responses enable row level security;
revoke all on public.invitations, public.responses from anon, authenticated;
grant select, insert, update, delete on public.invitations, public.responses to service_role;

commit;
