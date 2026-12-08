"use client"

import { useSyncExternalStore } from "react";

// The "Dark mode" switch in the menu (components/menu.tsx). On, the `dark` class on <html>
// swaps the site's colour variables for their dark values (app/globals.css). Until the visitor
// flips the switch it follows their system setting; once flipped, the choice is remembered in
// this browser.

const KEY = "theme";
const CLASS = "dark";
const EVENT = "theme-change";

let dark = false;

function apply() {
    document.documentElement.classList.toggle(CLASS, dark);
    // Native controls and scrollbars match
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

// Read the saved choice (or the system setting) as soon as this module loads in the browser
if (typeof window !== "undefined") {
    let saved: string | null = null;
    try {
        saved = localStorage.getItem(KEY);
    } catch {
        // Storage blocked: follow the system
    }
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    dark = saved ? saved === "dark" : system.matches;
    apply();
    // No choice saved yet: keep following the system if it changes
    system.addEventListener("change", (e) => {
        try {
            if (localStorage.getItem(KEY)) return;
        } catch {
            // Storage blocked: keep following
        }
        dark = e.matches;
        apply();
        window.dispatchEvent(new Event(EVENT));
    });
}

export function setDarkMode(next: boolean) {
    dark = next;
    try {
        localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
        // Storage blocked: the choice lasts until the page reloads
    }
    apply();
    window.dispatchEvent(new Event(EVENT));
}

// The switch's state, kept in sync wherever it's shown
export function useDarkMode() {
    return useSyncExternalStore(
        (notify) => {
            window.addEventListener(EVENT, notify);
            return () => window.removeEventListener(EVENT, notify);
        },
        () => dark,
        () => false,
    );
}

// Runs in <head> before the first paint, so a dark-mode visitor never sees a white flash
export const themeSettingScript = `try{var t=localStorage.getItem("${KEY}");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.classList.add("${CLASS}");document.documentElement.style.colorScheme="dark"}}catch(e){}`;
