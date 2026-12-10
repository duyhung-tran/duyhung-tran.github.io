"use client"

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";
import { hasSafariVersion, playableSrc, themedSrc, videoAspect, videoPoster } from "@/lib/video-sizes";
import { useDarkMode } from "@/lib/theme-setting";

// A looping, muted video that only downloads once it comes near the screen, and pauses
// while it's off screen. Autoplaying <video>s otherwise all download in full as soon as
// the page loads, however far down they are. `eager` loads it straight away (for videos
// at the top of a page). A transparent video (lib/video-sizes.ts) waits until it's in the
// browser to pick its file, since Safari needs a different one, and one with a dark-mode
// version swaps to it while the site is dark.
type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
    src: string;
    eager?: boolean;
};

// How far outside the screen a video starts loading
const NEAR = "400px 0px";

export default function LazyVideo({ src: lightSrc, eager = false, autoPlay = true, poster, style, ...props }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const src = themedSrc(lightSrc, useDarkMode());
    const [load, setLoad] = useState(eager);
    // Which file to play: known straight away, except for a transparent video, whose file
    // depends on the browser
    const [playable, setPlayable] = useState(hasSafariVersion(src) ? undefined : src);
    useEffect(() => setPlayable(playableSrc(src)), [src]);

    useEffect(() => {
        const video = ref.current;
        if (!video || typeof IntersectionObserver === "undefined") {
            setLoad(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setLoad(true);
                    if (autoPlay && video.paused) video.play().catch(() => {});
                } else if (!video.paused) {
                    video.pause();
                }
            },
            { rootMargin: NEAR },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [autoPlay]);

    return (
        <video
            ref={ref}
            src={load ? playable : undefined}
            preload={load && playable ? "auto" : "none"}
            // A still of the first frame fills the box until the video loads
            poster={poster ?? videoPoster(src)}
            autoPlay={autoPlay}
            muted
            loop
            playsInline
            // Its final shape from the start, so nothing jumps when it loads
            style={{ aspectRatio: videoAspect(src), ...style }}
            {...props}
        />
    );
}
