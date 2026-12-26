import type { LucideIcon } from "lucide-react";

// Tailwind text sizes (written out in full so Tailwind sees the class names)
export type TextSize = "text-xs" | "text-sm" | "text-base" | "text-lg" | "text-xl" | "text-2xl" | "text-3xl";

type Props = {
  // A link, or onClick for an action (rendered as a <button> that looks the same)
  link?: string;
  onClick?: () => void;
  text: string;
  target?: string;
  // Required, so each link's size is chosen where it's used
  textSize: TextSize;
} & (
  | { variant?: "default"; icon?: never }
  | { variant: "icon"; icon: LucideIcon }
);

// Inline text link: body-text colour with a light dotted underline that darkens to the text colour on hover.
export default function Hyperlink({ link, onClick, text, target, textSize, ...rest }: Props) {
  const Icon = rest.variant === "icon" ? rest.icon : null;
  const className = `inline-flex items-center gap-[5px] justify-self-start self-center group leading-normal ${textSize} text-[var(--colour-bodytext)]`;
  const content = (
    <>
      {/* Before the text, with the same gap as the company logos (components/company-link.tsx) */}
      {Icon && <Icon className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />}
      <span className="underline decoration-dotted decoration-[var(--colour-bodytext-light)] group-hover:decoration-[var(--colour-bodytext)] underline-offset-[3px]">{text}</span>
    </>
  );

  if (link === undefined) {
    return (
      <button type="button" onClick={onClick} className={`${className} cursor-pointer`}>
        {content}
      </button>
    );
  }

  return (
    <a
      href={link}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={className}
    >
      {content}
    </a>
  );
}
