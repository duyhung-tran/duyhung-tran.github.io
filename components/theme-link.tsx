"use client"

import { Moon, Sun } from "lucide-react";
import Hyperlink from "./hyperlink";
import { setDarkMode } from "@/lib/theme-setting";

// "Switch to Dark" / "Switch to Light": in the nav (home and information pages) and under
// the table of contents (project pages). Both are rendered and CSS shows one from the .dark
// class on <html> (app/globals.css), which is set before the first paint: picking one in
// React would render "Dark" on the server and swap it after load.
export default function ThemeLink() {
    return (
        <>
            <span className="theme-when-light inline-flex">
                <Hyperlink textSize="text-sm" text="Switch to Dark" variant="icon" icon={Moon} onClick={() => setDarkMode(true)} />
            </span>
            <span className="theme-when-dark inline-flex">
                <Hyperlink textSize="text-sm" text="Switch to Light" variant="icon" icon={Sun} onClick={() => setDarkMode(false)} />
            </span>
        </>
    );
}
