import type { ReactNode } from "react";
import { AttendanceBadge } from "@/components/AttendanceBadge";
import { Button } from "@/components/Button";
import { CopyLinkField } from "@/components/CopyLinkField";
import { EmptyState } from "@/components/EmptyState";
import { IconCheck } from "@/components/IconCheck";
import { IconMinus } from "@/components/IconMinus";
import { IconNone } from "@/components/IconNone";
import { IconPlus } from "@/components/IconPlus";
import { Image } from "@/components/Image";
import { InfoRow } from "@/components/InfoRow";
import { Input } from "@/components/Input";
import { InputField } from "@/components/InputField";
import { InvitationCover } from "@/components/InvitationCover";
import { Label } from "@/components/Label";
import { NavBar } from "@/components/NavBar";
import { Radio } from "@/components/Radio";
import { RadioOption } from "@/components/RadioOption";
import { ResponseRow } from "@/components/ResponseRow";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { StepButton } from "@/components/StepButton";
import { SuccessIcon } from "@/components/SuccessIcon";
import { Textarea } from "@/components/Textarea";
import { TextareaField } from "@/components/TextareaField";
import { Demo } from "./Demo";

const sizes = ["sm", "md", "lg"] as const;

// 컴포넌트 이름과 예시를 한 묶음으로 보여준다
function Example({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-stack-sm">
      <h2 className="typo-heading-md">{name}</h2>
      {children}
    </section>
  );
}

// 컴포넌트 모습을 눈으로 확인하는 실습용 페이지
export default function TestPage() {
  return (
    <main className="flex flex-col gap-section p-page-horizontal">
      <h1 className="typo-title-lg">Button</h1>
      {sizes.map((size) => (
        <section key={size} className="flex flex-col gap-stack-sm">
          <h2 className="typo-heading-md">{size}</h2>
          <div className="flex flex-wrap items-center gap-stack-md">
            <Button size={size}>기본</Button>
            <Button size={size} disabled>
              비활성
            </Button>
          </div>
        </section>
      ))}

      <h1 className="typo-title-lg">기본 부품</h1>
      <Example name="IconNone(빈 자리) · IconCheck · IconPlus · IconMinus">
        <div className="flex items-center gap-stack-md text-text-primary">
          <IconNone />
          <span className="text-text-tertiary">
            <IconCheck />
          </span>
          <IconPlus />
          <IconMinus />
        </div>
      </Example>
      <Example name="SuccessIcon">
        <SuccessIcon />
      </Example>
      <Example name="Image">
        <div className="flex flex-wrap items-center gap-stack-md">
          <Image type="character" alt="" />
          <Image type="flag" alt="" />
        </div>
      </Example>
      <Example name="AttendanceBadge">
        <div className="flex items-center gap-stack-md">
          <AttendanceBadge status="yes" />
          <AttendanceBadge status="no" />
        </div>
      </Example>
      <Example name="StepButton">
        <div className="flex items-center gap-stack-md">
          <StepButton icon={<IconMinus size={20} />} aria-label="빼기 예시" />
          <StepButton icon={<IconMinus size={20} />} aria-label="비활성 빼기 예시" disabled />
          <StepButton icon={<IconPlus size={20} />} aria-label="더하기 예시" />
        </div>
      </Example>

      <h1 className="typo-title-lg">입력</h1>
      <Example name="Label">
        <Label>선택 항목</Label>
        <Label required>필수 항목</Label>
      </Example>
      <Example name="Radio">
        <div className="flex">
          <Radio name="radio-example" aria-label="기본" />
          <Radio name="radio-example" aria-label="선택됨" defaultChecked />
          <Radio name="radio-example" aria-label="비활성" disabled />
        </div>
      </Example>
      <Example name="RadioOption">
        <div className="flex gap-stack-md">
          <RadioOption name="option-example" label="참석" defaultChecked />
          <RadioOption name="option-example" label="불참" />
        </div>
      </Example>
      <Example name="InputField">
        <InputField aria-label="빈 입력칸" placeholder="placeholder" />
        <InputField aria-label="채워진 입력칸" defaultValue="입력한 값" />
      </Example>
      <Example name="Input">
        <Input label="이름" required placeholder="이름을 입력해주세요" helper="안내 문구" />
      </Example>
      <Example name="TextareaField">
        <TextareaField
          aria-label="여러 줄 입력칸"
          placeholder="게스트에게 전할 초대 글을 적어주세요"
        />
      </Example>
      <Example name="Textarea">
        <Textarea
          label="본문"
          required
          placeholder="게스트에게 전할 초대 글을 적어주세요"
          helper="엔터로 줄을 나눌 수 있어요"
        />
        <Textarea label="제목" required rows={2} placeholder="초대장 제목을 적어주세요" />
      </Example>

      <h1 className="typo-title-lg">정보 표시</h1>
      <Example name="NavBar">
        <NavBar title="초대장 만들기" />
      </Example>
      <Example name="SectionHeader">
        <SectionHeader subtitle="Subtitle" title="title" description="Description" />
      </Example>
      <Example name="InfoRow">
        <InfoRow label="일시" value="2026년 11월 14일 (토) 09:00" />
        <InfoRow type="spread" label="일시" value="2026년 11월 14일 (토) 09:00" />
      </Example>
      <Example name="StatCard">
        <div className="flex gap-inline-md">
          <StatCard label="참석" value="2명" />
          <StatCard label="불참" value="1명" />
          <StatCard label="참석 인원 합계" value="3명" highlight />
        </div>
      </Example>
      <Example name="ResponseRow">
        <ResponseRow name="김허들" meta="동반 1명" status="yes" />
        <ResponseRow name="이허들" status="no" />
      </Example>
      <Example name="EmptyState">
        <EmptyState
          title="아직 응답이 없어요"
          description="초대장 링크를 공유하면 응답이 여기에 쌓여요."
        />
      </Example>
      <Example name="CopyLinkField">
        <CopyLinkField
          title="초대장 링크"
          description="게스트에게 공유하는 링크예요."
          url="https://example.com/i/k3f9x2a7"
        />
      </Example>
      <Example name="InvitationCover">
        <InvitationCover
          subtitle="Huddling Club 2nd Meetup"
          title={"허들링 클럽 2번째\n오프라인 밋업"}
          date="2026년 11월 14일 (토) 09:00"
          location="세종 남극 기지"
        />
      </Example>

      <h1 className="typo-title-lg">눌러 보는 부품</h1>
      <Demo />
    </main>
  );
}
