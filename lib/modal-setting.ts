"use client"

import { useSyncExternalStore } from "react";

// The "No modal mode" switch in the menu (components/menu.tsx). On, the home page's tiles
// for projects with a page of their own (card.io, Rules, Organizations) open that page
// straight away instead of the overview modal. Everything else stays as it is: projects
// without a page, and every archive project, still open their modal, and all animations
// still play, except that those modals scale up out of a blur instead of growing out of
// their tile (components/project-modal.tsx).
// On for everyone: the switch is commented out in the menu for now, so visitors can't turn it
// off, and a choice saved in this browser earlier is ignored. To bring the switch back, uncomment
// it in the menu and the saved-choice read below.

const KEY = "no-modal";
const EVENT = "no-modal-change";

// On unless turned off with the switch
const DEFAULT = true;

let noModal = DEFAULT;

// Read the saved choice as soon as this module loads in the browser
// (off while the switch is hidden, so nobody is stuck with an old choice)
// if (typeof window !== "undefined") {
//     try {
//         noModal = localStorage.getItem(KEY) !== "off";
//     } catch {
//         // Storage blocked: stay on
//     }
// }

export function setNoModal(next: boolean) {
    noModal = next;
    try {
        localStorage.setItem(KEY, next ? "on" : "off");
    } catch {
        // Storage blocked: the choice lasts until the page reloads
    }
    window.dispatchEvent(new Event(EVENT));
}

// The switch's state right now, for code outside React
export function noModalOn() {
    return noModal;
}

// The switch's state, kept in sync wherever it's shown
export function useNoModal() {
    return useSyncExternalStore(
        (notify) => {
            window.addEventListener(EVENT, notify);
            return () => window.removeEventListener(EVENT, notify);
        },
        () => noModal,
        // Server render: the default, so the first paint already matches
        () => DEFAULT,
    );
}

// False when the visitor's system asks for reduced motion
export function motionAllowed() {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
