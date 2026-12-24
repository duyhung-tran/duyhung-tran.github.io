"use client"

import Image from "next/image";
import LazyVideo from "@/components/lazy-video";
import MyButton from "@/components/my-button";
import Nav from "@/components/nav";
import { ImageZoom } from "@/components/ui/shadcn-io/image-zoom";
import { SquareArrowOutUpRight, Info, Lightbulb, Target, User, Ruler, ListMusic, Gauge, Hand, Eye, Accessibility, CircleQuestionMark } from "lucide-react";
// import ProjectThumbnail from "@/components/project-thumbnail-new"; // for the hidden "Other works" section
import PageToc, { type TocItem } from "@/components/page-toc";
import ThemeToggle from "@/components/theme-toggle";
import ProjectIntro from "@/components/project-intro";
import PageEnter from "@/components/page-enter";
import { PageEndRing } from "@/components/scroll-ring";
import { homeOverviews } from "@/lib/project-overviews";

const PROTOTYPE_URL = "https://www.figma.com/proto/5SjXuZ0MgUNMOFRmh3qOOY/card.io?page-id=0%3A1&node-id=24-151&viewport=779%2C110%2C0.2&t=Yy6S9WYqbPXyKWdL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=24%3A151";

// The modal's content for this project, shown again as the page's first section
const project = homeOverviews.find((p) => p.slug === "cardio")!;

const toc: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "findings", label: "Research insights" },
  { id: "brainstorm", label: "Brainstorming" },
  { id: "solution", label: "What card.io does" },
  { id: "testing", label: "User testing" },
  { id: "improvements", label: "UX improvements" },
  { id: "reflection-corner", label: "Reflection corner" },
];

