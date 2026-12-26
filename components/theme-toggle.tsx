"use client"

import { Moon, Sun } from "lucide-react";
import { toggleDarkMode } from "@/lib/theme-setting";

// Moon / sun icon button: in the nav (home and information pages) and at the bottom of the
// left column (project pages). An icon rather than a Hyperlink, since it changes the page in
// place instead of going somewhere. Both icons and labels are rendered and CSS shows one from
// the .dark class on <html> (app/globals.css), which is set before the first paint: picking
// one in React would render the moon on the server and swap it after load.

export default function ThemeToggle() {
    return (
        <button
            type="button"
            onClick={toggleDarkMode}
            // -mx-2: the icon, not the hover square around it, lines up with what's beside it
            className="relative -mx-2 size-8 shrink-0 flex items-center justify-center text-[var(--colour-bodytext)] rounded hover:bg-[var(--link-hover-bg)] cursor-pointer transition-colors"
        >
            <Moon className="theme-when-light size-4" strokeWidth={1.5} aria-hidden="true" />
            <Sun className="theme-when-dark size-4" strokeWidth={1.5} aria-hidden="true" />
            {/* The button's name for screen readers */}
            <span className="sr-only">
                <span className="theme-when-light">Switch to dark</span>
                <span className="theme-when-dark">Switch to light</span>
            </span>
        </button>
    );
}
