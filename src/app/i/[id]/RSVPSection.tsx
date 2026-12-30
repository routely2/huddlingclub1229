"use client";

import { useState } from "react";
import { RSVPCard } from "@/components/RSVPCard";

// 참석 신청 카드. 보내면 같은 자리에서 완료 상태로 바뀐다
export function RSVPSection() {
  const [state, setState] = useState<"form" | "done">("form");

  // 아직 응답을 저장하지 않는다. Supabase를 연결하면 여기서 저장한 뒤 done으로 바꾼다
  function handleSubmit() {
    setState("done");
  }

  return (
    <section className="bg-background-subtle px-page-horizontal pt-section-lg pb-section-xl">
      <RSVPCard state={state} onSubmit={handleSubmit} />
    </section>
  );
}
