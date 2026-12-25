"use client";
import { play } from "cuelume";
import { ArrowUpRight } from "lucide-react";
import { Favicon } from "@/components/external-link";
import { OmbraGallery, OmbraGalleryTile } from "@/components/ombra/ombra-gallery";
import type { OmbraGalleryItem } from "@/components/ombra/ombra-gallery";
import { featured } from "@/lib/content";
import { cn } from "@/lib/utils";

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
    video: [{ src: `${media}.mp4`, type: "video/mp4" }],
    duration: project.seconds,
  };
});

type Size = "large" | "wide" | "small";

/**
 * The grid flows by itself: four columns on desktops, three on tablets, where a wide tile turns
 * small, and two on phones. Each poster keeps the film's own caption in its bottom 30%, so an art
 * box is never narrower than 8:7, which crops it out. Ombra's flight assumes a plain cover crop
 * like this one, so the photo leaves and lands without a jump.
 */
const sizes: Record<Size, { cell: string; art: string; panel: string; sizes: string }> = {
  large: {
    cell: "col-span-2 flex-col min-[601px]:row-span-2",
    art: "aspect-8/7 rounded-t-[inherit] [&_img]:object-top",
    panel: "flex-1",
    sizes: "(max-width: 600px) 100vw, 474px",
  },
  wide: {
    cell: "flex-col max-[600px]:col-span-2 max-[600px]:flex-row min-[1008px]:col-span-2 min-[1008px]:flex-row",
    art: "min-h-0 flex-1 rounded-t-[inherit] contain-size max-[600px]:aspect-8/7 max-[600px]:rounded-r-none max-[600px]:rounded-l-[inherit] min-[1008px]:rounded-r-none min-[1008px]:rounded-l-[inherit] [&_img]:object-top",
    panel:
      "max-[600px]:flex max-[600px]:w-[45%] max-[600px]:flex-col max-[600px]:justify-between min-[1008px]:flex min-[1008px]:w-[41%] min-[1008px]:flex-col min-[1008px]:justify-between",
    sizes: "(max-width: 600px) 55vw, 280px",
  },
  small: {
    cell: "flex-col",
    art: "min-h-0 flex-1 rounded-t-[inherit] contain-size max-[600px]:aspect-10/7 max-[600px]:flex-none [&_img]:object-[50%_24%]",
    panel: "max-[600px]:flex-1",
    sizes: "(max-width: 600px) 50vw, 231px",
  },
};

/** `color` is the caption panel's in the project's film, so a tile reads as one frame of it. */
const tiles: Record<(typeof featured)[number]["id"], { size: Size; color: string }> = {
  arreu: { size: "large", color: "bg-[#113c49]" },
  xarrup: { size: "wide", color: "bg-[#13312e]" },
  "cara-b": { size: "small", color: "bg-[#261040]" },
  padelaso: { size: "small", color: "bg-[#15163a]" },
  ombra: { size: "wide", color: "bg-[#2b2119]" },
  punxada: { size: "wide", color: "bg-[#23407a]" },
};

export function ProjectBento() {
  return (
    <OmbraGallery items={items} onOpenChange={(open) => play(open ? "bloom" : "droplet")}>
      <ul className="project-bento grid grid-cols-3 gap-3 max-[600px]:grid-cols-2 max-[600px]:gap-2 min-[601px]:auto-rows-fr min-[1008px]:grid-cols-4">
        {featured.map((project, index) => {
          const { size, color } = tiles[project.id];
          const tile = sizes[size];
          return (
            <li
              key={project.id}
              className={cn(
                "featured-project flex min-w-0 rounded-[9px] max-[600px]:rounded-[7px]",
                tile.cell,
                color,
              )}
            >
              <OmbraGalleryTile
                item={items[index]}
                sizes={tile.sizes}
                className={cn("rounded-none focus-visible:z-1", tile.art)}
              />
              <div className={cn("group relative p-3.5 text-white max-[600px]:p-3", tile.panel)}>
                <h3
                  className={cn(
                    "leading-[22px] font-medium tracking-[-0.3px]",
                    size === "large" ? "text-[15px]" : "text-[13px]",
                  )}
                >
                  {/* The link covers the whole panel. */}
                  <a
                    className="flex items-center gap-1.5 after:absolute after:inset-0"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cuelume-hover="sparkle"
                  >
                    <Favicon icon={project.icon} />
                    {project.name}
                    <ArrowUpRight
                      className="ml-auto shrink-0 opacity-60 transition-[translate,opacity] duration-180 ease-[ease] pointer-fine:group-hover:translate-x-px pointer-fine:group-hover:-translate-y-px pointer-fine:group-hover:opacity-100"
                      size={13}
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-1 text-[12px] leading-[1.55] tracking-[-0.15px] text-pretty text-white/75 max-[600px]:text-[11px]">
                  {project.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </OmbraGallery>
  );
}
