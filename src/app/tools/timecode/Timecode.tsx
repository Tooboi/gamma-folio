"use client";

import { useState } from "react";
import ToolShell from "@/components/Tools/ToolShell";
import {
  Chips,
  CopyButton,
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
  parseTime,
  timecode,
} from "@/components/Tools/format";

type Row = { id: number; op: 1 | -1; value: string };

/**
 * Frames from "01:00:10:12", "10:12" (SS:FF), "MM:SS:FF", a frame count ("240"),
 * or a time ("10s", "1m 30s").
 */
function toFrames(input: string, fps: number): number | null {
  const t = input.trim();
  if (!t) return null;
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  if (/^\d+([:;.]\d+){1,3}$/.test(t)) {
    const base = Math.round(fps);
    const parts = t.split(/[:;.]/).map(Number);
    while (parts.length < 4) parts.unshift(0);
    const [hh, mm, ss, ff] = parts;
    if (ff >= base || ss >= 60 || mm >= 60) return null;
    return ((hh * 60 + mm) * 60 + ss) * base + ff;
  }
  const secs = parseTime(t);
  return secs === null ? null : Math.round(secs * fps);
}

const signed = (frames: number, fps: number) =>
  (frames < 0 ? "−" : "") + timecode(Math.abs(frames), fps);

let nextId = 3;

export default function Timecode() {
  const [fps, setFps] = useState("24");
  const [rows, setRows] = useState<Row[]>([
    { id: 1, op: 1, value: "" },
    { id: 2, op: 1, value: "" },
  ]);
  const [convertFps, setConvertFps] = useState("30");

  const F = num(fps);
  const fpsOk = F !== null && F > 0;
  const update = (id: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const parsed = rows.map((r) => ({
    ...r,
    frames: fpsOk ? toFrames(r.value, F!) : null,
  }));
  const bad = parsed.filter((r) => r.value.trim() && r.frames === null);
  const filled = parsed.filter((r) => r.frames !== null);
  const total = filled.reduce((sum, r) => sum + r.op * r.frames!, 0);

  let error = "";
  if (fps && !fpsOk) error = "Frame rate needs to be more than 0.";
  else if (bad.length)
    error = `Couldn't read "${
      bad[0].value
    }". Use HH:MM:SS:FF, a frame count like 240, or a time like 1m 30s. Frames must be under ${Math.round(
      F!
    )}.`;

  const C = num(convertFps);
  const converted = C && C > 0 && fpsOk ? (total / F!) * C : null;
  const isNtsc = fpsOk && !isWhole(F!);
  const ready = !error && fpsOk && filled.length > 0;

  return (
    <ToolShell
      title="Timecode Calculator"
      subtitle="Add and subtract timecodes, frame counts and times, then convert between frame rates."
    >
      <div className="max-w-sm">
        <Field
          accent="fuchsia"
          label="Frame rate"
          value={fps}
          onChange={setFps}
          suffix="fps"
        />
        <Chips
          accent="fuchsia"
          value={fps}
          onPick={setFps}
          options={FPS_PRESETS.map((v) => ({ label: v, value: v }))}
        />
      </div>

      <div className="mt-6 flex flex-col gap-2">
        {rows.map((r, i) => (
          <div
            key={r.id}
            className="grid grid-cols-[3rem_1fr_auto] items-end gap-2"
          >
            <button
              type="button"
              disabled={i === 0}
              onClick={() => update(r.id, { op: r.op === 1 ? -1 : 1 })}
              title="Switch between add and subtract"
              className={`btn mb-0.5 rounded-lg border-2 text-xl ${
                i === 0
                  ? "border-transparent bg-transparent text-stone-600"
                  : r.op === 1
                  ? "border-fuchsia-800 bg-fuchsia-950 text-fuchsia-300"
                  : "border-rose-800 bg-rose-950 text-rose-300"
              }`}
            >
              {i === 0 ? "" : r.op === 1 ? "+" : "−"}
            </button>
            <Field
              accent="fuchsia"
              label={i === 0 ? "Timecode, frames or time" : ""}
              hint={i === 0 ? "01:00:10:12 · 240 · 1m 30s" : undefined}
              value={r.value}
              onChange={(v) => update(r.id, { value: v })}
              placeholder={i === 0 ? "00:01:00:00" : "00:00:12:06"}
              inputMode="text"
              invalid={
                !!r.value.trim() && fpsOk && toFrames(r.value, F!) === null
              }
            />
            <button
              type="button"
              onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
              disabled={rows.length <= 1}
              title="Remove"
              className="btn-ghost btn mb-0.5 px-3 text-stone-500 hover:text-rose-400 disabled:opacity-20"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() =>
            setRows((rs) => [...rs, { id: nextId++, op: 1, value: "" }])
          }
          className="btn-sm btn rounded-lg border-2 border-fuchsia-800 bg-fuchsia-950 text-fuchsia-300 hover:bg-fuchsia-900"
        >
          + Add
        </button>
        <button
          type="button"
          onClick={() =>
            setRows((rs) => [...rs, { id: nextId++, op: -1, value: "" }])
          }
          className="btn-sm btn rounded-lg border-2 border-rose-800 bg-rose-950 text-rose-300 hover:bg-rose-900"
        >
          − Subtract
        </button>
        <button
          type="button"
          onClick={() =>
            setRows([
              { id: nextId++, op: 1, value: "" },
              { id: nextId++, op: 1, value: "" },
            ])
          }
          className="btn-sm btn rounded-lg border-2 border-stone-600 bg-stone-700 text-stone-300 hover:bg-stone-600"
        >
          Clear
        </button>
      </div>

      {error && <Message>{error}</Message>}

      {ready && (
        <>
          <Results>
            <Stat
              big
              accent="fuchsia"
              label={`Result${isNtsc ? " (non-drop)" : ""}`}
              value={
                <span className="flex flex-wrap items-center gap-3">
                  {signed(total, F!)}
                  <CopyButton text={signed(total, F!)} />
                </span>
              }
              sub={`${fmt(total, 0)} frames`}
            />
            <Stat
              accent="fuchsia"
              label="Real running time"
              value={formatDuration(Math.abs(total) / F!)}
              sub={`${fmt(Math.abs(total) / F!, 3)} seconds`}
            />
          </Results>

          <div className="mt-6 rounded-lg border-2 border-stone-700 bg-stone-900/40 p-4">
            <h2 className="text-lg font-semibold text-stone-300">
              Same length at another frame rate
            </h2>
            <div className="mt-2 max-w-sm">
              <Field
                accent="fuchsia"
                label="Convert to"
                value={convertFps}
                onChange={setConvertFps}
                suffix="fps"
              />
              <Chips
                accent="fuchsia"
                value={convertFps}
                onPick={setConvertFps}
                options={FPS_PRESETS.map((v) => ({ label: v, value: v }))}
              />
            </div>
            {converted !== null && (
              <Results>
                <Stat
                  accent="fuchsia"
                  label={`At ${fmt(C!, 3)} fps`}
                  value={signed(Math.round(converted), C!)}
                  sub={`${fmt(Math.round(converted), 0)} frames${
                    isWhole(converted) ? "" : ` (exactly ${fmt(converted, 2)})`
                  }`}
                />
              </Results>
            )}
          </div>
        </>
      )}

      {isNtsc && (
        <Message tone="info">
          Timecode here is non-drop-frame, so at {fmt(F!, 3)} fps it runs
          slightly behind the clock. The real running time above is exact.
        </Message>
      )}
    </ToolShell>
  );
}
