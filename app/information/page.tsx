"use client";

import Image from "next/image";
import Hyperlink from "@/components/hyperlink";
import Nav from "@/components/nav";
import Enter from "@/components/enter";

export default function Information() {
    return (
        <div className="w-full p-10">
            {/* The nav stays still; the content below slides up out of a blur */}
            <Nav variant="others" mrFork themeToggle />
            <div className="mb-20"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
                <div className="flex lg:hidden items-center justify-center mb-15">
                    <Enter order={0} className="block overflow-hidden aspect-square w-[100%]">
                        <Image sizes="(min-width: 1024px) 50vw, 100vw" src="/about/4-1.jpg" width={1896} height={1896} className="w-full scale-103 origin-bottom aspect-square contrast-95" alt="Hung Tran"/>
                    </Enter>
                </div>
                <div>
                    <Enter order={0}>
                    <p className="text-5xl text-[var(--colour-bodytext)] font-normal tracking-tight">Information</p>
                    </Enter>
                    <div className="mb-10 lg:mb-15"></div>
                    <Enter order={0}>
                    <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Hi! My name is Hung (as in hungry). I’m a UX Designer and UI Engineer. Currently, I’m reading tickets at <Hyperlink textSize="text-sm" link="https://research.samsung.com/srca" target="_blank" text="Samsung R&D Institute Canada"/>.</p>
                    <div className="mb-5"></div>
                    <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Reach me via <Hyperlink textSize="text-sm" link="mailto:d.hungtran12@gmail.com" target="_blank" text="email"/>, <Hyperlink textSize="text-sm" link="https://www.linkedin.com/in/hung-tran-profile/" target="_blank" text="LinkedIn"/>, or check out my <Hyperlink textSize="text-sm" link="/resume.pdf" target="_blank" text="resume"/>!</p>
                    </Enter>
                    <div className="mb-10"></div>
                    <Enter order={0}>
                    <p className="text-lg text-[var(--colour-bodytext)] leading-loose">Where I have been</p>
                    <div className="mb-5"></div>
                    <div className="grid grid-cols-2 w-full lg:w-[65%] gap-y-2 gap-x-0">
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">UX Designer <span className="text-[var(--colour-bodytext)]">(now)</span></p>
                        <Hyperlink textSize="text-sm" link="https://research.samsung.com/srca" target="_blank" text="Samsung R&D Institute Canada"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Visual Designer</p>
                        <Hyperlink textSize="text-sm" link="https://www.fraserhealth.ca/" target="_blank" text="Fraser Health"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Visual Designer</p>
                        <Hyperlink textSize="text-sm" link="https://www.douglascollegeroyals.ca/landing/index" target="_blank" text="Douglas College"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Visual Designer</p>
                        <Hyperlink textSize="text-sm" link="https://greenwich.edu.vn/en/about-greenwich-vietnam/" target="_blank" text="Greenwich University"/>
                    </div>
                    </Enter>
                </div>
                <div className="hidden lg:flex items-start justify-end">
                    <Enter order={0} className="block overflow-hidden aspect-square w-[35%] 2xl:w-[28%]">
                        <Image sizes="(min-width: 1024px) 50vw, 100vw" src="/about/4-1.jpg" width={1896} height={1896} className="w-full scale-103 origin-bottom aspect-square brightness-110 contrast-95" alt="Hung Tran"/>
                    </Enter>
                </div>
            </div>

        </div>
    );
}
