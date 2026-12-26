"use client"

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";
import { hasSafariVersion, playableSrc, themedSrc, videoAspect, videoPoster } from "@/lib/video-sizes";
import { useDarkMode } from "@/lib/theme-setting";

// A looping, muted video that only downloads once it comes near the screen, and pauses
// while it's off screen. Autoplaying <video>s otherwise all download in full as soon as
// the page loads, however far down they are. `eager` loads it straight away (for videos
// at the top of a page). A transparent video (lib/video-sizes.ts) waits until it's in the
// browser to pick its file, since Safari needs a different one, and one with a dark-mode
// version swaps to it while the site is dark, carrying on from the same moment.
type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
    src: string;
    eager?: boolean;
};

// One <video> and the file it plays
type Clip = { id: number; file: string | undefined };

// How far outside the screen a video starts loading
const NEAR = "400px 0px";

export default function LazyVideo({ src: lightSrc, eager = false, autoPlay = true, poster, style, ...props }: Props) {
    const ref = useRef<HTMLVideoElement>(null);
    const src = themedSrc(lightSrc, useDarkMode());
    const [load, setLoad] = useState(eager);
    // Which file to play: known straight away, except for a transparent video, whose file
    // depends on the browser. The id is the <video>'s React key
    const [shown, setShown] = useState<Clip>({ id: 0, file: hasSafariVersion(src) ? undefined : src });
    // The other theme's file, loading out of sight after a theme switch. The light and dark
    // files share one timeline, so once it's on the same frame it takes over unnoticed
    const [incoming, setIncoming] = useState<Clip | null>(null);
    useEffect(() => {
        const file = playableSrc(src);
        if (file === shown.file) {
            setIncoming(null);
        } else if (ref.current && ref.current.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            setIncoming({ id: shown.id + 1, file });
        } else {
            // Nothing on screen yet to carry on from
            setIncoming(null);
            setShown({ id: shown.id, file });
        }
    }, [src, shown]);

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
    }, [autoPlay, shown.id]);

    const shared = {
        muted: true,
        loop: true,
        playsInline: true,
        // A still of the first frame fills the box until the video loads
        poster: poster ?? videoPoster(src),
    };
    // Its final shape from the start, so nothing jumps when it loads
    const shape = { aspectRatio: videoAspect(src), ...style };

    return (
        <>
            <video
                key={shown.id}
                ref={ref}
                src={load ? shown.file : undefined}
                preload={load && shown.file ? "auto" : "none"}
                autoPlay={autoPlay}
                {...shared}
                style={shape}
                {...props}
            />
            {incoming && (
                <video
                    key={incoming.id}
                    src={incoming.file}
                    preload="auto"
                    {...shared}
                    {...props}
                    aria-hidden="true"
                    style={{ ...shape, position: "absolute", opacity: 0, pointerEvents: "none" }}
                    onLoadedData={(e) => {
                        const current = ref.current;
                        if (!current) return;
                        e.currentTarget.currentTime = current.currentTime;
                        if (!current.paused) e.currentTarget.play().catch(() => {});
                    }}
                    onSeeked={() => {
                        setShown(incoming);
                        setIncoming(null);
                    }}
                />
            )}
        </>
    );
}
