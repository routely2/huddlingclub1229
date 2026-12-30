import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InvitationContent } from "@/components/InvitationContent";
import { formatEventDate } from "@/lib/date";
import { getInvitation } from "@/lib/invitations";
import { RSVPSection } from "./RSVPSection";

type InvitationPageProps = PageProps<"/i/[id]">;

// 브라우저 탭 제목과 링크를 공유할 때 보이는 설명
export async function generateMetadata({ params }: InvitationPageProps): Promise<Metadata> {
  const { id } = await params;
  const invitation = await getInvitation(id);
  if (!invitation) return { title: "초대장을 찾을 수 없어요", description: null };

  return {
    title: invitation.title,
    description: `${formatEventDate(invitation.event_at)} · ${invitation.location}`,
  };
}

export default function InvitationPage({ params }: InvitationPageProps) {
  return (
    <main className="mx-auto w-full max-w-375">
      <Suspense fallback={<Loading />}>
        <Invitation params={params} />
      </Suspense>
    </main>
  );
}

function Loading() {
  return (
    <p
      role="status"
      className="px-page-horizontal py-cover-inset text-center typo-body-md text-text-secondary"
    >
      초대장을 불러오는 중이에요
    </p>
  );
}

async function Invitation({ params }: Pick<InvitationPageProps, "params">) {
  const { id } = await params;
  const invitation = await getInvitation(id);
  if (!invitation) notFound();

  return (
    <>
      <InvitationContent
        titleAs="h1"
        title={invitation.title}
        date={formatEventDate(invitation.event_at)}
        location={invitation.location}
        body={invitation.body}
      />
      <RSVPSection />
    </>
  );
}
