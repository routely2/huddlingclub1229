import type { ReactNode } from "react";
import { IconNone } from "@/components/IconNone";

type NavBarProps = {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
};

export function NavBar({ title, left = <IconNone />, right = <IconNone /> }: NavBarProps) {
  return (
    <header className="flex min-h-65 w-full items-center gap-section p-page-horizontal">
      {left}
      <h1 className="min-w-0 flex-1 text-center typo-preserved-semibold-18-1 text-text-primary">
        {title}
      </h1>
      {right}
    </header>
  );
}
