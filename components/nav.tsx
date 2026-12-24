"use client"

import { useState, useEffect } from "react";
// import Menu from "./menu"; // menu swapped for the Info button below
// import MrForkToggle from "./mr-fork/toggle-button"; // for the hidden Mr. Fork button
import Image from "next/image";
import Link from "next/link";
import { Undo2, User } from "lucide-react";
import Hyperlink from "./hyperlink";
import ThemeToggle from "./theme-toggle";

interface Props {
  variant: string;
  // Show the Mr. Fork button to the left of the menu
  mrFork?: boolean;
  // Leave out the name and title next to the photo (redesigned project pages)
  hideName?: boolean;
  // Show a "Back" link to the homepage in place of the photo (project pages)
  backLink?: boolean;
  // Show the Dark / Light switch next to Information (home and information pages)
  themeToggle?: boolean;
}

export default function Nav(props: Props) {
  const isHome = props.variant === "home";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (isHome) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 1);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const isScrolled = !isHome && scrolled;

  return (
    <div
      className={`w-full flex items-center justify-between gap-x-4 z-50 bg-[var(--colour-background)] ${
        isHome ? "" : "lg:sticky lg:top-10 transition-all duration-300"
      }`}
    >
        <div className={`flex gap-x-4 items-center ${isHome ? "" : "transition-all duration-300"}`}>
            {props.backLink ? (
            <div className="h-[54px] flex items-center">
                <Hyperlink textSize="text-sm" link="/" text="Back" variant="icon" icon={Undo2} />
            </div>
            ) : (
            <Link href="/" className="w-[54px]">
                <Image
                    src="/about/3 copy.jpg"
                    // Shown at 54px: sized for that (and sharp screens), not the 3363px original
                    width={108}
                    height={108}
                    className="w-[54px] aspect-square"
                    alt="Hung Tran"
                />
            </Link>
            )}
            {!props.hideName && (
            <div
            className={`overflow-hidden hidden lg:block ${isHome ? "" : "transition-all duration-300"} ${
                isScrolled ? "opacity-0 translate-y-0" : "opacity-100 translate-y-0"
            }`}
            >
              <p className="text-sm text-[var(--colour-bodytext)] leading-loose -mb-1 whitespace-nowrap">
                  Hung Tran
              </p>
              <p className="text-xs text-[var(--colour-bodytext-light)] leading-loose whitespace-nowrap">
                  UX Designer, UI Engineer
              </p>
            </div>
            )}
        </div>
        <div className="flex gap-x-3 items-center">
            {/* {props.mrFork && <MrForkToggle />} */}
            {/* <Menu /> */}
            <div className="h-[54px] flex items-center gap-x-5 sm:gap-x-8">
                {props.themeToggle && <ThemeToggle />}
                <Hyperlink textSize="text-sm" link="/information" text="Information" variant="icon" icon={User} />
            </div>
        </div>
    </div>
  );
}