"use client"

import { useSyncExternalStore } from "react";
import { THEME_CLASS as CLASS, THEME_KEY as KEY } from "./theme-init";

// The "Dark mode" switch in the menu (components/menu.tsx). On, the `dark` class on <html>
// swaps the site's colour variables for their dark values (app/globals.css). The choice is
// saved in localStorage, so it stays the same across pages, reloads and later visits until
// the visitor flips the switch again. A first visit opens light, whatever the device is set to. THEME_INIT_SCRIPT
// (lib/theme-init.ts, run in <head> by app/layout.tsx) applies a saved choice before the
// page paints, so there's no flash of the wrong mode.

const EVENT = "theme-change";

function isDark() {
    return document.documentElement.classList.contains(CLASS);
}

export function setDarkMode(next: boolean) {
    document.documentElement.classList.toggle(CLASS, next);
    // Native controls and scrollbars match
    document.documentElement.style.colorScheme = next ? "dark" : "only light";
    try {
        localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {
        // Storage blocked (private mode etc.): the switch still works for this visit
    }
    window.dispatchEvent(new Event(EVENT));
}

export function toggleDarkMode() {
    setDarkMode(!isDark());
}

// The switch's state, kept in sync wherever it's shown
export function useDarkMode() {
    return useSyncExternalStore(
        (notify) => {
            window.addEventListener(EVENT, notify);
            return () => window.removeEventListener(EVENT, notify);
        },
        isDark,
        () => false,
    );
}
