"use client";

import { useState } from "react";
import ToolShell from "@/components/Tools/ToolShell";
import {
  Chips,
  Field,
  Message,
  Results,
  Stat,
} from "@/components/Tools/fields";
import { fmt, gcd, isWhole, num } from "@/components/Tools/format";

type Key = "A" | "B" | "C" | "D";

const RATIOS = [
  ["16:9", "16", "9"],
  ["9:16", "9", "16"],
  ["4:3", "4", "3"],
  ["1:1", "1", "1"],
  ["4:5", "4", "5"],
  ["21:9", "21", "9"],
  ["2.39:1", "2.39", "1"],
  ["1.85:1", "1.85", "1"],
];
const RESOLUTIONS = [
  ["1080p", "1920", "1080"],
  ["4K UHD", "3840", "2160"],
  ["1440p", "2560", "1440"],
  ["720p", "1280", "720"],
  ["Vertical 1080", "1080", "1920"],
  ["Insta 4:5", "1080", "1350"],
  ["DCI 2K", "2048", "1080"],
];

function simplify(a: number, b: number) {
  if (!isWhole(a) || !isWhole(b) || a <= 0 || b <= 0) return null;
  const g = gcd(Math.round(a), Math.round(b));
  return `${Math.round(a) / g}:${Math.round(b) / g}`;
}

export default function Ratio() {
  const [vals, setVals] = useState<Record<Key, string>>({
    A: "",
    B: "",
    C: "",
    D: "",
  });
  const set = (k: Key) => (v: string) => setVals((p) => ({ ...p, [k]: v }));

  const n = { A: num(vals.A), B: num(vals.B), C: num(vals.C), D: num(vals.D) };
  const keys: Key[] = ["A", "B", "C", "D"];
  const blanks = keys.filter((k) => vals[k].trim() === "");
  const invalid = keys.filter((k) => vals[k].trim() !== "" && n[k] === null);

  let error = "";
  let solvedKey: Key | null = null;
  let solved: number | null = null;

  if (invalid.length)
    error = `${invalid.join(", ")} ${
      invalid.length > 1 ? "aren't" : "isn't"
    } a number.`;
  else if (blanks.length === 1) {
    solvedKey = blanks[0];
    const { A, B, C, D } = n;
    const divisor = { A: D, B: C, C: B, D: A }[solvedKey];
    if (divisor === 0) error = "Can't divide by zero. Change the 0.";
    else
      solved = {
        A: (B! * C!) / D!,
        B: (A! * D!) / C!,
        C: (A! * D!) / B!,
        D: (B! * C!) / A!,
      }[solvedKey];
  }

  const full = {
    ...n,
    ...(solvedKey && solved !== null ? { [solvedKey]: solved } : {}),
  } as Record<Key, number | null>;
  const allFilled = blanks.length === 0 && !invalid.length;
  const isEqual =
    allFilled && n.B && n.D ? Math.abs(n.A! / n.B - n.C! / n.D) < 1e-9 : null;

  const leftRatio = full.A && full.B ? full.A / full.B : null;
  const evenHint =
    solved !== null && Math.round(solved) % 2 !== 0 && solved > 2
      ? `Video encoders like even sizes: nearest even is ${fmt(
          Math.round(solved / 2) * 2,
          0
        )}.`
      : "";

  const pick = (pair: "AB" | "CD") => (value: string) => {
    const [a, b] = value.split(":");
    setVals((p) =>
      pair === "AB" ? { ...p, A: a, B: b } : { ...p, C: a, D: b }
    );
  };
  const chipOptions = (list: string[][]) =>
    list.map(([label, a, b]) => ({ label, value: `${a}:${b}` }));

  const field = (k: Key, label: string) => (
    <Field
      accent="sky"
      label={label}
      value={vals[k]}
      onChange={set(k)}
      invalid={invalid.includes(k)}
      highlight={solvedKey === k && solved !== null}
      placeholder={solvedKey === k && solved !== null ? fmt(solved, 3) : "?"}
    />
  );

  return (
    <ToolShell
      title="Ratio Calculator"
      subtitle="A : B = C : D. Fill in any three and the empty one is solved. Handy for scaling resolutions."
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
        <div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            {field("A", "A · width")}
            <span className="pb-3 text-xl font-black text-stone-500">:</span>
            {field("B", "B · height")}
          </div>
          <Chips
            accent="sky"
            value={`${vals.A}:${vals.B}`}
            onPick={pick("AB")}
            options={chipOptions(RATIOS)}
          />
          <Chips
            accent="sky"
            value={`${vals.A}:${vals.B}`}
            onPick={pick("AB")}
            options={chipOptions(RESOLUTIONS)}
          />
        </div>
        <span className="hidden pt-9 text-center text-xl font-black text-stone-500 sm:block">
          =
        </span>
        <div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            {field("C", "C · width")}
            <span className="pb-3 text-xl font-black text-stone-500">:</span>
            {field("D", "D · height")}
          </div>
          <Chips
            accent="sky"
            value={`${vals.C}:${vals.D}`}
            onPick={pick("CD")}
            options={chipOptions(RESOLUTIONS)}
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => setVals((p) => ({ A: p.C, B: p.D, C: p.A, D: p.B }))}
          className="btn-sm btn rounded-lg border-2 border-stone-600 bg-stone-700 text-stone-300 hover:bg-stone-600"
        >
          Swap sides
        </button>
        <button
          type="button"
          onClick={() => setVals({ A: "", B: "", C: "", D: "" })}
          className="btn-sm btn rounded-lg border-2 border-stone-600 bg-stone-700 text-stone-300 hover:bg-stone-600"
        >
          Clear
        </button>
      </div>

      {error && <Message>{error}</Message>}
      {!error &&
        blanks.length > 1 &&
        (vals.A || vals.B || vals.C || vals.D) && (
          <Message tone="info">
            Leave exactly one box empty and it will be filled in.
          </Message>
        )}

      {!error && solved !== null && solvedKey && (
        <Results>
          <Stat
            big
            accent="sky"
            label={`${solvedKey} =`}
            value={fmt(solved, 3)}
            sub={
              <>
                {fmt(full.A!, 3)} : {fmt(full.B!, 3)} = {fmt(full.C!, 3)} :{" "}
                {fmt(full.D!, 3)}
                {evenHint && (
                  <span className="block text-sky-300/80">{evenHint}</span>
                )}
              </>
            }
          />
          {leftRatio !== null && (
            <Stat
              accent="sky"
              label="Aspect ratio"
              value={simplify(full.A!, full.B!) ?? `${fmt(leftRatio, 3)}:1`}
              sub={`${fmt(leftRatio, 3)} : 1`}
            />
          )}
          {full.C !== null && full.A ? (
            <Stat
              accent="sky"
              label="Scale"
              value={`${fmt((full.C! / full.A!) * 100, 1)}%`}
              sub="C compared with A"
            />
          ) : null}
        </Results>
      )}

      {!error && isEqual !== null && (
        <Message tone={isEqual ? "info" : "error"}>
          {isEqual
            ? "These two ratios match."
            : `These don't match: ${fmt(n.A! / n.B!, 4)} vs ${fmt(
                n.C! / n.D!,
                4
              )}. Clear one box to solve it.`}
        </Message>
      )}
    </ToolShell>
  );
}
