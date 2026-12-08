// Width and height of every video on the site (read from the files with ffprobe), so a
// video's box has its final shape before the video loads and nothing below it jumps.
// Used by components/lazy-video.tsx and the project modal. Add a line when adding a video;
// one missing here still works, it just sizes itself once loaded.
const sizes: Record<string, [number, number]> = {
    "/canal/canal.mov": [1600, 896],
    "/cardio/cardio animation.mp4": [1920, 1382],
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
    "/peri/peri.mp4": [1600, 1032],
    "/rules/geofence.mp4": [1600, 1152],
};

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
export function videoPoster(src: string): string | undefined {
    return src in sizes ? src.replace(/\.[^./]+$/, "-poster.jpg") : undefined;
}
