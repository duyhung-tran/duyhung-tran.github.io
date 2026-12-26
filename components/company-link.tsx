import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
    // The logo, a file in public/
    icon: string;
    link: string;
    text: string;
    // For a black or navy logo, which would vanish in dark mode: there it takes the light body-text colour
    mono?: boolean;
    className?: string;
};

// A company's logo and name as one link (home and information pages), on a light grey background.
// On hover only the dotted underline changes, darkening the same as Hyperlink's. The negative
// margins cancel out the padding above and below, so the box doesn't make its line taller.
// In a narrow column the name wraps beside the logo, which stays level with its first line.
export default function CompanyLink({ icon, link, text, mono = false, className }: Props) {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group inline-flex items-start gap-[5px] px-1 py-0.5 -my-0.5 leading-normal text-sm text-[var(--colour-bodytext)] rounded bg-[var(--link-hover-bg)]", className)}
        >
            {/* mt-0.5: centred on the name's capital letters */}
            <Image src={icon} alt="" width={16} height={16} className={cn("size-4 shrink-0 mt-0.5 object-contain", mono && "[html.dark_&]:brightness-0 [html.dark_&]:invert-[.83]")} />
            {/* self-baseline: in a sentence, the link sits on the text's baseline rather than the logo's */}
            <span className="self-baseline underline decoration-dotted decoration-[var(--colour-bodytext-light)] group-hover:decoration-[var(--colour-bodytext)] underline-offset-[3px]">{text}</span>
        </a>
    );
}
