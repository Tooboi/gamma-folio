// "toob" / "toob studio" drawn as tubes (each letter is a rounded tube with a black outline, like
// Gamma's tube art), for Toob Studio links. Put it inside an element with the `group` class: hovering
// that element blooms echo outlines around the letters with colour flowing through them (styles in
// globals.css). Size it with font-size: it is 1.65em tall.

// centre lines of the tube letters: baseline y=40, x-height y=20, top of t/b/d y=8
const GLYPHS: Record<string, { w: number; d: (x: number) => string }> = {
  t: { w: 12, d: (x) => `M${x + 4} 9V33Q${x + 4} 40 ${x + 11} 40M${x - 1} 20H${x + 11}` },
  o: { w: 20, d: (x) => `M${x + 20} 30A10 10 0 1 1 ${x} 30A10 10 0 1 1 ${x + 20} 30Z` },
  b: { w: 20, d: (x) => `M${x} 8V30A10 10 0 1 0 ${x + 20} 30A10 10 0 1 0 ${x} 30` },
  d: { w: 20, d: (x) => `M${x + 20} 8V40M${x + 20} 30A10 10 0 1 0 ${x} 30A10 10 0 1 0 ${x + 20} 30` },
  s: {
    w: 17,
    d: (x) =>
      `M${x + 16} 23.5C${x + 13} 19 ${x + 2} 19 ${x + 2} 25C${x + 2} 31 ${x + 16} 28.5 ${x + 16} 35C${x + 16} 41.5 ${x + 3} 42 ${x + 1} 36.5`,
  },
  u: { w: 20, d: (x) => `M${x} 20V30A10 10 0 0 0 ${x + 20} 30M${x + 20} 20V40` },
  i: { w: 0, d: (x) => `M${x} 21V40M${x} 11.5h0.01` },
  " ": { w: 4, d: () => "" },
};
const GAP = 11; // between letters
const PAD = 19; // room around the word for the echo rings
const VB_TOP = -10;
const VB_H = 68;

function tubePath(word: string) {
  let x = 0;
  let d = "";
  for (const ch of word) {
    const g = GLYPHS[ch];
    d += g.d(x);
    x += g.w + GAP;
  }
  return { d, w: x - GAP };
}

// back to front: outer black edge, teal ring, black edge, amber ring, tube outline, tube
const LAYERS = ["t-k2", "t-e2", "t-k1", "t-e1", "t-ol", "t-body"];

export default function ToobLogo({
  className = "",
  full = false,
}: {
  className?: string;
  full?: boolean;
}) {
  const { d, w } = tubePath(full ? "toob studio" : "toob");
  const vbW = w + 2 * PAD;
  return (
    <svg
      className={`toob-logo ${className}`}
      viewBox={`${-PAD} ${VB_TOP} ${vbW} ${VB_H}`}
      style={{ height: "1.65em", width: `${((1.65 * vbW) / VB_H).toFixed(3)}em` }}
      aria-hidden="true"
    >
      <defs>
        {/* stripes of colour that keep flowing around the rings, like liquid through a tube */}
        <linearGradient id="toob-flow-a" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="16" y2="10" spreadMethod="repeat">
          <stop offset="0" stopColor="#da9e59" />
          <stop offset="0.5" stopColor="#e17d76" />
          <stop offset="1" stopColor="#da9e59" />
          <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="16 10" dur="0.9s" repeatCount="indefinite" />
        </linearGradient>
        <linearGradient id="toob-flow-b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="22" y2="-12" spreadMethod="repeat">
          <stop offset="0" stopColor="#2dd4bf" />
          <stop offset="0.5" stopColor="#0d9488" />
          <stop offset="1" stopColor="#2dd4bf" />
          <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="-22 12" dur="1.2s" repeatCount="indefinite" />
        </linearGradient>
      </defs>
      {LAYERS.map((c) => (
        <path key={c} className={c} d={d} />
      ))}
    </svg>
  );
}
