"use client"

import { useSyncExternalStore } from "react";

// The "Dark mode" switch in the menu (components/menu.tsx). On, the `dark` class on <html>
// swaps the site's colour variables for their dark values (app/globals.css). The site always
// opens light, whatever the visitor's system setting or earlier choice: the switch lasts while
// they move between pages, and a reload or new visit starts light again.

const CLASS = "dark";
const EVENT = "theme-change";

let dark = false;

function apply() {
    document.documentElement.classList.toggle(CLASS, dark);
    // Native controls and scrollbars match
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export function setDarkMode(next: boolean) {
    dark = next;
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
