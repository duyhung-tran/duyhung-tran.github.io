"use client"

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
// import { useMrFork } from "./mr-fork/provider";
import { Menu as MenuIcon, /* Utensils, */ X, SquareArrowOutUpRight } from "lucide-react";
// import { setNoModal, useNoModal } from "@/lib/modal-setting"; // for the hidden No modal mode switch
// import { setDarkMode, useDarkMode } from "@/lib/theme-setting"; // for the hidden Dark mode switch

export default function Menu() {
    const [openMenu, setOpenMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    // const noModal = useNoModal();
    // const darkMode = useDarkMode();
    // const mrFork = useMrFork();

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(false);
            }
        }

        if (openMenu) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openMenu]);

    return (
        <div className="relative z-3" ref={menuRef}>
            {/* Same icon button style as the Mr. Fork panel's collapse button */}
            <button
                onClick={() => setOpenMenu(!openMenu)}
                className="size-8 flex items-center justify-center text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)] cursor-pointer transition"
                aria-label={openMenu ? "Close menu" : "Open menu"}
                aria-expanded={openMenu}
            >
                {openMenu ? <X className="size-5" strokeWidth={1.5} /> : <MenuIcon className="size-5" strokeWidth={1.5} />}
            </button>

            {/* Next.js links: pages switch in place (prefetched) instead of reloading the whole site */}
            {openMenu && (
                <div className="absolute right-0 mt-0 bg-[var(--container-bg)] border border-[var(--nav-border)] p-1 overflow-hidden">
                    <Link href="/" onClick={() => setOpenMenu(false)} className="mb-1 block w-70 px-4 py-4 text-xs text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)]">
                        Home
                    </Link>
                    <Link href="/information" onClick={() => setOpenMenu(false)} className="mb-1 block w-70 px-4 py-4 text-xs text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)]">
                        About
                    </Link>
                    <Link href="/archive" onClick={() => setOpenMenu(false)} className="mb-1 block w-70 px-4 py-4 text-xs text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)]">
                        Archive
                    </Link>
                    <div className="mb-1"></div>
                    {/* <a href="/testimonials" className="mb-1 block w-70 px-4 py-5 text-xs text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)]">
                        Testimonials
                    </a>
                    <div className="mb-1"></div>
                    {/* <button
                        type="button"
                        onClick={() => {
                            mrFork.setOpen(!mrFork.open);
                            setOpenMenu(false);
                        }}
                        className="hidden lg:flex w-full items-center justify-between p-4 text-xs text-left text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)] hover:cursor-pointer"
                    >
                        {mrFork.open ? "Dismiss Mr. Fork" : "Summon Mr. Fork"}
                        <Utensils
                            aria-hidden
                            className="size-3.5"
                            strokeWidth={1.5}
                        />
                    </button>
                    <div className="mb-1"></div> */}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex justify-between items-center gap-3 p-4 border-1 text-xs text-[var(--colour-bodytext)] hover:bg-[var(--container-bg-reversed)] hover:text-[var(--colour-bodytext-reversed)]"
                    >
                        <span>Résumé</span>
                        <SquareArrowOutUpRight className="size-3.5" aria-hidden="true"/>
                    </a>
                    {/* <div className="mb-1"></div> */}
                   
                    {/* No modal mode switch: hidden, the mode is always on (lib/modal-setting.ts)
                    <hr className="my-1 border-[var(--nav-border)]" />
                    <button
                        type="button"
                        role="switch"
                        aria-checked={noModal}
                        aria-describedby="no-modal-hint"
                        onClick={() => setNoModal(!noModal)}
                        className="flex w-70 items-center justify-between gap-3 px-4 py-2.5 text-xs text-left text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)] cursor-pointer"
                    >
                        <span className="flex flex-col gap-1">
                            No modal mode
                            <span id="no-modal-hint" className="text-[color-mix(in_srgb,var(--colour-bodytext)_35%,var(--colour-bodytext-light))]">
                                Open case studies straight to their page
                            </span>
                        </span>
                        <span
                            aria-hidden="true"
                            className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                                noModal ? "bg-[var(--container-bg-reversed)]" : "bg-[var(--colour-bodytext-light)]"
                            }`}
                        >
                            <span
                                className={`absolute size-3 rounded-full bg-[var(--container-bg)] shadow-sm transition-transform ${
                                    noModal ? "translate-x-3.5" : "translate-x-0.5"
                                }`}
                            />
                        </span>
                    </button> */}
                    {/* Dark mode switch: hidden, the site is always light (lib/theme-init.ts)
                    <hr className="my-1 border-[var(--nav-border)]" />
                    <button
                        type="button"
                        role="switch"
                        aria-checked={darkMode}
                        onClick={() => setDarkMode(!darkMode)}
                        // Styled like the page links above (same padding and hover), so it's the same height
                        className="flex w-70 justify-between items-center gap-3 px-4 py-4 text-xs text-left text-[var(--colour-bodytext)] hover:bg-[var(--nav-border)] cursor-pointer"
                    >
                        <span>Dark mode</span>
                        <span
                            aria-hidden="true"
                            className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                                darkMode ? "bg-[var(--container-bg-reversed)]" : "bg-[var(--colour-bodytext-light)]"
                            }`}
                        >
                            <span
                                className={`absolute size-3 rounded-full bg-[var(--container-bg)] shadow-sm transition-transform ${
                                    darkMode ? "translate-x-3.5" : "translate-x-0.5"
                                }`}
                            />
                        </span>
                    </button> */}
                </div>
            )}
        </div>
    )
}