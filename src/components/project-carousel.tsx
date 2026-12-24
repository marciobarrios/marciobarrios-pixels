"use client";
import { play } from "cuelume";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Favicon } from "@/components/external-link";
import { OmbraGallery, OmbraGalleryTile } from "@/components/ombra/ombra-gallery";
import type { OmbraGalleryItem } from "@/components/ombra/ombra-gallery";
import { featured } from "@/lib/content";

const items: OmbraGalleryItem[] = featured.map((project) => {
  const media = `/media/project-${project.id}`;
  return {
    id: project.id,
    alt: project.alt,
    caption: project.caption,
    width: 1080,
    height: 1350,
    frame: "4 / 5",
    src: `${media}-1080.webp`,
    thumbSrc: `${media}-640.webp`,
    srcSet: `${media}-640.webp 640w, ${media}-1080.webp 1080w`,
    ...("seconds" in project && {
      video: [{ src: `${media}.mp4`, type: "video/mp4" }],
      duration: project.seconds,
    }),
  };
});

export function ProjectCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const openRef = useRef(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      setEdges((edges) => (edges.start === start && edges.end === end ? edges : { start, end }));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, []);

  // Behind the lightbox, keep the open project's tile whole, so closing lands on all of it.
  function follow(id: string | null) {
    const track = trackRef.current;
    const tile = track?.children[featured.findIndex((project) => project.id === id)];
    if (!openRef.current || !track || !(tile instanceof HTMLElement)) return;
    const inset = Number.parseFloat(getComputedStyle(track).paddingLeft);
    const left = tile.offsetLeft - inset;
    const right = tile.offsetLeft + tile.offsetWidth + inset - track.clientWidth;
    if (track.scrollLeft > left || track.scrollLeft < right) {
      track.scrollTo({ left, behavior: "instant" });
    }
  }

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const [first, second] = track.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Smooth only here: CSS smooth scrolling would delay Ombra's jump to the closing tile.
    track.scrollBy({
      left: direction * step * Math.max(1, Math.floor(track.clientWidth / step)),
      behavior: reduced ? "instant" : "smooth",
    });
  }

  return (
    <>
      <div className="section-header mb-[17px] flex min-h-6 items-center justify-between">
        <h2 id="projects-title" className="text-[12px] font-[550] tracking-[-0.25px]">
          Side projects
        </h2>
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] text-muted-foreground">Curiosity, shipped</span>
          <div className="carousel-arrows -my-1 -mr-2 hidden pointer-fine:flex">
            {([-1, 1] as const).map((direction) => {
              const atEdge = direction === -1 ? edges.start : edges.end;
              const Arrow = direction === -1 ? ArrowLeft : ArrowRight;
              return (
                // Stays focusable at the edge, so keyboard focus is not lost on the last step.
                <button
                  key={direction}
                  type="button"
                  className="flex size-8 items-center justify-center rounded-[6px] text-muted-foreground transition-[color,opacity] duration-180 ease-[ease] aria-disabled:cursor-default aria-disabled:opacity-35 pointer-fine:hover:not-aria-disabled:text-foreground"
                  aria-label={direction === -1 ? "Previous projects" : "Next projects"}
                  aria-disabled={atEdge}
                  onClick={() => {
                    if (!atEdge) move(direction);
                  }}
                  data-cuelume-hover="tick"
                >
                  <Arrow size={14} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <OmbraGallery
        items={items}
        onOpenChange={(open) => {
          openRef.current = open;
          play(open ? "bloom" : "droplet");
        }}
        onActiveIdChange={follow}
      >
        {/* Bleeds into the page margins: to the screen's edge on phones, into a fade elsewhere. */}
        <ul
          ref={trackRef}
          className="project-carousel relative -mx-6 -my-1 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto overscroll-x-contain px-6 py-1 [scrollbar-width:none] max-[600px]:-mx-5 max-[600px]:scroll-px-5 max-[600px]:gap-2.5 max-[600px]:px-5 min-[601px]:[mask-image:linear-gradient(to_right,transparent,#000_24px,#000_calc(100%-24px),transparent)] [&::-webkit-scrollbar]:hidden"
        >
          {featured.map((project, index) => (
            <li
              key={project.id}
              className="featured-project w-[236px] shrink-0 snap-start max-[600px]:w-[62vw]"
            >
              <OmbraGalleryTile
                item={items[index]}
                sizes="(max-width: 600px) 62vw, 236px"
                className="aspect-4/5 w-full rounded-[9px] max-[600px]:rounded-[7px]"
              />
              <h3 className="mt-2.5 text-[13px] leading-[22px] font-medium tracking-[-0.3px]">
                <a
                  className="group inline-flex min-h-6 items-center gap-1.5 pointer-fine:hover:text-primary"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cuelume-hover="sparkle"
                >
                  <Favicon icon={project.icon} />
                  {project.name}
                  <ArrowUpRight
                    className="text-muted-foreground opacity-60 transition-[translate,opacity] duration-180 ease-[ease] pointer-fine:group-hover:translate-x-px pointer-fine:group-hover:-translate-y-px pointer-fine:group-hover:opacity-100"
                    size={13}
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="mt-[3px] pr-2 text-[12px] leading-[1.7] tracking-[-0.15px] text-(--secondary)">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </OmbraGallery>
    </>
  );
}
