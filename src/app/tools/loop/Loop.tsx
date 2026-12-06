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
import {
  FPS_PRESETS,
  fmt,
  formatDuration,
  isWhole,
  num,
} from "@/components/Tools/format";

type Row = { id: number; label: string; value: string };

const bgcd = (a: bigint, b: bigint): bigint =>
  b === BigInt(0) ? (a < BigInt(0) ? -a : a) : bgcd(b, a % b);

/** Cycle length (up to 4 decimals) as an exact fraction. */
function toFraction(x: number): [bigint, bigint] {
  const scale = BigInt(10000);
  const n = BigInt(Math.round(x * 10000));
  const g = bgcd(n, scale);
  return [n / g, scale / g];
}

/** Shortest whole-frame length every cycle repeats into exactly. */
function loopLength(cycles: number[]): number {
  let num = BigInt(1);
  let den = BigInt(1); // start from 1 frame so the result is whole frames
  for (const c of cycles) {
    const [n, d] = toFraction(c);
    num = (num / bgcd(num, n)) * n;
    den = bgcd(den, d);
  }
  return Number(num) / Number(den);
}

let nextId = 3;

export default function Loop() {
  const [rows, setRows] = useState<Row[]>([
    { id: 1, label: "Rotation", value: "48" },
    { id: 2, label: "Bounce", value: "36" },
  ]);
  const [fps, setFps] = useState("24");
  const [bpm, setBpm] = useState("");
  const [beats, setBeats] = useState("4");
  const [target, setTarget] = useState("");

  const update = (id: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const addRow = (label = "", value = "") =>
    setRows((rs) => [...rs, { id: nextId++, label, value }]);
  const removeRow = (id: number) =>
    setRows((rs) => rs.filter((r) => r.id !== id));

  const F = num(fps);
  const parsed = rows.map((r) => ({ ...r, n: num(r.value) }));
  const badRows = parsed.filter(
    (r) => r.value.trim() && (r.n === null || r.n <= 0)
  );
  const cycles = parsed.filter((r) => r.n !== null && r.n > 0);

  let error = "";
  if (badRows.length) error = "Cycle lengths need to be numbers above 0.";
  else if (fps && (F === null || F <= 0))
    error = "Frame rate needs to be more than 0.";

  const L =
    !error && cycles.length ? loopLength(cycles.map((c) => c.n!)) : null;
  const tooLong = L !== null && F ? L / F > 120 : false;

  const B = num(bpm);
  const framesPerBar =
    B && B > 0 && F
      ? ((F * 60) / B) * Math.max(1, Math.floor(num(beats) ?? 4))
      : null;

  const T = num(target);

  return (
    <ToolShell
      title="Seamless Loop Finder"
      subtitle="Several things cycling at different speeds? Find the shortest loop where they all line up again."
    >
      <div className="flex flex-col gap-2">
        {rows.map((r, i) => (
          <div
            key={r.id}
            className="grid grid-cols-[1fr_7rem_auto] items-end gap-2 sm:grid-cols-[1fr_10rem_auto]"
          >
            <Field
              accent="violet"
              label={i === 0 ? "What cycles" : ""}
              value={r.label}
              onChange={(v) => update(r.id, { label: v })}
              placeholder="e.g. Wheel spin"
              inputMode="text"
            />
            <Field
              accent="violet"
              label={i === 0 ? "Cycle length" : ""}
              value={r.value}
              onChange={(v) => update(r.id, { value: v })}
              placeholder="48"
              suffix="f"
              invalid={!!r.value.trim() && (num(r.value) ?? 0) <= 0}
            />
            <button
              type="button"
              onClick={() => removeRow(r.id)}
              disabled={rows.length <= 1}
              title="Remove"
              className="btn-ghost btn mb-0.5 px-3 text-stone-500 hover:text-rose-400 disabled:opacity-20"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => addRow()}
        className="btn-sm btn mt-3 rounded-lg border-2 border-violet-800 bg-violet-950 text-violet-300 hover:bg-violet-900"
      >
        + Add cycle
      </button>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <Field
            accent="violet"
            label="Frame rate"
            value={fps}
            onChange={setFps}
            suffix="fps"
          />
          <Chips
            accent="violet"
            value={fps}
            onPick={setFps}
            options={FPS_PRESETS.map((v) => ({ label: v, value: v }))}
          />
        </div>
        <div className="rounded-lg border-2 border-stone-700 bg-stone-900/40 p-3">
          <p className="mb-1 text-sm font-semibold text-stone-300">
            Looping to music?
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Field
              accent="violet"
              label="Tempo"
              value={bpm}
              onChange={setBpm}
              suffix="BPM"
              placeholder="120"
            />
            <Field
              accent="violet"
              label="Beats / bar"
              value={beats}
              onChange={setBeats}
              inputMode="numeric"
            />
          </div>
          <button
            type="button"
            disabled={!framesPerBar}
            onClick={() =>
              framesPerBar &&
              addRow(
                `1 bar @ ${fmt(B!, 2)} BPM`,
                String(Number(framesPerBar.toFixed(4)))
              )
            }
            className="btn-xs btn mt-2 rounded-md border-2 border-violet-800 bg-violet-950 text-violet-300 hover:bg-violet-900"
          >
            Add one bar{framesPerBar ? ` (${fmt(framesPerBar, 2)} f)` : ""} as a
            cycle
          </button>
        </div>
      </div>

      {error && <Message>{error}</Message>}

      {L !== null && (
        <>
          <Results>
            <Stat
              big
              accent="violet"
              label="Loop length"
              value={`${fmt(L, 0)} frames`}
              sub={
                F
                  ? `${formatDuration(L / F)} at ${fmt(
                      F,
                      3
                    )} fps · frames 1 – ${fmt(L, 0)}`
                  : undefined
              }
            />
            {cycles.map((c) => (
              <Stat
                key={c.id}
                accent="violet"
                label={c.label || `${fmt(c.n!, 2)} f cycle`}
                value={`× ${fmt(L / c.n!, 2)}`}
                sub={`repeats in the loop`}
              />
            ))}
          </Results>
          {tooLong && (
            <Message tone="info">
              That loop is long. Use Fit to a length below to nudge each cycle
              so they line up sooner.
            </Message>
          )}
        </>
      )}

      <div className="mt-8 rounded-lg border-2 border-stone-700 bg-stone-900/40 p-4">
        <h2 className="text-lg font-semibold text-stone-300">
          Fit to a length
        </h2>
        <p className="mb-3 text-sm text-stone-500">
          Pick the loop length you want, and get the nearest cycle lengths that
          divide into it evenly.
        </p>
        <div className="max-w-xs">
          <Field
            accent="violet"
            label="Loop length"
            value={target}
            onChange={setTarget}
            suffix="frames"
            placeholder="240"
            inputMode="numeric"
          />
          <Chips
            accent="violet"
            value={target}
            onPick={setTarget}
            options={["120", "144", "240", "360", "480"].map((v) => ({
              label: v,
              value: v,
            }))}
          />
        </div>
        {T !== null && T > 0 && cycles.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            {cycles.map((c) => {
              const k = Math.max(1, Math.round(T / c.n!));
              const exact = T / k;
              // nearest whole-frame option among divisors of T
              let best = k;
              if (!isWhole(exact) && isWhole(T)) {
                for (let d = 0; d < T; d++) {
                  const cands = [k - d, k + d].filter(
                    (x) => x >= 1 && isWhole(T / x)
                  );
                  if (cands.length) {
                    best = cands.sort(
                      (a, b) => Math.abs(T / a - c.n!) - Math.abs(T / b - c.n!)
                    )[0];
                    break;
                  }
                }
              }
              return (
                <div
                  key={c.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-md border border-stone-700 px-3 py-2 text-sm"
                >
                  <span className="text-stone-300">
                    {c.label || "Cycle"}{" "}
                    <span className="text-stone-500">({fmt(c.n!, 2)} f)</span>
                  </span>
                  <span className="text-stone-400">
                    use{" "}
                    <span className="font-semibold text-violet-300">
                      {fmt(exact, 3)} f
                    </span>{" "}
                    (× {k})
                    {best !== k && (
                      <>
                        {" "}
                        or whole-frame{" "}
                        <span className="font-semibold text-violet-300">
                          {fmt(T / best, 0)} f
                        </span>{" "}
                        (× {best})
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ToolShell>
  );
}
