import { Image } from "@/components/Image";
import { SectionHeader } from "@/components/SectionHeader";

type InvitationCoverProps = {
  title: string;
  date: string;
  location: string;
  subtitle?: string;
  titleAs?: "h1" | "h2";
};

export function InvitationCover({
  title,
  date,
  location,
  subtitle,
  titleAs,
}: InvitationCoverProps) {
  const details = [
    { label: "일시", value: date },
    { label: "장소", value: location },
  ];

  return (
    <section className="flex w-full flex-col items-center justify-center gap-page-horizontal bg-linear-to-b/srgb from-cover-gradient-preserved-3 to-cover-gradient-preserved-4 px-page-horizontal py-cover-inset">
      <SectionHeader tone="inverse" subtitle={subtitle} title={title} titleAs={titleAs} />
      <Image type="character" alt="" loading="eager" />
      {details.map(({ label, value }) => (
        <div key={label} className="flex w-full flex-col items-center gap-inline-md">
          <span className="rounded-control bg-info-subtle px-inline-compact py-inline-xs typo-preserved-semibold-12-4 text-info-strong">
            {label}
          </span>
          <p className="w-full text-center wrap-anywhere typo-preserved-medium-14-5 text-text-inverse">
            {value}
          </p>
        </div>
      ))}
    </section>
  );
}
