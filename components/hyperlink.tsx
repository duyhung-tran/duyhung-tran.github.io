import type { LucideIcon } from "lucide-react";

// Tailwind text sizes (written out in full so Tailwind sees the class names)
export type TextSize = "text-xs" | "text-sm" | "text-base" | "text-lg" | "text-xl" | "text-2xl" | "text-3xl";

type Props = {
  link: string;
  text: string;
  target?: string;
  // Required, so each link's size is chosen where it's used
  textSize: TextSize;
  // Light text colour at rest; on hover it looks like a hovered default link
  muted?: boolean;
} & (
  | { variant?: "default"; icon?: never }
  | { variant: "icon"; icon: LucideIcon }
);

// Inline text link: body-text colour with a light dotted underline that darkens to the text colour on hover.
export default function Hyperlink({ link, text, target, textSize, muted, ...rest }: Props) {
  const Icon = rest.variant === "icon" ? rest.icon : null;

  return (
    <a
      href={link}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-1 justify-self-start self-center group leading-normal ${textSize} ${
        muted
          ? "text-[var(--colour-bodytext-light)] hover:text-[var(--colour-bodytext)] transition-colors"
          : "text-[var(--colour-bodytext)]"
      }`}
    >
      <span className="underline decoration-dotted decoration-[var(--colour-bodytext-light)] group-hover:decoration-[var(--colour-bodytext)] underline-offset-[3px]">{text}</span>
      {Icon && <Icon className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />}
    </a>
  );
}
