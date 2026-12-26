"use client"

import { Info, Mail } from "lucide-react";
import MyButton from "@/components/my-button";
import Nav from "@/components/nav";
import ProjectIntro from "@/components/project-intro";
import PageEnter from "@/components/page-enter";
import { PageEndRing } from "@/components/scroll-ring";
import { homeOverviews } from "@/lib/project-overviews";

// Where the banner's "Contact for details" button goes (same address as the About page)
const CONTACT_EMAIL = "mailto:d.hungtran12@gmail.com";

// Page for a project whose details can't be shown (AI Assist, Samsung Health): the same
// text as its overview modal, laid out like the other project pages (title, overview,
// description, then a banner saying why there's no more) and blurring in the same way, but
// with no table of contents or images.
export default function ShortProjectPage({ slug, notice }: { slug: string; notice: string }) {
    const project = homeOverviews.find((p) => p.slug === slug)!;

    return (
        <div className="w-full p-10">
            <Nav variant="others" hideName backLink />

            {/* Same columns as the other project pages, the left one left empty, so the title lines up with theirs */}
            <div className="grid *:grid-cols-1 lg:gap-x-10 lg:grid-cols-[1fr_5fr] 2xl:grid-cols-[0.75fr_5fr]">
                <div className="hidden lg:block" />

                <div className="mt-15 lg:mt-10 pr-0 lg:pr-48">
                    <PageEnter>
                        <ProjectIntro p={project} />
                        <div className="mb-15"></div>

                        {/* Why there's no more to see, with a button on the far right to ask about it
                            (on narrow screens the button drops below the text) */}
                        <div className="px-8 py-6 bg-[var(--banner-bg)] rounded-xl flex flex-wrap gap-x-6 gap-y-4 items-center justify-between">
                            <div className="flex gap-x-6 items-center">
                                <Info className="w-5 h-5 text-[var(--colour-bodytext)] flex-shrink-0" />
                                <p className="text-base text-[var(--colour-bodytext)] leading-loose">{notice}</p>
                            </div>
                            <MyButton variant="secondary" icon={Mail} text="Contact for details" link={CONTACT_EMAIL} textSize="text-sm" />
                        </div>
                    </PageEnter>

                    {/* The same scroll ring as the other project pages: scrolling on at the bottom returns home */}
                    <PageEndRing href="/" label="Keep scrolling to return home" fullLabel="Returning home" />
                </div>
            </div>
        </div>
    );
}
