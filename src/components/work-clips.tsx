"use client";
import { play } from "cuelume";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Maximize2, Play, Pause } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { clips, showcase } from "@/lib/content";

function Showcase({ moving }: { moving: boolean }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen !== open) play(nextOpen ? "bloom" : "droplet");
    setOpen(nextOpen);
  }
  const src = `/media/${showcase.id}.mp4`;
  const poster = `/media/${showcase.id}.jpg`;
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <div className="showcase col-span-3">
        <DialogTrigger
          className="showcase-trigger group relative block aspect-video w-full overflow-hidden rounded-[9px] bg-[#131313] shadow-[0_0_0_1px_#0000000c,0_3px_6px_#00000006] max-[600px]:rounded-[7px]"
          aria-label={`Watch ${showcase.subtitle}`}
        >
          <img
            className="pointer-events-none size-full object-cover transition-transform duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-fine:group-hover:scale-[1.02]"
            src={poster}
            alt=""
            width={1920}
            height={1080}
            decoding="async"
          />
          <span className="showcase-play absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#ffffff1f] bg-[#ffffff26] text-white backdrop-blur-md transition-[scale,background-color] duration-180 ease-[ease] group-focus-visible:scale-110 pointer-fine:group-hover:scale-110 pointer-fine:group-hover:bg-[#ffffff38] max-[600px]:size-9">
            <Play className="translate-x-px fill-current" size={15} />
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-[#000000a6] to-transparent px-3 pt-10 pb-2.5 text-left text-white max-[600px]:px-2 max-[600px]:pt-8 max-[600px]:pb-1.5">
            <span className="leading-[1.55]">
              <span className="block text-[11px] font-medium tracking-[-0.25px]">
                {showcase.subtitle}
              </span>
              <span className="block text-[11px] text-[#ffffffb3]">
                Full walkthrough · Sound on
              </span>
            </span>
            <span className="rounded-[5px] border border-[#ffffff12] bg-[#0000004d] px-1.5 py-0.5 text-[10px] font-medium tabular-nums backdrop-blur-sm">
              {showcase.duration}
            </span>
          </span>
        </DialogTrigger>
      </div>
      <DialogContent className="clip-dialog max-h-[calc(100dvh-32px)] w-[min(960px,calc(100vw-32px))] max-w-[min(960px,calc(100vw-32px))] sm:max-w-[min(960px,calc(100vw-32px))] gap-[18px] overflow-y-auto p-6 [&_[data-slot=dialog-close]]:size-11">
        <DialogHeader className="pr-6">
          <DialogTitle className="text-[14px]">{showcase.subtitle}</DialogTitle>
          <DialogDescription className="text-[11px] leading-[1.8]">
            {showcase.description}
          </DialogDescription>
        </DialogHeader>
        {failed ? (
          <p>
            Preview unavailable.{" "}
            <a
              className="text-link underline underline-offset-4"
              href={src}
              data-cuelume-hover="tick"
            >
              Open the video
            </a>
            .
          </p>
        ) : (
          <video
            className="expanded-video aspect-video max-h-[70dvh] w-full rounded-[6px] bg-[#131313]"
            controls
            controlsList="nofullscreen"
            disablePictureInPicture
            playsInline
            preload="metadata"
            autoPlay={moving}
            poster={poster}
            src={src}
            onError={() => setFailed(true)}
          >
            <track kind="captions" src={`/media/${showcase.id}.vtt`} srcLang="en" label="English" />
          </video>
        )}
        <p className="dialog-credit text-[11px] text-muted-foreground">
          Product engineering at MITO AI · 2026
        </p>
      </DialogContent>
    </Dialog>
  );
}

