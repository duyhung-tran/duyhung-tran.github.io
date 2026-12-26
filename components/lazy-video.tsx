"use client"

import { useEffect, useRef, useState, type RefObject, type VideoHTMLAttributes } from "react";
import { hasSafariVersion, playableSrc, themedSrc, videoAspect, videoPoster } from "@/lib/video-sizes";
import { useDarkMode } from "@/lib/theme-setting";

// A looping, muted video that only downloads once it comes near the screen, and pauses
// while it's off screen. Autoplaying <video>s otherwise all download in full as soon as
// the page loads, however far down they are. `eager` loads it straight away (for videos
// at the top of a page). A transparent video (lib/video-sizes.ts) waits until it's in the
// browser to pick its file, since Safari needs a different one. One with a dark-mode version
// keeps both files playing in step, one of them invisible, so switching theme only changes
// which one shows: it's as instant as the rest of the page.
type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
    src: string;
    eager?: boolean;
};

// How far outside the screen a video starts loading
const NEAR = "400px 0px";

// How often the invisible file is checked against the visible one, in ms
const SYNC_EVERY = 500;

export default function LazyVideo({ src: lightSrc, eager = false, autoPlay = true, poster, style, ...props }: Props) {
    const dark = useDarkMode();
    const darkSrc = themedSrc(lightSrc, true);
    const themed = darkSrc !== lightSrc;
    const showDark = themed && dark;

    const lightRef = useRef<HTMLVideoElement>(null);
    const darkRef = useRef<HTMLVideoElement>(null);
    const [load, setLoad] = useState(eager);
    // A transparent video's file depends on the browser, so it's only known after mounting
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    // The other theme's file waits for the visible one, so it doesn't slow it down
    const [loadOther, setLoadOther] = useState(false);

    useEffect(() => {
        const video = lightRef.current;
        if (!video || typeof IntersectionObserver === "undefined") {
            setLoad(true);
            return;
        }
        // Both files sit in the same box, so watching one is enough
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setLoad(true);
                for (const v of [lightRef.current, darkRef.current]) {
                    if (!v) continue;
                    if (!entry.isIntersecting) v.pause();
                    else if (autoPlay && v.paused) v.play().catch(() => {});
                }
            },
            { rootMargin: NEAR },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [autoPlay]);

    // Keeps the invisible file on the visible one's frame: a jump when it's far off, otherwise
    // a slight change of speed until it has caught up
    useEffect(() => {
        const visible = showDark ? darkRef.current : lightRef.current;
        const other = showDark ? lightRef.current : darkRef.current;
        if (!themed || !loadOther || !visible || !other) return;
        visible.playbackRate = 1;
        const sync = () => {
            if (visible.readyState < 2 || other.readyState < 2 || other.seeking) return;
            if (visible.paused && !other.paused) other.pause();
            else if (!visible.paused && other.paused) other.play().catch(() => {});
            const length = visible.duration;
            let behind = visible.currentTime - other.currentTime;
            // Either side of the loop point counts as close
            if (Math.abs(behind) > length / 2) behind -= Math.sign(behind) * length;
            if (Math.abs(behind) > 0.25 || (visible.paused && behind !== 0)) {
                other.currentTime = visible.currentTime;
                other.playbackRate = 1;
            } else {
                other.playbackRate = 1 + behind;
            }
        };
        other.addEventListener("loadeddata", sync);
        const timer = window.setInterval(sync, SYNC_EVERY);
        return () => {
            other.removeEventListener("loadeddata", sync);
            window.clearInterval(timer);
        };
    }, [themed, showDark, loadOther]);

    const renderVideo = (src: string, ref: RefObject<HTMLVideoElement | null>, visible: boolean) => {
        const wanted = load && (visible || loadOther);
        const file = mounted || !hasSafariVersion(src) ? playableSrc(src) : undefined;
        // Its final shape from the start, so nothing jumps when it loads
        const shape = { aspectRatio: videoAspect(src), ...style };
        return (
            <video
                key={src}
                ref={ref}
                src={wanted ? file : undefined}
                preload={wanted && file ? "auto" : "none"}
                autoPlay={autoPlay}
                muted
                loop
                playsInline
                // A still of the first frame fills the box until the video loads
                poster={poster ?? videoPoster(src)}
                onLoadedData={themed && visible ? () => setLoadOther(true) : undefined}
                {...(visible ? props : { className: props.className, "aria-hidden": true })}
                // Not quite 0, which would let the browser stop drawing its frames
                style={visible ? shape : { ...shape, position: "absolute", opacity: 0.001, pointerEvents: "none" }}
            />
        );
    };

    return (
        <>
            {renderVideo(lightSrc, lightRef, !showDark)}
            {themed && renderVideo(darkSrc, darkRef, showDark)}
        </>
    );
}
