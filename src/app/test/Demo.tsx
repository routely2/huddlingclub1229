"use client";

import { useState } from "react";
import { RSVPCard } from "@/components/RSVPCard";
import { Stepper } from "@/components/Stepper";

// 눌러 봐야 하는 컴포넌트를 시험하는 부분. 입력한 값은 어디에도 저장하지 않는다
export function Demo() {
  const [count, setCount] = useState(1);
  const [cardState, setCardState] = useState<"form" | "done">("form");

  return (
    <>
      <section className="flex flex-col gap-stack-sm">
        <h2 className="typo-heading-md">Stepper</h2>
        <Stepper value={count} onChange={setCount} />
      </section>
      <section className="flex flex-col gap-stack-sm">
        <h2 className="typo-heading-md">RSVPCard</h2>
        <div className="bg-surface-subtle p-page-horizontal">
          <RSVPCard state={cardState} onSubmit={() => setCardState("done")} />
        </div>
      </section>
    </>
  );
}
