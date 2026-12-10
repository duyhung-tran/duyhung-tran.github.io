// Width and height of every video on the site (read from the files with ffprobe), so a
// video's box has its final shape before the video loads and nothing below it jumps.
// Used by components/lazy-video.tsx and the project modal. Add a line when adding a video;
// one missing here still works, it just sizes itself once loaded.
const sizes: Record<string, [number, number]> = {
    "/canal/canal.mov": [1600, 896],
    "/cardio/cardio animation.mp4": [1920, 1382],
    "/cardio/cardio.webm": [1600, 1152],
    "/cardio/cardio.mov": [1600, 1152],
    "/cardio/cardio-dark.webm": [1600, 1152],
    "/cardio/cardio-dark.mov": [1600, 1152],
    "/cardio/cardio video.mp4": [1600, 1198],
    "/cardio/context-vid-1.mp4": [576, 1024],
    "/cardio/context-vid-2.mp4": [576, 1024],
    "/cardio/context-vid-3.mp4": [540, 960],
    "/cardio/draft.mp4": [824, 1708],
    "/cardio/sol-1.mp4": [674, 1412],
    "/cardio/sol-3.mp4": [674, 1412],
    "/cardio/sol-4.mp4": [674, 1412],
    "/cardio/swiping.mp4": [674, 1412],
    "/dragdrop/dragdrop.mov": [1600, 986],
    "/fraser-health/fh.mp4": [1600, 964],
    "/mirror/mirror.mp4": [1600, 1108],
    "/organizations/organizations.mp4": [1920, 1382],
    "/organizations/organizations.webm": [1600, 1152],
    "/organizations/organizations.mov": [1600, 1152],
    "/peri/peri.mp4": [1600, 1032],
    "/rules/geofence.mp4": [1600, 1152],
    "/rules/geofence.webm": [1600, 1152],
    "/rules/geofence.mov": [1600, 1152],
};

// Videos with a transparent background come as a pair: a .webm (VP9 with alpha) for Chrome,
// Firefox and Edge, and an HEVC .mov for Safari, which only keeps transparency in HEVC (it
// would play the .webm on black). Pages refer to the .webm; playableSrc swaps in the .mov on
// Apple's browser engine. Made with animations/export.mjs.
const safariAlpha: Record<string, string> = {
    "/rules/geofence.webm": "/rules/geofence.mov",
    "/organizations/organizations.webm": "/organizations/organizations.mov",
    "/cardio/cardio.webm": "/cardio/cardio.mov",
    "/cardio/cardio-dark.webm": "/cardio/cardio-dark.mov",
};

// Transparent videos whose colours only work on a light page come with a second file for
// dark mode (the menu's switch). Pages refer to the light one; themedSrc swaps it.
const darkVersion: Record<string, string> = {
    "/cardio/cardio.webm": "/cardio/cardio-dark.webm",
};

// The file for the current theme (before playableSrc picks Safari's file)
export function themedSrc(src: string, dark: boolean): string {
    return (dark && darkVersion[src]) || src;
}

export function hasSafariVersion(src: string): boolean {
    return src in safariAlpha;
}

// The file this browser should play. Call it in the browser only (it reads navigator); on
// the server it returns src unchanged. Every iPhone/iPad browser uses Apple's engine too.
export function playableSrc(src: string): string {
    if (!(src in safariAlpha) || typeof navigator === "undefined") return src;
    return navigator.vendor.startsWith("Apple") ? safariAlpha[src] : src;
}

// CSS aspect-ratio for a video, e.g. "1600 / 1152". A box whose width and height are both
// set already (like a tile's cover video) ignores it, so it's safe to apply everywhere.
export function videoAspect(src: string): string | undefined {
    const size = sizes[src];
    return size ? `${size[0]} / ${size[1]}` : undefined;
}

// Still of a video's first frame (made with ffmpeg, saved next to it as "<name>-poster.jpg"),
// shown in the video's box until the video loads, so the box isn't blank meanwhile.
// Every video listed above has one; make one when adding a video:
//   ffmpeg -i video.mp4 -frames:v 1 -vf "scale='min(1200,iw)':-2" -q:v 5 video-poster.jpg
// A transparent video's still is a transparent PNG instead, so it never flashes a background.
export function videoPoster(src: string): string | undefined {
    if (!(src in sizes)) return undefined;
    const transparent = src in safariAlpha || Object.values(safariAlpha).includes(src);
    return src.replace(/\.[^./]+$/, transparent ? "-poster.png" : "-poster.jpg");
}
