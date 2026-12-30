type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center gap-inline-md rounded-card bg-surface-subtle px-page-horizontal py-section-lg text-center">
      <p className="typo-heading-md text-text-strong">{title}</p>
      <p className="typo-body-md text-text-tertiary">{description}</p>
    </div>
  );
}
