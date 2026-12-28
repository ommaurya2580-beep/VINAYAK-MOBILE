import { ReactNode } from "react";

interface HeroSlideProps {
  id: string;
  ariaLabel: string;
  children: ReactNode;
}

export function HeroSlide({ id, ariaLabel, children }: HeroSlideProps) {
  return (
    <div
      id={id}
      role="group"
      aria-roledescription="slide"
      aria-label={ariaLabel}
      className="relative h-full w-full shrink-0 overflow-hidden"
    >
      {children}
    </div>
  );
}
