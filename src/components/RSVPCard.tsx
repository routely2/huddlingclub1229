"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { InfoRow } from "@/components/InfoRow";
import { Input } from "@/components/Input";
import { Label } from "@/components/Label";
import { RadioOption } from "@/components/RadioOption";
import { Stepper } from "@/components/Stepper";
import { SuccessIcon } from "@/components/SuccessIcon";

type RSVPResponse = {
  name: string;
  status: "yes" | "no";
  companions: number;
};

type RSVPCardProps = {
  state?: "form" | "done";
  onSubmit: (response: RSVPResponse) => void;
};

const cardClass =
  "flex w-full flex-col gap-stack-lg rounded-card bg-surface-default px-page-horizontal py-stack-lg";

const options = [
  { value: "yes", label: "참석" },
  { value: "no", label: "불참" },
] as const;

// 입력값만 기억한다. 저장하고 state를 done으로 바꾸는 일은 부모가 한다
export function RSVPCard({ state = "form", onSubmit }: RSVPCardProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [status, setStatus] = useState<RSVPResponse["status"] | null>(null);
  const [companions, setCompanions] = useState(0);

  const submitted = useRef(false);
  const doneTitle = useRef<HTMLHeadingElement>(null);

  const trimmedName = name.trim();

  // 응답을 보낸 뒤 완료 제목으로 초점을 옮겨 화면 낭독기가 읽게 한다
  useEffect(() => {
    if (state === "done" && submitted.current) doneTitle.current?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedName || !status) return;
    submitted.current = true;
    // 불참이면 동반 인원은 항상 0으로 보낸다
    onSubmit({ name: trimmedName, status, companions: status === "yes" ? companions : 0 });
  }

  if (state === "done") {
    return (
      <div className={cardClass}>
        <div className="flex flex-col items-center gap-stack-sm py-section-lg text-center">
          <SuccessIcon />
          <h2 ref={doneTitle} tabIndex={-1} className="typo-title-lg text-text-strong outline-none">
            참석 여부를 보냈어요
          </h2>
          <p className="typo-body-md text-text-secondary">호스트에게 응답이 전달됐어요.</p>
        </div>
        <div className="flex flex-col gap-inline-md rounded-card bg-surface-subtle p-stack-md">
          <InfoRow type="spread" label="이름" value={trimmedName} />
          <InfoRow type="spread" label="참석 여부" value={status === "yes" ? "참석" : "불참"} />
          {status === "yes" && (
            <InfoRow type="spread" label="동반 인원" value={`${companions}명`} />
          )}
        </div>
      </div>
    );
  }

  return (
    <form className={cardClass} onSubmit={handleSubmit}>
      <div className="flex flex-col items-center gap-inline-compact text-center">
        <h2 className="typo-heading-lg text-text-strong">참석 여부 알려주기</h2>
        <p className="typo-body-md text-text-secondary">이름과 참석 여부를 남겨주세요.</p>
      </div>

      <div className="flex flex-col gap-stack-lg">
        <Input
          label="이름"
          required
          maxLength={50}
          placeholder="이름을 입력해주세요"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <div className="flex flex-col items-start gap-inline-md">
          <Label id={`${id}-status`} required>
            참석 여부
          </Label>
          <div role="radiogroup" aria-labelledby={`${id}-status`} className="flex w-full">
            {options.map((option) => (
              <div key={option.value} className="min-w-0 flex-1">
                <RadioOption
                  label={option.label}
                  name={`${id}-status`}
                  value={option.value}
                  checked={status === option.value}
                  onChange={() => setStatus(option.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {status !== "no" && (
          <div className="flex flex-col items-start gap-inline-md">
            <Label id={`${id}-companions`} required>
              동반 인원
            </Label>
            <Stepper
              aria-labelledby={`${id}-companions`}
              value={companions}
              max={20}
              onChange={setCompanions}
            />
            <p className="typo-caption-md text-text-tertiary">
              본인을 제외하고 함께 오는 인원이에요.
            </p>
          </div>
        )}
      </div>

      <Button type="submit" size="lg" disabled={!trimmedName || !status}>
        참석 여부 보내기
      </Button>
    </form>
  );
}
