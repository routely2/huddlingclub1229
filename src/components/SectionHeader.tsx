type SectionHeaderProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  tone?: "default" | "inverse";
  titleAs?: "h1" | "h2"; // 화면에서 가장 큰 제목이면 h1
};

// inverse: 어두운 배경 위에서 쓰는 흰 글자
const toneClass = {
  default: { subtitle: "text-action-secondary", text: "text-text-primary" },
  inverse: { subtitle: "text-text-inverse opacity-60", text: "text-text-inverse" },
};

// 넘기지 않은 줄은 보이지 않는다
export function SectionHeader({
  title,
  subtitle,
  description,
  tone = "default",
  titleAs: Title = "h2",
}: SectionHeaderProps) {
  const color = toneClass[tone];

  return (
    <div className="flex w-full flex-col gap-stack-md text-center wrap-anywhere">
      {subtitle && <p className={`typo-preserved-medium-14-2 ${color.subtitle}`}>{subtitle}</p>}
      {title && (
        <Title className={`whitespace-pre-line typo-preserved-semibold-25-3 ${color.text}`}>
          {title}
        </Title>
      )}
      {description && (
        <p className={`typo-preserved-regular-14-9 ${color.text}`}>{description}</p>
      )}
    </div>
  );
}
