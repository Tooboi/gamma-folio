// Full class strings so Tailwind can see them.
export type Accent =
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "rose"
  | "amber";

export const ACCENTS: Record<
  Accent,
  {
    input: string;
    text: string;
    chip: string;
    chipActive: string;
    bar: string;
    card: string;
    cardIcon: string;
    cardTitle: string;
    cardBlurb: string;
    placeholder: string;
  }
> = {
  emerald: {
    input: "border-emerald-700 bg-emerald-950/20 focus:border-emerald-500",
    text: "text-emerald-400",
    chip: "border-emerald-800 text-emerald-500 hover:border-emerald-500",
    chipActive: "border-emerald-500 bg-emerald-900/60 text-emerald-200",
    bar: "bg-emerald-500",
    card: "border-emerald-800 bg-emerald-950 hover:bg-emerald-900",
    cardIcon: "stroke-emerald-500",
    cardTitle: "text-emerald-300 group-hover:text-emerald-200",
    cardBlurb: "text-emerald-500",
    placeholder: "placeholder:text-emerald-400",
  },
  teal: {
    input: "border-teal-700 bg-teal-950/20 focus:border-teal-500",
    text: "text-teal-400",
    chip: "border-teal-800 text-teal-500 hover:border-teal-500",
    chipActive: "border-teal-500 bg-teal-900/60 text-teal-200",
    bar: "bg-teal-500",
    card: "border-teal-800 bg-teal-950 hover:bg-teal-900",
    cardIcon: "stroke-teal-500",
    cardTitle: "text-teal-300 group-hover:text-teal-200",
    cardBlurb: "text-teal-500",
    placeholder: "placeholder:text-teal-400",
  },
  cyan: {
    input: "border-cyan-700 bg-cyan-950/20 focus:border-cyan-500",
    text: "text-cyan-400",
    chip: "border-cyan-800 text-cyan-500 hover:border-cyan-500",
    chipActive: "border-cyan-500 bg-cyan-900/60 text-cyan-200",
    bar: "bg-cyan-500",
    card: "border-cyan-800 bg-cyan-950 hover:bg-cyan-900",
    cardIcon: "stroke-cyan-500",
    cardTitle: "text-cyan-300 group-hover:text-cyan-200",
    cardBlurb: "text-cyan-500",
    placeholder: "placeholder:text-cyan-400",
  },
  sky: {
    input: "border-sky-700 bg-sky-950/20 focus:border-sky-500",
    text: "text-sky-400",
    chip: "border-sky-800 text-sky-500 hover:border-sky-500",
    chipActive: "border-sky-500 bg-sky-900/60 text-sky-200",
    bar: "bg-sky-500",
    card: "border-sky-800 bg-sky-950 hover:bg-sky-900",
    cardIcon: "stroke-sky-500",
    cardTitle: "text-sky-300 group-hover:text-sky-200",
    cardBlurb: "text-sky-500",
    placeholder: "placeholder:text-sky-400",
  },
  blue: {
    input: "border-blue-700 bg-blue-950/20 focus:border-blue-500",
    text: "text-blue-400",
    chip: "border-blue-800 text-blue-500 hover:border-blue-500",
    chipActive: "border-blue-500 bg-blue-900/60 text-blue-200",
    bar: "bg-blue-500",
    card: "border-blue-800 bg-blue-950 hover:bg-blue-900",
    cardIcon: "stroke-blue-500",
    cardTitle: "text-blue-300 group-hover:text-blue-200",
    cardBlurb: "text-blue-500",
    placeholder: "placeholder:text-blue-400",
  },
  indigo: {
    input: "border-indigo-700 bg-indigo-950/20 focus:border-indigo-500",
    text: "text-indigo-400",
    chip: "border-indigo-800 text-indigo-500 hover:border-indigo-500",
    chipActive: "border-indigo-500 bg-indigo-900/60 text-indigo-200",
    bar: "bg-indigo-500",
    card: "border-indigo-800 bg-indigo-950 hover:bg-indigo-900",
    cardIcon: "stroke-indigo-500",
    cardTitle: "text-indigo-300 group-hover:text-indigo-200",
    cardBlurb: "text-indigo-500",
    placeholder: "placeholder:text-indigo-400",
  },
  violet: {
    input: "border-violet-700 bg-violet-950/20 focus:border-violet-500",
    text: "text-violet-400",
    chip: "border-violet-800 text-violet-500 hover:border-violet-500",
    chipActive: "border-violet-500 bg-violet-900/60 text-violet-200",
    bar: "bg-violet-500",
    card: "border-violet-800 bg-violet-950 hover:bg-violet-900",
    cardIcon: "stroke-violet-500",
    cardTitle: "text-violet-300 group-hover:text-violet-200",
    cardBlurb: "text-violet-500",
    placeholder: "placeholder:text-violet-400",
  },
  purple: {
    input: "border-purple-700 bg-purple-950/20 focus:border-purple-500",
    text: "text-purple-400",
    chip: "border-purple-800 text-purple-500 hover:border-purple-500",
    chipActive: "border-purple-500 bg-purple-900/60 text-purple-200",
    bar: "bg-purple-500",
    card: "border-purple-800 bg-purple-950 hover:bg-purple-900",
    cardIcon: "stroke-purple-500",
    cardTitle: "text-purple-300 group-hover:text-purple-200",
    cardBlurb: "text-purple-500",
    placeholder: "placeholder:text-purple-400",
  },
  fuchsia: {
    input: "border-fuchsia-700 bg-fuchsia-950/20 focus:border-fuchsia-500",
    text: "text-fuchsia-400",
    chip: "border-fuchsia-800 text-fuchsia-500 hover:border-fuchsia-500",
    chipActive: "border-fuchsia-500 bg-fuchsia-900/60 text-fuchsia-200",
    bar: "bg-fuchsia-500",
    card: "border-fuchsia-800 bg-fuchsia-950 hover:bg-fuchsia-900",
    cardIcon: "stroke-fuchsia-500",
    cardTitle: "text-fuchsia-300 group-hover:text-fuchsia-200",
    cardBlurb: "text-fuchsia-500",
    placeholder: "placeholder:text-fuchsia-400",
  },
  rose: {
    input: "border-rose-700 bg-rose-950/20 focus:border-rose-500",
    text: "text-rose-400",
    chip: "border-rose-800 text-rose-500 hover:border-rose-500",
    chipActive: "border-rose-500 bg-rose-900/60 text-rose-200",
    bar: "bg-rose-500",
    card: "border-rose-800 bg-rose-950 hover:bg-rose-900",
    cardIcon: "stroke-rose-500",
    cardTitle: "text-rose-300 group-hover:text-rose-200",
    cardBlurb: "text-rose-500",
    placeholder: "placeholder:text-rose-400",
  },
  amber: {
    input: "border-amber-700 bg-amber-950/20 focus:border-amber-500",
    text: "text-amber-400",
    chip: "border-amber-800 text-amber-500 hover:border-amber-500",
    chipActive: "border-amber-500 bg-amber-900/60 text-amber-200",
    bar: "bg-amber-500",
    card: "border-amber-800 bg-amber-950 hover:bg-amber-900",
    cardIcon: "stroke-amber-500",
    cardTitle: "text-amber-300 group-hover:text-amber-200",
    cardBlurb: "text-amber-500",
    placeholder: "placeholder:text-amber-400",
  },
};
