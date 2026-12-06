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
import { FPS_PRESETS, fmt, isWhole, num } from "@/components/Tools/format";

const MARKER_COUNTS = [16, 32, 64];

export default function Bpm() {
  const [bpm, setBpm] = useState("");
  const [fps, setFps] = useState("24");
  const [beatsPerBar, setBeatsPerBar] = useState("4");
  const [startFrame, setStartFrame] = useState("1");
  const [markerCount, setMarkerCount] = useState(16);

  const B = num(bpm);
  const F = num(fps);
  const perBar = Math.floor(num(beatsPerBar) ?? 4);
  const start = num(startFrame) ?? 1;

  let error = "";
  if (bpm && (B === null || B <= 0)) error = "BPM needs to be more than 0.";
  else if (fps && (F === null || F <= 0))
    error = "Frame rate needs to be more than 0.";
  else if (beatsPerBar && perBar < 1)
    error = "Beats per bar needs to be at least 1.";

  const ready =
    !error && B !== null && F !== null && B > 0 && F > 0 && perBar >= 1;
  const framesPerBeat = ready ? (F! * 60) / B! : 0;
  const framesPerBar = framesPerBeat * perBar;

  // Nearest tempos where every beat lands exactly on a frame
  const wholeFrameTempos =
    ready && !isWhole(framesPerBeat)
      ? Array.from(
          new Set([Math.floor(framesPerBeat), Math.ceil(framesPerBeat)])
        )
          .filter((n) => n > 0)
          .map((n) => ({ frames: n, bpm: (60 * F!) / n }))
      : [];

  const markers = ready
    ? Array.from({ length: markerCount }, (_, i) => ({
        bar: Math.floor(i / perBar) + 1,
        beat: (i % perBar) + 1,
        exact: start + i * framesPerBeat,
      }))
    : [];
  const markerList = markers.map((m) => Math.round(m.exact)).join(", ");

  return (
    <ToolShell
      title="BPM to Frames"
      subtitle="Sync animation to music: how many frames each beat and bar lasts, and where they land."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          accent="cyan"
          label="Tempo"
          value={bpm}
          onChange={setBpm}
          placeholder="120"
          suffix="BPM"
        />
        <div>
          <Field
            accent="cyan"
            label="Frame rate"
            value={fps}
            onChange={setFps}
            suffix="fps"
          />
          <Chips
            accent="cyan"
            value={fps}
            onPick={setFps}
            options={FPS_PRESETS.map((v) => ({ label: v, value: v }))}
          />
        </div>
        <div>
          <Field
            accent="cyan"
            label="Beats per bar"
            value={beatsPerBar}
            onChange={setBeatsPerBar}
            inputMode="numeric"
            hint="time signature top number"
          />
          <Chips
            accent="cyan"
            value={beatsPerBar}
            onPick={setBeatsPerBar}
            options={["2", "3", "4", "5", "6", "7"].map((v) => ({
              label: `${v}/4`,
              value: v,
            }))}
          />
        </div>
        <Field
          accent="cyan"
          label="First beat on frame"
          value={startFrame}
          onChange={setStartFrame}
          inputMode="numeric"
          hint="for the beat markers"
        />
      </div>

      {error && <Message>{error}</Message>}

      {ready && (
        <>
          <Results>
            <Stat
              big
              accent="cyan"
              label="Frames per beat"
              value={fmt(framesPerBeat, 3)}
              sub={`${fmt((60 / B!) * 1000, 1)} ms per beat`}
            />
            <Stat
              accent="cyan"
              label="Frames per bar"
              value={fmt(framesPerBar, 3)}
            />
            <Stat
              accent="cyan"
              label="Frames per 4 bars"
              value={fmt(framesPerBar * 4, 3)}
            />
            <Stat
              accent="cyan"
              label="Frames per 8 bars"
              value={fmt(framesPerBar * 8, 3)}
              sub="a typical phrase"
            />
            <Stat
              accent="cyan"
              label="Frames per 16 bars"
              value={fmt(framesPerBar * 16, 3)}
            />
          </Results>

          {wholeFrameTempos.length > 0 && (
            <Message tone="info">
              Beats fall between frames at this tempo. For beats that land
              exactly on a frame at {fmt(F!, 3)} fps, try{" "}
              {wholeFrameTempos.map((t, i) => (
                <span key={t.frames}>
                  {i > 0 && " or "}
                  <button
                    type="button"
                    onClick={() => setBpm(String(Number(t.bpm.toFixed(3))))}
                    className="font-semibold text-cyan-400 underline-offset-2 hover:underline"
                  >
                    {fmt(t.bpm, 3)} BPM
                  </button>{" "}
                  ({t.frames} frames)
                </span>
              ))}
              .
            </Message>
          )}

          <div className="mt-8">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-stone-300">
                Beat markers
              </h2>
              <div className="flex items-center gap-2">
                <div className="join">
                  {MARKER_COUNTS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMarkerCount(n)}
                      className={`btn-xs join-item btn border-2 ${
                        markerCount === n
                          ? "border-cyan-600 bg-cyan-900 text-cyan-200"
                          : "border-stone-600 bg-stone-700 text-stone-400"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <CopyButton text={markerList} label="Copy frames" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 xs:grid-cols-4">
              {markers.map((m, i) => (
                <div
                  key={i}
                  className={`flex items-baseline justify-between rounded-md border px-2 py-1 text-sm ${
                    m.beat === 1
                      ? "border-cyan-700 bg-cyan-950/40"
                      : "border-stone-700 bg-stone-900/40"
                  }`}
                >
                  <span className="text-stone-500">
                    {m.bar}.{m.beat}
                  </span>
                  <span
                    className="font-semibold tabular-nums text-stone-200"
                    title={`exact: ${fmt(m.exact, 3)}`}
                  >
                    {fmt(Math.round(m.exact), 0)}
                    {!isWhole(m.exact) && (
                      <span className="text-xs font-normal text-stone-500">
                        ~
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-stone-500">
              Bar.beat → frame. Downbeats are highlighted; ~ means rounded to
              the nearest frame.
            </p>
          </div>
        </>
      )}
    </ToolShell>
  );
}
