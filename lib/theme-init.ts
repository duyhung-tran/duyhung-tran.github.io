// Shared by lib/theme-setting.ts (the menu's switch) and app/layout.tsx. Kept out of the
// "use client" file so the server layout gets the script as a plain string.

export const THEME_CLASS = "dark";
export const THEME_KEY = "theme";

// Fired on window whenever the theme changes, so React can keep up (useDarkMode)
export const THEME_EVENT = "theme-change";

// Runs in <head> before the first paint: applies a dark mode choice made earlier in this
// visit so there's no flash. Back / Forward can bring a page back exactly as it was left,
// without running this again, so it also re-applies the choice then (pageshow, persisted):
// the theme may have been switched on another page in the meantime.
export const THEME_INIT_SCRIPT = `(function(){
function apply(){try{
var dark=sessionStorage.getItem("${THEME_KEY}")==="dark",root=document.documentElement;
root.classList.toggle("${THEME_CLASS}",dark);
root.style.colorScheme=dark?"dark":"only light";
}catch(e){}}
apply();
addEventListener("pageshow",function(e){if(e.persisted){apply();dispatchEvent(new Event("${THEME_EVENT}"))}});
})()`;
