"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { introVideo } from "@/content/site";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Video introduction with clickable chapters. Captions are burned into the
// picture, so there is no caption track: browsers set to show captions would
// draw the same words twice. preload="none" means the file is only fetched once
// the visitor presses play or picks a chapter. Until then the poster is a cover
// with one large play button over it.
export function IntroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const playFrom = (seconds: number) => {
    const el = video.current;
    if (!el) return;
    setStarted(true);
    const start = () => {
      el.currentTime = seconds;
      // A newer click or a pause can abort play(); that is not an error here.
      el.play().catch(() => {});
    };
    if (el.readyState >= HTMLMediaElement.HAVE_METADATA) return start();
    el.onloadedmetadata = start;
    el.load();
  };

  return (
    <section id="intro" className="container-page scroll-mt-24 py-20">
      <SectionHeading
        title="Meet me"
        kicker="A short video introduction: who I am, how I moved from electrical engineering into AI, and what I build today."
      />

      <div data-m-group className="grid gap-8 lg:grid-cols-12">
        <figure data-m="up" className="lg:col-span-8">
          <div className="card relative overflow-hidden p-0">
            <video
              ref={video}
              className="block aspect-video h-auto w-full bg-black"
              controls={started}
              tabIndex={started ? undefined : -1}
              playsInline
              preload="none"
              poster={introVideo.poster}
              aria-label="Video introduction by MD Rakibul Hasan Naym"
            >
              <source src={introVideo.src} type="video/mp4" />
              <a href={introVideo.src}>Download the video introduction</a>
            </video>
            {!started && (
              <button
                type="button"
                onClick={() => {
                  playFrom(0);
                  // This button disappears, so hand keyboard focus to the player.
                  video.current?.focus({ preventScroll: true });
                }}
                aria-label={`Play the video introduction, ${introVideo.length}`}
                className="group absolute inset-0 flex cursor-pointer items-center justify-center"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-[--color-accent] text-[#08111f] shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none sm:size-16 lg:size-20">
                  <Play aria-hidden className="ml-[8%] size-1/2 fill-current" />
                </span>
              </button>
            )}
          </div>
          <figcaption className="mt-3 text-sm text-[--color-text-muted]">
            {introVideo.length}, with captions on screen.
          </figcaption>
        </figure>

        <ol data-m="up" aria-label="Jump to a part of the video" className="divide-y divide-[--color-border] border-y border-[--color-border] lg:col-span-4 lg:self-start">
          {introVideo.chapters.map(({ at, label }) => (
            <li key={at}>
              <button
                type="button"
                onClick={() => playFrom(at)}
                className="flex w-full cursor-pointer gap-4 py-3.5 text-left text-sm text-[--color-text-muted] transition-colors hover:text-[--color-text]"
              >
                <span className="w-9 shrink-0 tabular-nums text-[--color-accent]">{clock(at)}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
