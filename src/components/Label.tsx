import type { ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  required?: boolean;
  htmlFor?: string;
  id?: string;
};

const labelClass = "inline-flex items-center gap-inline-sm";

export function Label({ children, required = false, htmlFor, id }: LabelProps) {
  const content = (
    <>
      <span className="typo-preserved-semibold-16-7 text-text-strong">{children}</span>
      {required && (
        <span className="typo-preserved-regular-12-8 text-feedback-error">필수</span>
      )}
    </>
  );

  // 연결할 입력칸이 없으면(여러 항목을 묶는 제목이면) label 대신 span을 쓴다
  if (!htmlFor) {
    return (
      <span id={id} className={labelClass}>
        {content}
      </span>
    );
  }

  return (
    <label id={id} htmlFor={htmlFor} className={labelClass}>
      {content}
    </label>
  );
}
