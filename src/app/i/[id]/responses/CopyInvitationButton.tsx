"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";

type CopyInvitationButtonProps = {
  path: string; // 예: "/i/demo"
};

const buttonText = {
  idle: "초대장 링크 복사하기",
  copied: "복사됨",
  failed: "복사 실패",
};

export function CopyInvitationButton({ path }: CopyInvitationButtonProps) {
  const [status, setStatus] = useState<keyof typeof buttonText>("idle");
  const [failedUrl, setFailedUrl] = useState("");

  // 복사 결과를 2초 동안 보여준 뒤 원래 글자로 되돌린다
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyUrl() {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      setFailedUrl("");
    } catch {
      setStatus("failed");
      // 직접 선택해서 복사할 수 있게 전체 주소를 보여준다
      setFailedUrl(url);
    }
  }

  return (
    <div className="flex w-full flex-col gap-inline-md">
      <Button size="lg" onClick={copyUrl}>
        {buttonText[status]}
      </Button>
      {/* 화면에는 안 보이고, 화면 낭독기에만 복사 결과를 알려준다 */}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : buttonText[status]}
      </span>
      {failedUrl && <InputField readOnly value={failedUrl} aria-label="초대장 링크" />}
    </div>
  );
}
