"use client";

import { useEffect, useState } from "react";
import ToolShell from "@/components/Tools/ToolShell";
import { Field, Message, Results, Stat, Tabs } from "@/components/Tools/fields";
import { fmt, formatDuration, num, parseTime } from "@/components/Tools/format";

type Mode = "perFrame" | "elapsed";

function finishLabel(date: Date, now: Date) {
  const time = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
  const startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((startOfDay(date) - startOfDay(now)) / 86400000);
  if (days === 0) return `Today, ${time}`;
  if (days === 1) return `Tomorrow, ${time}`;
  if (days < 7)
    return `${date.toLocaleDateString([], { weekday: "long" })}, ${time}`;
  return `${date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  })}, ${time}`;
}

export default function Remaining() {
  const [mode, setMode] = useState<Mode>("perFrame");
  const [total, setTotal] = useState("");
  const [done, setDone] = useState("");
  const [perFrame, setPerFrame] = useState("");
  const [elapsed, setElapsed] = useState("");
  const [machines, setMachines] = useState("1");
  const [now, setNow] = useState<Date | null>(null);

  // Keep the finish time current while the page is open
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const T = num(total);
  const D = num(done) ?? 0;
  const M = Math.max(1, Math.floor(num(machines) ?? 1));
  const timeText = mode === "perFrame" ? perFrame : elapsed;
  const timeValue = parseTime(timeText);

  let error = "";
  if (T !== null && T <= 0) error = "Total frames needs to be more than 0.";
  else if (T !== null && D > T)
    error = "Rendered frames can't be more than the total.";
  else if (D < 0) error = "Rendered frames can't be negative.";
  else if (timeText && timeValue === null)
    error = "Couldn't read that time. Try 45, 1:30, or 2m 30s.";
  else if (mode === "elapsed" && timeValue !== null && T !== null && D === 0)
    error = "Enter how many frames are done so far to work out the average.";

  const secPerFrame =
    timeValue === null
      ? null
      : mode === "perFrame"
      ? timeValue / M
      : D > 0
      ? timeValue / D
      : null;
  const ready = !error && T !== null && secPerFrame !== null;
  const left = ready ? T! - D : 0;
  const remaining = ready ? left * secPerFrame! : 0;
  const fullRender = ready ? T! * secPerFrame! : 0;
  const progress = T ? Math.min(1, Math.max(0, D / T)) : 0;

  return (
    <ToolShell
      title="Time Remaining"
      subtitle="How much longer will my animation take to finish rendering?"
    >
      <Tabs
        accent="emerald"
        value={mode}
        onChange={setMode}
        options={[
          { label: "I know time per frame", value: "perFrame" },
          { label: "I know time so far", value: "elapsed" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          accent="emerald"
          label="Total frames"
          value={total}
          onChange={setTotal}
          placeholder="250"
          inputMode="numeric"
        />
        <Field
          accent="emerald"
          label="Frames rendered"
          value={done}
          onChange={setDone}
          placeholder="0"
          inputMode="numeric"
          hint="so far"
        />
        {mode === "perFrame" ? (
          <>
            <Field
              accent="emerald"
              label="Average time per frame"
              value={perFrame}
              onChange={setPerFrame}
              placeholder="1:30 or 2m 30s"
              inputMode="text"
              hint="sec, m:ss, or 2m 5s"
              invalid={!!perFrame && timeValue === null}
            />
            <Field
              accent="emerald"
              label="Machines / GPUs rendering"
              value={machines}
              onChange={setMachines}
              placeholder="1"
              inputMode="numeric"
              hint="splitting frames"
            />
          </>
        ) : (
          <Field
            accent="emerald"
            label="Time elapsed so far"
            value={elapsed}
            onChange={setElapsed}
            placeholder="3:20:00 or 3h 20m"
            inputMode="text"
            hint="h:mm:ss or 3h 20m"
            invalid={!!elapsed && timeValue === null}
          />
        )}
      </div>

      {error && <Message>{error}</Message>}

      {T !== null && T > 0 && !error && (
        <div className="mt-6">
          <div className="mb-1 flex justify-between text-sm text-stone-400">
            <span>
              {fmt(D, 0)} / {fmt(T, 0)} frames
            </span>
            <span>{fmt(progress * 100, 1)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-stone-900">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      )}

      {ready && (
        <Results>
          <Stat
            big
            accent="emerald"
            label="Time remaining"
            value={left === 0 ? "Done!" : formatDuration(remaining)}
            sub={
              now && left > 0
                ? `Finishes around ${finishLabel(
                    new Date(now.getTime() + remaining * 1000),
                    now
                  )}`
                : undefined
            }
          />
          <Stat accent="emerald" label="Frames left" value={fmt(left, 0)} />
          <Stat
            accent="emerald"
            label="Average per frame"
            value={formatDuration(
              mode === "perFrame" ? timeValue! : secPerFrame!
            )}
            sub={
              mode === "perFrame" && M > 1
                ? `${formatDuration(
                    secPerFrame!
                  )} effective across ${M} machines`
                : undefined
            }
          />
          <Stat
            accent="emerald"
            label="Whole render"
            value={formatDuration(fullRender)}
            sub="start to finish at this pace"
          />
        </Results>
      )}
    </ToolShell>
  );
}
