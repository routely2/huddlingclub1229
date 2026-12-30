import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EmptyState } from "@/components/EmptyState";
import { NavBar } from "@/components/NavBar";
import { ResponseRow } from "@/components/ResponseRow";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { formatEventDate } from "@/lib/date";
import type { InvitationResponse } from "@/lib/mock";
import { getHostResponses } from "@/lib/responses";
import { CopyInvitationButton } from "./CopyInvitationButton";
import { formatResponseTime } from "./formatResponseTime";

type ResponsesPageProps = PageProps<"/i/[id]/responses">;

export const metadata: Metadata = { title: "응답 현황" };

export default function ResponsesPage({ params, searchParams }: ResponsesPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-375 flex-1 flex-col gap-page-horizontal bg-surface-default">
      <NavBar title="응답 현황" />
      <Suspense
        fallback={
          <p role="status" className="text-center typo-body-md text-text-tertiary">
            응답을 불러오는 중이에요
          </p>
        }
      >
        <ResponsesContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ResponsesContent({ params, searchParams }: ResponsesPageProps) {
  const { id } = await params;
  const { key } = await searchParams;

  // id와 key 중 무엇이 틀렸는지 알려주지 않고 같은 안내 화면을 보여준다
  const result = getHostResponses(id, key);
  if (!result) notFound();

  const { invitation, responses } = result;
  const attending = responses.filter((response) => response.attending);
  const companions = attending.reduce((sum, response) => sum + response.companions, 0);

  return (
    <div className="flex w-full flex-col gap-section-lg px-page-horizontal pb-cover-inset">
      <SectionHeader
        subtitle="Responses"
        title={invitation.title}
        description={`${formatEventDate(invitation.event_at)} · ${invitation.location}`}
      />

      <div className="grid grid-cols-3 gap-inline-md">
        <StatCard label="참석" value={`${attending.length}명`} />
        <StatCard label="불참" value={`${responses.length - attending.length}명`} />
        <StatCard label="참석 인원 합계" value={`${attending.length + companions}명`} highlight />
      </div>

      <p className="typo-caption-md text-text-tertiary">참석 인원 합계 = 참석한 사람 + 동반 인원</p>

      <section className="flex flex-col gap-inline-md">
        <h2 className="typo-heading-md text-text-strong">응답 목록</h2>
        {responses.length === 0 ? (
          <EmptyState
            title="아직 응답이 없어요"
            description="초대장 링크를 공유하면 응답이 여기에 쌓여요."
          />
        ) : (
          <ul className="flex flex-col gap-inline-md">
            {responses.map((response) => (
              <li key={response.id}>
                <ResponseRow
                  name={response.name}
                  meta={getMeta(response)}
                  status={response.attending ? "yes" : "no"}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <CopyInvitationButton path={`/i/${invitation.id}`} />
    </div>
  );
}

// 참석이고 동반 인원이 있을 때만 인원을 시각 앞에 붙인다
function getMeta({ attending, companions, created_at }: InvitationResponse) {
  const time = formatResponseTime(created_at);
  return attending && companions > 0 ? `동반 ${companions}명 · ${time}` : time;
}