function Clip({ clip, moving }: { clip: (typeof clips)[number]; moving: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen !== open) play(nextOpen ? "bloom" : "droplet");
    setOpen(nextOpen);
  }
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;
    const sync = () => {
      if (visible && moving && !open && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        sync();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [moving, open]);
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <div className="clip">
        <DialogTrigger
          className="clip-trigger group relative block aspect-[1.2] w-full overflow-hidden rounded-[9px] bg-[#131313] shadow-[0_0_0_1px_#0000000c,0_3px_6px_#00000006] max-[600px]:aspect-[0.9] max-[600px]:rounded-[7px]"
          aria-label={`Watch ${clip.subtitle}`}
        >
          <video
            className="pointer-events-none size-full object-contain transition-transform duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-fine:group-hover:scale-[1.035]"
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={`/media/${clip.id}.jpg`}
            aria-hidden="true"
            src={`/media/${clip.id}.mp4`}
          />
          <span className="clip-expand absolute right-2 bottom-2 translate-y-[3px] rounded-[5px] border border-[#ffffff12] bg-[#ffffff1c] p-1.5 text-white opacity-0 transition-[translate,opacity] duration-180 ease-[ease] group-focus-visible:translate-y-0 group-focus-visible:opacity-100 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 max-[600px]:right-[5px] max-[600px]:bottom-[5px] max-[600px]:p-1 max-[600px]:opacity-80">
            <Maximize2 size={13} />
          </span>
        </DialogTrigger>
        <div className="clip-caption mt-3 leading-[1.55] max-[600px]:mt-2">
          <p className="text-[11px] leading-[inherit] font-medium tracking-[-0.25px] max-[600px]:leading-[1.6]">
            {clip.title}
          </p>
          <span className="text-[11px] text-muted-foreground max-[600px]:mt-[3px] max-[600px]:block">
            {clip.subtitle}
          </span>
        </div>
      </div>
      <DialogContent className="clip-dialog max-h-[calc(100dvh-32px)] w-[min(780px,calc(100vw-32px))] max-w-[min(780px,calc(100vw-32px))] gap-[18px] overflow-y-auto p-6 [&_[data-slot=dialog-close]]:size-11">
        <DialogHeader className="pr-6">
          <DialogTitle className="text-[14px]">{clip.subtitle}</DialogTitle>
          <DialogDescription className="text-[11px] leading-[1.8]">
            {clip.description}
          </DialogDescription>
        </DialogHeader>
        {failed ? (
          <p>
            Preview unavailable.{" "}
            <a
              className="text-link underline underline-offset-4"
              href={`/media/${clip.id}.mp4`}
              data-cuelume-hover="tick"
            >
              Open the video
            </a>
            .
          </p>
        ) : (
          <video
            className="expanded-video max-h-[64dvh] w-full rounded-[6px] bg-[#131313]"
            controls
            controlsList="nofullscreen"
            disablePictureInPicture
            muted
            playsInline
            preload="metadata"
            autoPlay={moving}
            poster={`/media/${clip.id}.jpg`}
            src={`/media/${clip.id}.mp4`}
            onError={() => setFailed(true)}
          />
        )}
        <p className="dialog-credit text-[11px] text-muted-foreground">
          Product engineering at MITO AI · 2026
        </p>
      </DialogContent>
    </Dialog>
  );
}

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function reducedMotionSnapshot() {
  return matchMedia(motionQuery).matches;
}
function serverMotionSnapshot() {
  return true;
}

export function WorkClips() {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    reducedMotionSnapshot,
    serverMotionSnapshot,
  );
  const [preference, setPreference] = useState<boolean | null>(null);
  const moving = preference ?? !reducedMotion;
  return (
    <section className="craft-section mt-[49px] max-[600px]:mt-9" aria-labelledby="craft-title">
      <div className="section-header mb-5 flex min-h-6 items-end justify-between max-[600px]:mb-[15px]">
        <div className="craft-heading">
          <h2 id="craft-title" className="text-[12px] font-[550] tracking-[-0.25px]">
            A few things in motion
          </h2>
          <p className="craft-note mt-[3px] text-[12px] text-muted-foreground max-[600px]:leading-[1.8]">
            A walkthrough of my MITO work, plus a few details.{" "}
            <span className="craft-note-click inline max-[600px]:block">
              Click for a closer look.
            </span>
          </p>
        </div>
        <button
          className="motion-toggle inline-flex min-h-11 min-w-[55px] items-end justify-end text-[11px] text-muted-foreground"
          onClick={() => setPreference(!moving)}
          aria-label={moving ? "Pause previews" : "Play previews"}
          aria-pressed={moving}
          data-cuelume-toggle="toggle"
        >
          <span className="motion-toggle-content inline-flex items-center gap-1.5">
            {moving ? <Pause size={11} /> : <Play size={11} />}
            <span>{moving ? "Pause" : "Play"}</span>
          </span>
        </button>
      </div>
      <div className="clip-grid grid grid-cols-3 gap-3 max-[600px]:gap-2">
        <Showcase moving={moving} />
        {clips.map((clip) => (
          <Clip key={clip.id} clip={clip} moving={moving} />
        ))}
      </div>
    </section>
  );
}