export default function Cardio() {
  return (
    <div className="w-full p-10">
        {/* Just the photo and menu: no name beside the photo */}
        <Nav variant="others" hideName backLink />

        <div className="grid *:grid-cols-1 lg:gap-x-10 lg:grid-cols-[1fr_5fr] 2xl:grid-cols-[0.75fr_5fr]">
            <div className="hidden lg:flex lg:flex-col">
                {/* Lines up with the title and stays put while the page scrolls */}
                <div className="sticky top-[166px] mt-[72px]">
                    <PageToc items={toc} />
                </div>
                {/* Dark / Light switch: held at the bottom of the window while the page scrolls,
                    and settles at the end of this column when the page runs out. Mirrors the nav
                    (40px from the edge, centred in a 54px row), so it sits as far from the bottom
                    as Information does from the top */}
                <div className="sticky bottom-10 mt-auto h-[54px] flex items-center">
                    <ThemeToggle />
                </div>
            </div>

            <div className="mt-15 lg:mt-10 pr-0 lg:pr-48">
                {/* Same content as the project modal, which morphs into it when opened from the scroll ring */}
                <PageEnter>
                  <ProjectIntro p={project} />
                  <div className="mb-15"></div>

                  <div className="flex justify-center items-center bg-white">
                      <LazyVideo src="/cardio/cardio video.mp4" aria-label="card.io running progress ring" className="w-3/5" eager />
                  </div>

                  <div className="mb-15"></div>
                </PageEnter>

                <hr className="border-[var(--nav-border)]" />

                <div className="mb-15"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-12 font-normal tracking-tight" id="problem">Runners struggle to customize and test a cardio playlist that actually fits their own pace.</p>
                <div className="mb-8"></div>
                <div className="px-8 py-6 bg-[var(--banner-bg)] rounded-xl flex gap-x-9 items-center">
                    <CircleQuestionMark className="w-6 h-6 text-[var(--colour-bodytext)] flex-shrink-0" />
                    <p className="text-2xl text-[var(--colour-bodytext)] leading-11 font-normal tracking-tight">How might we make sure runners feel informed and confident in customizing & testing their own cardio playlists?</p>
                </div>

                {/* <div className="mb-20"></div> */}

                {/* <hr className="border-[var(--nav-border)]" /> */}

                <div className="mb-12"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="why">
                    Why this topic?
                </p>
                <div className="mb-5"></div>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">As a high school senior during the 2020 pandemic, I had more free time than ever. And like many others, I found myself searching Chloe Ting home workout (I know, how original) on YouTube, looking for a way to feel better and more in control about my physical health.</p>
                <div className="mb-2"></div>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">That moment wasn’t unique, it was part of a larger shift. As the world slowed down, people began to reflect more deeply on their well-being as a form of self-care. Social media played a key role, with influencers encouraging healthy habits through creative trends.</p>
                <div className="mb-2"></div>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">One that stood out was the rise of curated cardio playlists—energizing soundtracks that made workouts more engaging, especially on TikTok and Instagram.</p>

                <div className="mb-14"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="trend">
                    The faster the song, the faster the treadmill
                </p>
                <div className="mb-7"></div>
                <div className="flex justify-center bg-[var(--container-bg-2)] p-6 lg:p-12">
                    <div className="w-full lg:w-[60%] 2xl:w-[50%] grid grid-cols-3 gap-3">
                        <LazyVideo src="/cardio/context-vid-1.mp4" className="w-full h-full object-cover rounded-lg" />
                        <LazyVideo src="/cardio/context-vid-2.mp4" className="w-full h-full object-cover rounded-lg" />
                        <LazyVideo src="/cardio/context-vid-3.mp4" className="w-full h-full object-cover rounded-lg" />
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-6">Cardio playlist trend on TikTok.</p>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Fitness influencers make cardio playlists, where songs are organized to match different speed ranges (phases) of a typical cardio session. The trend aims to create an engaging, fun running experience and motivate runners to finish their cardio session.</p>
                <div className="mb-2"></div>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Many viewers struggle to stay motivated throughout their cardio sessions, often cutting their workouts short. With the right music, runners can feel more energized and motivated - making it easier to push through. This need had sparked the trend of cardio playlists.</p>

                <div className="mb-19"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-15"></div>

                <p className="text-3xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="findings">
                    Research insights: 3 themes
                </p>
                <div className="mb-6"></div>
                <div className="block lg:flex p-6 border-1 rounded-xl gap-x-8 items-center">
                    <Lightbulb className="w-5 h-5 text-[var(--colour-bodytext)] flex-shrink-0" />
                    <p className="mt-5 lg:mt-0 text-md text-[var(--colour-bodytext)] leading-loose">Influencer-made playlists are a good starting point, but personal customization is what makes a “good” cardio playlist.</p>
                </div>
                <div className="mb-8"></div>
                <div className="flex justify-center bg-[var(--container-bg-2)] p-8 lg:p-14">
                    <div className="w-full lg:w-[80%] 2xl:w-[55%] gap-x-2 grid grid-cols-3">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-1.png" width={1469} height={1469} className="w-full h-auto rotate-5 shadow-lg" alt="Research theme 1"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-2.png" width={1469} height={1779} className="w-full h-auto -rotate-9 shadow-lg" alt="Research theme 2"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-3.png" width={1469} height={1511} className="w-full h-auto rotate-4 shadow-lg" alt="Research theme 3"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose">These are concluded from 5 interviews with fitness enthusiasts who have joined the trend on TikTok.</p>
                {/* <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-6">3 reoccurring themes from the interviews.</p> */}
                

                <div className="mb-10"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="persona">
                    Meet Michelle, a potential user
                </p>
                <div className="mb-7"></div>
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <User className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Michelle is a Sabrina Carpenter fan who loves doing cardio.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Target className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">She wants to make a playlist to vibe to during her 45-minute cardio session.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Ruler className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">She’s 5&apos;3&quot; and runs at a slower pace than most fitness influencers, so she needs to customize her playlist to account for her height.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <ListMusic className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">She doesn’t like some of Sabrina’s songs and wants to remove them, and add more songs from different artists.</p>
                    </div>
                </div>

                <div className="mb-20"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-12"></div>

                <p className="text-3xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="brainstorm">
                    Brainstorming solutions
                </p>
                <div className="mb-4"></div>
                <div className="bg-[var(--container-bg)] p-8 lg:p-14 flex justify-center items-center">
                    <div className="w-full lg:w-[40%] 2xl:w-[30%] grid grid-cols-2 gap-3">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-g-1.png" width={1469} height={1469} className="w-full h-auto shadow-lg" alt="Goal 1"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-g-2.png" width={1469} height={1469} className="w-full h-auto shadow-lg" alt="Goal 2"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose">The solution should solve these 2 main goals</p>

                <div className="mb-10"></div>

                <div className="bg-[var(--container-bg)] p-8 lg:p-14 flex justify-center items-center">
                    <div className="w-full lg:w-[60%] 2xl:w-[40%] grid grid-cols-3 gap-3">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-sol-1.png" width={1469} height={1469} className="w-full h-auto shadow-lg" alt="Solution idea 1"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-sol-2.png" width={1469} height={1469} className="w-full h-auto shadow-lg" alt="Solution idea 2"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/stickie-sol-3.png" width={1469} height={1469} className="w-full h-auto shadow-lg" alt="Solution idea 3"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose">Some possible approaches</p>

                <div className="mb-19"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-15"></div>

                {/* Title with the prototype button on the far right (wraps below on narrow screens) */}
                <div className="flex flex-wrap gap-x-6 gap-y-4 justify-between items-center">
                    <p className="text-3xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="solution">
                        What card.io does
                    </p>
                    <MyButton variant="secondary" icon={SquareArrowOutUpRight} text="View prototype on Figma" link={PROTOTYPE_URL} target="_blank" textSize="text-sm"/>
                </div>
                <div className="mb-8"></div>

                <p className="text-lg text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">Automatically creates organized, colour-coded playlists based on users’ music preferences, and suggests songs with a similar BPM range to make customizing easier.</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[45%] 2xl:w-[30%] grid grid-cols-2 gap-4">
                        <LazyVideo src="/cardio/sol-1.mp4" className="w-full object-cover rounded-2xl" />
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-11.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="card.io generated playlist"/>
                        </ImageZoom>
                    </div>
                </div>

                <div className="mb-16"></div>

                <p className="text-lg text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">A questionnaire collects users’ physical attributes to create a more personalized playlist.</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[65%] 2xl:w-[45%] grid grid-cols-3 gap-4">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-21.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="card.io questionnaire step 1"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-22.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="card.io questionnaire step 2"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-23.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="card.io questionnaire step 3"/>
                        </ImageZoom>
                    </div>
                </div>

                <div className="mb-16"></div>

                <p className="text-lg text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">Real-time report while running makes testing easier: session progress, current BPM, and treadmill settings (speed, incline).</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[45%] 2xl:w-[30%] grid grid-cols-2 gap-4">
                        <LazyVideo src="/cardio/sol-3.mp4" className="w-full object-cover rounded-2xl" />
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-3.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="card.io running report"/>
                        </ImageZoom>
                    </div>
                </div>

                <div className="mb-16"></div>

                <p className="text-lg text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">“Manual Mode” lets Michelle freely mix artists, albums and genres while keeping all the support features above.</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-[50%] lg:w-[22%] 2xl:w-[20%]">
                        <LazyVideo src="/cardio/sol-4.mp4" className="w-full object-cover rounded-2xl" />
                    </div>
                </div>

                <div className="mb-19"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-15"></div>

                <p className="text-3xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="testing">
                    First prototype & user testing
                </p>
                <div className="mb-4"></div>
                <p className="text-sm text-[var(--colour-bodytext)] leading-loose">I conducted a heuristic evaluation with another UX designer, along with 2 in-person user testing sessions, to discover issues with the first iteration.</p>
                <div className="mb-6"></div>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-[50%] lg:w-[22%] 2xl:w-[20%]">
                        <LazyVideo src="/cardio/draft.mp4" className="w-full object-cover rounded-2xl" />
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-6">First iteration of card.io.</p>

                <div className="mb-10"></div>

                <p className="text-xl text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">Using a slide bar as a progress indicator gives a false impression.</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[80%] 2xl:w-[70%] grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/slidebar.png" width={1104} height={2312} className="w-full h-auto rounded-lg" alt="card.io slide bar"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/youtube.png" width={1104} height={2312} className="w-full h-auto rounded-lg" alt="YouTube scrubber"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-4">The straight slide bar resembles the draggable bars on platforms like YouTube or Netflix. But in card.io, it functions solely as a progress indicator and isn’t interactive.</p>
                <div className="mb-10"></div>

                <p className="text-xl text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal mb-3">User testing insights: 2 themes</p>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[55%] 2xl:w-[45%] grid grid-cols-2 gap-x-5">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/ut-1.png" width={1469} height={1996} className="w-full h-auto -rotate-6 shadow-lg" alt="User testing theme 1"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 40vw, 100vw" src="/cardio/ut-2.png" width={1469} height={1964} className="w-full h-auto rotate-10 shadow-lg" alt="User testing theme 2"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-6">2 reoccurring themes from user testing.</p>

                <div className="mb-19"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-15"></div>

                <p className="text-3xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="improvements">
                    3 key UX improvements
                </p>
                <div className="mb-6"></div>

                <p className="text-xl text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal">1. From scrubber to a circular design</p>
                <div className="mb-4"></div>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-full lg:w-[45%] 2xl:w-[30%] grid grid-cols-2 gap-4">
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/draft.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="Before: scrubber"/>
                        </ImageZoom>
                        <ImageZoom>
                            <Image sizes="(min-width: 1024px) 30vw, 60vw" src="/cardio/sol-3.png" width={1104} height={2312} className="w-full h-auto rounded-2xl" alt="After: circular progress"/>
                        </ImageZoom>
                    </div>
                </div>
                <p className="text-sm text-[var(--colour-bodytext-light)] leading-loose mb-4">Before and after.</p>
                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Gauge className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">More conventional, non-interactive progress indicator.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Info className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Removes confusion with the progress bars of streaming services.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Eye className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Fits a thicker bezel, improving glanceability.</p>
                    </div>
                </div>

                <div className="mb-14"></div>

                <p className="text-xl text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal">2. From tapping to swiping</p>
                <div className="mb-4"></div>
                <div className="bg-[var(--container-bg-2)] flex justify-center items-center p-8 lg:p-14">
                    <div className="w-[50%] lg:w-[22%] 2xl:w-[20%]">
                        <LazyVideo src="/cardio/swiping.mp4" className="w-full object-cover rounded-2xl" />
                    </div>
                </div>
                <div className="mb-4"></div>
                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Hand className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Large interaction area, hard to miss.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Target className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Low precision, high accuracy (compared to tapping, which requires high precision).</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Gauge className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Easy to interact with during intense physical activity.</p>
                    </div>
                </div>

                <div className="mb-14"></div>

                <p className="text-xl text-[var(--colour-bodytext)] leading-9 tracking-tight font-normal">3. Chunking information</p>
                <div className="mb-4"></div>
                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <ListMusic className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Instead of showing all information at once, sort it into 3 groups separated by a swipe.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Eye className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Reduces visual clutter, improving glanceability during intense running.</p>
                    </div>
                    <div className="p-6 border-1 rounded-xl flex flex-col gap-y-5">
                        <Gauge className="w-5 h-5 text-[var(--colour-bodytext)]" />
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Resembles a modern treadmill interface.</p>
                    </div>
                </div>

                <div className="mb-19"></div>
                <hr className="border-[var(--nav-border)]" />
                <div className="mb-15"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="reflection-corner">
                    Reflection corner
                </p>
                <div className="mb-5"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-8 border-1 rounded-xl flex flex-col gap-y-3">
                        <Accessibility className="w-5 h-5 text-[var(--colour-bodytext)] mb-2"/>
                        <p className="text-md text-[var(--colour-bodytext)] leading-loose">Looking back...</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">I would follow WCAG standards more closely (using Figma plugins like A11y Colour Contrast Checker and A11y Text), look for better ways to support customizing beyond suggesting songs with a similar BPM, and run more user testing to gather data for the questionnaire.</p>
                    </div>
                    <div className="p-8 border-1 rounded-xl flex flex-col gap-y-3">
                        <Lightbulb className="w-5 h-5 text-[var(--colour-bodytext)] mb-2"/>
                        <p className="text-md text-[var(--colour-bodytext)] leading-loose">Takeaways</p>
                        <p className="text-sm text-[var(--colour-bodytext)] leading-loose">Design with a clear goal in mind. Pay attention to every step, as it will all come together and have to make sense in the end. And always design for accessibility.</p>
                    </div>
                </div>

                {/* "Other works" section, hidden for now
                <div className="mb-25"></div>

                <p className="text-2xl text-[var(--colour-bodytext)] leading-loose font-normal tracking-tight" id="other-works">
                    Other works
                </p>
                <div className="mb-8"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-3">
                    <ProjectThumbnail link="rules" name="Knox Manage's geofence creation" desc="Enabling geography-based device management" videoSrc="/rules/geofence.webm" target="_self"/>
                    <ProjectThumbnail link="organizations" name="Knox Manage's organizations table" desc="Visualizing blast radius across device management levels" videoSrc="/organizations/organizations.webm" target="_self"/>
                    <ProjectThumbnail link="knoxagent" name="Samsung Knox AI's interactive widgets" desc="Reusable chassis for Knox Cloud Services' AI assistant" imageSrc="/knoxagent/agent.png" target="_self"/>
                </div>
                */}

                {/* The same scroll ring as the project modal: scrolling on at the bottom of the page fills it and returns home */}
                <PageEndRing href="/" label="Keep scrolling to return home" fullLabel="Returning home" />
            </div>
        </div>
    </div>
  );
}
