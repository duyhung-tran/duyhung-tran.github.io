"use client"

import { useEffect, useState, type RefObject } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Frosted pill look shared by every part of the pager: no border, a light grey tint so it stands out
// from the media's white background, with the media blurred behind it
const PILL =
    "rounded-full bg-[var(--frost-bg)] backdrop-blur-[6px] text-[color-mix(in_srgb,var(--colour-bodytext)_60%,var(--colour-bodytext-light))]";
const BUTTON = `${PILL} pointer-events-auto size-10 flex items-center justify-center cursor-pointer transition-[color,opacity] hover:text-[var(--colour-bodytext)] disabled:opacity-40 disabled:cursor-default disabled:hover:text-[color-mix(in_srgb,var(--colour-bodytext)_60%,var(--colour-bodytext-light))]`;

// The pieces of media in the scroller, in order (marked with data-page)
const pagesOf = (scroller: HTMLElement) => Array.from(scroller.querySelectorAll<HTMLElement>("[data-page]"));

// Where a page sits in the scroller's content (px), whatever is pinned or transformed around it
const topOf = (scroller: HTMLElement, page: HTMLElement) =>
    scroller.scrollTop + page.getBoundingClientRect().top - scroller.getBoundingClientRect().top;

// Vertical pagination at the left of the modal's media column: up, a dot per piece of media
// (the current one darker), down. Scrolling by hand moves the current dot along with it.
// Render it inside the media column's (non-scrolling, relative) outer box.
export function MediaPager({
    scrollerRef,
    count,
    maxTop,
}: {
    scrollerRef: RefObject<HTMLDivElement | null>;
    count: number;
    // Furthest the pager may scroll the column (px), so it never runs into the scroll ring
    maxTop?: () => number;
}) {
    const [index, setIndex] = useState(0);
    const last = count - 1;

    // The current page follows the scroll: the last one whose top is above the column's middle
    useEffect(() => {
        const el = scrollerRef.current;
        if (!el) return;
        const onScroll = () => {
            const middle = el.scrollTop + el.clientHeight / 2;
            let next = 0;
            pagesOf(el).forEach((page, i) => {
                if (topOf(el, page) <= middle) next = i;
            });
            setIndex(next);
        };
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
    }, [scrollerRef]);

    const goTo = (i: number) => {
        const el = scrollerRef.current;
        const page = el && pagesOf(el)[i];
        if (!el || !page) return;
        // Pages shorter than the column sit in its middle; taller ones start at its top
        const top = topOf(el, page);
        const target = page.offsetHeight < el.clientHeight ? top - (el.clientHeight - page.offsetHeight) / 2 : top;
        const limit = Math.min(el.scrollHeight - el.clientHeight, maxTop?.() ?? Infinity);
        el.scrollTo({ top: Math.max(0, Math.min(target, limit)), behavior: "smooth" });
        setIndex(i);
    };

    return (
        <div
            role="group"
            aria-label={`Media ${index + 1} of ${count}`}
            className="pointer-events-none absolute z-10 left-5 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
        >
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous media" className={BUTTON}>
                <ChevronUp className="size-5" strokeWidth={2} />
            </button>

            <div aria-hidden="true" className={`${PILL} w-10 py-5 flex flex-col items-center gap-2`}>
                {Array.from({ length: count }, (_, i) => (
                    <div
                        key={i}
                        className={`size-[5px] rounded-full transition-colors duration-300 ${i === index ? "bg-[var(--dot-active)]" : "bg-[var(--dot)]"}`}
                    />
                ))}
            </div>

            <button type="button" onClick={() => goTo(index + 1)} disabled={index >= last} aria-label="Next media" className={BUTTON}>
                <ChevronDown className="size-5" strokeWidth={2} />
            </button>
        </div>
    );
}
