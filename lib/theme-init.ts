// Shared by lib/theme-setting.ts (the menu's switch) and app/layout.tsx. Kept out of the
// "use client" file so the server layout gets the script as a plain string.

export const THEME_CLASS = "dark";
export const THEME_KEY = "theme";

// Runs in <head> before the first paint: applies a dark mode choice made earlier in this visit so there's no flash.
export const THEME_INIT_SCRIPT = `try{if(sessionStorage.getItem("${THEME_KEY}")==="dark"){document.documentElement.classList.add("${THEME_CLASS}");document.documentElement.style.colorScheme="dark"}}catch(e){}`;
