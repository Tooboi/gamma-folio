"use client";

import { useState } from "react";
import ToolShell from "@/components/Tools/ToolShell";
import {
  Chips,
  Field,
  Message,
  Results,
  Stat,
  Tabs,
} from "@/components/Tools/fields";
import {
  FPS_PRESETS,
  fmt,
  formatDuration,
  isWhole,
  num,
  timecode,
} from "@/components/Tools/format";

type Mode = "toTime" | "toFrames";

export default function Duration() {
  const [mode, setMode] = useState<Mode>("toTime");
  const [fps, setFps] = useState("24");
  const [frames, setFrames] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  const F = num(fps);
  const fpsError =
    fps && (F === null || F <= 0) ? "Frame rate needs to be more than 0." : "";

  // Frames -> time
  const frameCount = num(frames);
  const framesError =
    frames && (frameCount === null || frameCount < 0)
      ? "Frames needs to be a positive number."
      : "";
  const duration =
    !fpsError && F && frameCount !== null && !framesError
      ? frameCount / F
      : null;

  // Time -> frames (either box can be left empty)
  const mins = num(minutes);
  const secs = num(seconds);
  const timeError =
    (minutes && (mins === null || mins < 0)) ||
    (seconds && (secs === null || secs < 0))
      ? "Minutes and seconds need to be positive numbers."
      : "";
  const totalTime = minutes || seconds ? (mins ?? 0) * 60 + (secs ?? 0) : null;
  const exactFrames =
    !fpsError && F && totalTime !== null && !timeError ? totalTime * F : null;
  const roundedFrames = exactFrames !== null ? Math.round(exactFrames) : null;

  const isNtsc = F !== null && !isWhole(F);
  const error = fpsError || (mode === "toTime" ? framesError : timeError);

  return (
    <ToolShell
      title="Animation Duration"
      subtitle="Turn a frame count into running time, or a running time into frames."
    >
      <Tabs
        accent="teal"
        value={mode}
        onChange={setMode}
        options={[
          { label: "Frames → Time", value: "toTime" },
          { label: "Time → Frames", value: "toFrames" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Field
            accent="teal"
            label="Frame rate"
            value={fps}
            onChange={setFps}
            suffix="fps"
            invalid={!!fpsError}
          />
          <Chips
            accent="teal"
            value={fps}
            onPick={setFps}
            options={FPS_PRESETS.map((v) => ({ label: v, value: v }))}
          />
        </div>

        {mode === "toTime" ? (
          <Field
            accent="teal"
            label="Total frames"
            value={frames}
            onChange={setFrames}
            placeholder="250"
            inputMode="numeric"
            invalid={!!framesError}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Field
              accent="teal"
              label="Minutes"
              value={minutes}
              onChange={setMinutes}
              placeholder="0"
              suffix="min"
            />
            <Field
              accent="teal"
              label="Seconds"
              value={seconds}
              onChange={setSeconds}
              placeholder="0"
              suffix="sec"
            />
          </div>
        )}
      </div>

      {error && <Message>{error}</Message>}

      {mode === "toTime" && duration !== null && !error && (
        <Results>
          <Stat
            big
            accent="teal"
            label="Running time"
            value={formatDuration(duration)}
            sub={`${fmt(duration, 3)} seconds total`}
          />
          <Stat
            accent="teal"
            label={`Timecode${isNtsc ? " (non-drop)" : ""}`}
            value={timecode(frameCount!, F!)}
            sub="HH:MM:SS:FF"
          />
          <Stat
            accent="teal"
            label="Blender frame range"
            value={`1 – ${fmt(frameCount!, 0)}`}
            sub="with the default start frame"
          />
        </Results>
      )}

      {mode === "toFrames" && roundedFrames !== null && !error && (
        <Results>
          <Stat
            big
            accent="teal"
            label="Total frames"
            value={fmt(roundedFrames, 0)}
            sub={
              isWhole(exactFrames!)
                ? undefined
                : `exactly ${fmt(
                    exactFrames!,
                    3
                  )}, rounded to the nearest frame`
            }
          />
          <Stat
            accent="teal"
            label="Blender frame range"
            value={`1 – ${fmt(roundedFrames, 0)}`}
            sub="set as Start / End"
          />
          <Stat
            accent="teal"
            label={`Timecode${isNtsc ? " (non-drop)" : ""}`}
            value={timecode(roundedFrames, F!)}
            sub="HH:MM:SS:FF"
          />
        </Results>
      )}
    </ToolShell>
  );
}
