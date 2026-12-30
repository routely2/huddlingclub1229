"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";

type CopyLinkFieldProps = {
  title: string;
  description: string;
  url: string;
};

const buttonText = {
  idle: "복사",
  copied: "복사됨",
  failed: "복사 실패",
};

export function CopyLinkField({ title, description, url }: CopyLinkFieldProps) {
  const titleId = useId();
  const [status, setStatus] = useState<keyof typeof buttonText>("idle");
  const [showFullUrl, setShowFullUrl] = useState(false);

  // 복사 결과를 2초 동안 보여준 뒤 원래 글자로 되돌린다
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
      // 직접 선택해서 복사할 수 있게 전체 주소를 계속 보여준다
      setShowFullUrl(true);
    }
  }

  // 화면에는 앞의 사이트 주소를 …로 줄여 보여주고, 복사는 전체 주소로 한다
  const shortUrl = url.replace(/^https?:\/\/[^/]+/, "…");

  return (
    <div className="flex w-full flex-col items-start gap-inline-md rounded-card bg-surface-subtle p-stack-md">
      <p id={titleId} className="typo-label-lg text-text-strong">
        {title}
      </p>
      <div className="flex w-full items-center gap-inline-md">
        <InputField readOnly value={showFullUrl ? url : shortUrl} aria-labelledby={titleId} />
        <Button size="sm" onClick={copyUrl}>
          {buttonText[status]}
        </Button>
        {/* 화면에는 안 보이고, 화면 낭독기에만 복사 결과를 알려준다 */}
        <span role="status" className="sr-only">
          {status === "idle" ? "" : buttonText[status]}
        </span>
      </div>
      <p className="typo-caption-md text-text-tertiary">{description}</p>
    </div>
  );
}
