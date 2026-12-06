/** Parses a number from a text field; empty or invalid gives null. */
export function num(value: string): number | null {
  if (value.trim() === "") return null;
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

export function fmt(n: number, maxDecimals = 2) {
  return n.toLocaleString("en-US", { maximumFractionDigits: maxDecimals });
}

export const isWhole = (n: number) => Math.abs(n - Math.round(n)) < 1e-6;

/** 8274.4 -> "2h 17m 54s"; under a minute keeps decimals: "12.5s". */
export function formatDuration(totalSeconds: number) {
  if (!Number.isFinite(totalSeconds)) return "—";
  const s = Math.max(0, totalSeconds);
  if (s < 60) return `${fmt(s, 2)}s`;
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  const parts: string[] = [];
  if (d) parts.push(`${d}d`);
  if (h || d) parts.push(`${h}h`);
  parts.push(`${d || h ? String(m).padStart(2, "0") : m}m`);
  parts.push(`${String(sec).padStart(d || h || m ? 2 : 1, "0")}s`);
  return parts.join(" ");
}

/**
 * Reads times typed the way people actually type them:
 * "45", "45.5", "1:30", "1:02:03", "2m 30s", "1h5m", "90 sec".
 * Returns seconds, or null if it can't be read.
 */
export function parseTime(input: string): number | null {
  const t = input.trim().toLowerCase();
  if (!t) return null;
  if (/^\d+(\.\d+)?$/.test(t)) return parseFloat(t);
  if (/^\d+(:\d{1,2}(\.\d+)?){1,2}$/.test(t)) {
    return t
      .split(":")
      .map(parseFloat)
      .reduce((acc, part) => acc * 60 + part, 0);
  }
  const re =
    /(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)/g;
  let total = 0;
  let consumed = "";
  let match: RegExpExecArray | null;
  while ((match = re.exec(t))) {
    const value = parseFloat(match[1]);
    const unit = match[2][0];
    total += unit === "h" ? value * 3600 : unit === "m" ? value * 60 : value;
    consumed += match[0];
  }
  if (!consumed || t.replace(/\s+/g, "") !== consumed.replace(/\s+/g, "")) {
    return null;
  }
  return total;
}

/** Non-drop-frame timecode HH:MM:SS:FF. */
export function timecode(frames: number, fps: number) {
  const base = Math.round(fps);
  const f = Math.max(0, Math.round(frames));
  const pad = (n: number) => String(n).padStart(2, "0");
  const totalSec = Math.floor(f / base);
  return [
    pad(Math.floor(totalSec / 3600)),
    pad(Math.floor(totalSec / 60) % 60),
    pad(totalSec % 60),
    pad(f % base),
  ].join(":");
}

export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export const FPS_PRESETS = ["23.976", "24", "25", "29.97", "30", "50", "60"];
