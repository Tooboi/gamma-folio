import { ReactNode } from "react";
import { Accent } from "./accents";

export type ToolInfo = {
  slug: string;
  title: string;
  blurb: string;
  accent: Accent;
  icon: ReactNode; // inner SVG paths, 24×24 viewBox
  /** a standalone app in /public (opened with a plain link instead of /tools/<slug>) */
  href?: string;
  /** only show the card on iPad-size screens and up (iPad mini is 744px wide) */
  ipadUp?: boolean;
};

/** Add a tool here and create src/app/tools/<slug>/page.tsx — the index updates itself.
 *  For a standalone app, put it in /public/<slug>/index.html, add a rewrite in next.config.js and set href. */
export const TOOLS: ToolInfo[] = [
  {
    slug: "remaining",
    title: "Time Remaining",
    blurb: "How much longer will my render take",
    accent: "emerald",
    icon: (
      <>
        <path d="M10 2h4" />
        <path d="M12 14v-4" />
        <path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" />
        <path d="M9 17H4v5" />
      </>
    ),
  },
  {
    slug: "duration",
    title: "Animation Duration",
    blurb: "Frames ↔ running time & timecode",
    accent: "teal",
    icon: (
      <>
        <line x1="10" x2="14" y1="2" y2="2" />
        <line x1="12" x2="15" y1="14" y2="11" />
        <circle cx="12" cy="14" r="8" />
      </>
    ),
  },
  {
    slug: "bpm",
    title: "BPM to Frames",
    blurb: "Frames per beat, bar & beat markers",
    accent: "cyan",
    icon: (
      <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
    ),
  },
  {
    slug: "ratio",
    title: "Ratio Calculator",
    blurb: "A : B = C : D — scale resolutions",
    accent: "sky",
    icon: (
      <>
        <path d="M16 12h6" />
        <path d="M8 12H2" />
        <path d="M12 2v2" />
        <path d="M12 8v2" />
        <path d="M12 14v2" />
        <path d="M12 20v2" />
        <path d="m19 15 3-3-3-3" />
        <path d="m5 9-3 3 3 3" />
      </>
    ),
  },
  {
    slug: "color",
    title: "Color Converter",
    blurb: "Hex ↔ RGB ↔ linear ↔ HSV, Kelvin",
    accent: "blue",
    icon: (
      <>
        <circle cx="13.5" cy="6.5" r=".5" />
        <circle cx="17.5" cy="10.5" r=".5" />
        <circle cx="8.5" cy="7.5" r=".5" />
        <circle cx="6.5" cy="12.5" r=".5" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </>
    ),
  },
  {
    slug: "lens",
    title: "Lens & FOV",
    blurb: "Focal length ↔ field of view",
    accent: "indigo",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m14.31 8 5.74 9.94" />
        <path d="M9.69 8h11.48" />
        <path d="m7.38 12 5.74-9.94" />
        <path d="M9.69 16 3.95 6.06" />
        <path d="M14.31 16H2.83" />
        <path d="m16.62 12-5.74 9.94" />
      </>
    ),
  },
  {
    slug: "loop",
    title: "Loop Finder",
    blurb: "When do my cycles line up again",
    accent: "violet",
    icon: (
      <>
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </>
    ),
  },
  {
    slug: "texel",
    title: "Texel Density",
    blurb: "Pixels per meter & texture size",
    accent: "purple",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
      </>
    ),
  },
  {
    slug: "timecode",
    title: "Timecode",
    blurb: "Add, subtract & convert timecode",
    accent: "fuchsia",
    icon: (
      <>
        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
        <path d="m6.2 5.3 3.1 3.9" />
        <path d="m12.4 3.4 3.1 4" />
        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      </>
    ),
  },
  {
    slug: "toob-studio",
    title: "Toob Studio",
    blurb: "Draw outlined tube art: knots, echo lines & weaves",
    accent: "rose",
    href: "/toob-studio",
    ipadUp: true,
    icon: (
      <>
        <path d="M2 17h5c3.5 0 6-2.5 6-6a3 3 0 1 0-6 0c0 3.5 2.5 6 6 6h9" />
      </>
    ),
  },
  {
    slug: "whisker-walk",
    title: "Whisker Walk",
    blurb: "Spot & map the neighborhood cats",
    accent: "amber",
    href: "/whisker-walk",
    icon: (
      <>
        <path d="M4 3l4 5.2a8 8 0 0 1 8 0L20 3v10a8 8 0 0 1-16 0z" />
        <path d="M9 13h.01M15 13h.01" />
      </>
    ),
  },
];
