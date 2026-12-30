type EmptyStateProps = {
  title: string;
  description: string;
  titleAs?: "h1" | "p"; // 화면에서 가장 큰 제목이면 h1
};

export function EmptyState({ title, description, titleAs: Title = "p" }: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center gap-inline-md rounded-card bg-surface-subtle px-page-horizontal py-section-lg text-center">
      <Title className="typo-heading-md text-text-strong">{title}</Title>
      <p className="typo-body-md text-text-tertiary">{description}</p>
    </div>
  );
}
