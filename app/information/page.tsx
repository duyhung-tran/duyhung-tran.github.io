"use client";

import Image from "next/image";
import Hyperlink from "@/components/hyperlink";
import Nav from "@/components/nav";
import Enter from "@/components/enter";
import CompanyLink from "@/components/company-link";

// Hugs its name (so its grey background does too), its first line level with the title and years
// On phones it takes the line below them, with extra room before the next entry
const companyCell = "justify-self-start self-start mt-0.5 max-sm:col-span-2 max-sm:mb-3";

export default function Information() {
    return (
        <div className="w-full p-10">
            {/* The nav stays still; the content below fades in out of a blur */}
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
                    <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Hi! My name is Hung (as in hungry). I’m a UX Designer and UI Engineer.</p>
                    <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Reach me via <Hyperlink textSize="text-sm" link="mailto:d.hungtran12@gmail.com" target="_blank" text="email"/>, <Hyperlink textSize="text-sm" link="https://www.linkedin.com/in/hung-tran-profile/" target="_blank" text="LinkedIn"/>, or check out my <Hyperlink textSize="text-sm" link="/resume.pdf" target="_blank" text="resume"/>!</p>
                    </Enter>
                    <div className="mb-10"></div>
                    <Enter order={0}>
                    <p className="text-lg text-[var(--colour-bodytext)] leading-loose">Where I have been</p>
                    <div className="mb-5"></div>
                    {/* Years, title, company: the first two columns are as wide as their text, the company gets the rest.
                        On desktop the rows keep their full width, running into the empty space on the right if they need to.
                        On phones the company goes on its own line, under the years and title */}
                    <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_auto_1fr] w-full lg:w-max gap-y-1 sm:gap-y-2 gap-x-6 sm:gap-x-12">
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">2025-now</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">UX Designer</p>
                        <CompanyLink className={companyCell} icon="/about/samsung-icon.svg" link="https://research.samsung.com/srca" text="Samsung R&D Institute Canada"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">2023-2024</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">Visual Designer</p>
                        <CompanyLink className={companyCell} icon="/about/fraser-health-icon.svg" link="https://www.fraserhealth.ca/" text="Fraser Health"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">2022-2023</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">Visual Designer</p>
                        <CompanyLink className={companyCell} icon="/about/douglas-icon.svg" iconDark="/about/douglas-icon-dark.svg" link="https://www.douglascollegeroyals.ca/landing/index" text="Douglas College"/>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">2020-2021</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose whitespace-nowrap">Visual Designer</p>
                        <CompanyLink className={companyCell} icon="/about/greenwich-icon.svg" link="https://greenwich.edu.vn/en/about-greenwich-vietnam/" text="Greenwich University" mono/>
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
