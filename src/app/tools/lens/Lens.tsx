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
import { fmt, num } from "@/components/Tools/format";

type Mode = "toFov" | "toFocal";
type Axis = "h" | "v" | "d";

const SENSORS = [
  { label: "Full frame · Blender", w: "36", h: "24" },
  { label: "Super 35", w: "24.89", h: "18.66" },
  { label: "APS-C", w: "23.5", h: "15.6" },
  { label: "APS-C Canon", w: "22.3", h: "14.9" },
  { label: "Micro 4/3", w: "17.3", h: "13" },
  { label: '1"', w: "13.2", h: "8.8" },
  { label: "Alexa LF", w: "36.7", h: "25.54" },
];
const FOCALS = ["14", "24", "35", "50", "85", "135"];
const FULL_FRAME_DIAGONAL = Math.hypot(36, 24);

const deg = (rad: number) => (rad * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;
const fovOf = (size: number, focal: number) =>
  deg(2 * Math.atan(size / (2 * focal)));
const focalOf = (size: number, fov: number) =>
  size / (2 * Math.tan(rad(fov) / 2));

function FovDiagram({ angle }: { angle: number }) {
  const half = rad(Math.min(angle, 170) / 2);
  const len = 95;
  const cx = 110;
  const cy = 105;
  const x1 = cx - Math.sin(half) * len;
  const x2 = cx + Math.sin(half) * len;
  const y = cy - Math.cos(half) * len;
  return (
    <svg
      viewBox="0 0 220 115"
      className="mx-auto h-32 w-full max-w-xs"
      aria-hidden
    >
      <path
        d={`M${cx},${cy} L${x1},${y} A${len},${len} 0 0 1 ${x2},${y} Z`}
        className="fill-indigo-500/20 stroke-indigo-400"
        strokeWidth={2}
      />
      <rect
        x={cx - 9}
        y={cy - 4}
        width={18}
        height={10}
        rx={2}
        className="fill-stone-400"
      />
      <text
        x={cx}
        y={y + 22}
        textAnchor="middle"
        className="fill-indigo-200 text-[14px] font-semibold"
      >
        {fmt(angle, 1)}°
      </text>
    </svg>
  );
}

export default function Lens() {
  const [mode, setMode] = useState<Mode>("toFov");
  const [sensorW, setSensorW] = useState("36");
  const [sensorH, setSensorH] = useState("24");
  const [focal, setFocal] = useState("50");
  const [fov, setFov] = useState("");
  const [axis, setAxis] = useState<Axis>("h");

  const W = num(sensorW);
  const H = num(sensorH);
  const sensorOk = W !== null && H !== null && W > 0 && H > 0;
  const D = sensorOk ? Math.hypot(W!, H!) : 0;

  let error = "";
  if ((sensorW || sensorH) && !sensorOk)
    error = "Sensor width and height need to be more than 0.";

  let f: number | null = null;
  if (!error && mode === "toFov") {
    const v = num(focal);
    if (focal && (v === null || v <= 0))
      error = "Focal length needs to be more than 0.";
    else f = v;
  }
  if (!error && mode === "toFocal") {
    const v = num(fov);
    if (fov && (v === null || v <= 0 || v >= 180))
      error = "Field of view needs to be between 0° and 180°.";
    else if (v !== null && sensorOk)
      f = focalOf({ h: W!, v: H!, d: D }[axis], v);
  }

  const ready = !error && sensorOk && f !== null && f > 0;
  const hFov = ready ? fovOf(W!, f!) : 0;
  const vFov = ready ? fovOf(H!, f!) : 0;
  const dFov = ready ? fovOf(D, f!) : 0;
  const crop = sensorOk ? FULL_FRAME_DIAGONAL / D : 1;

  return (
    <ToolShell
      title="Lens & Field of View"
      subtitle="Focal length to field of view and back, for any sensor. Handy for matching real footage."
    >
      <Tabs
        accent="indigo"
        value={mode}
        onChange={setMode}
        options={[
          { label: "Focal length → FOV", value: "toFov" },
          { label: "FOV → Focal length", value: "toFocal" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="grid grid-cols-2 gap-3">
            <Field
              accent="indigo"
              label="Sensor width"
              value={sensorW}
              onChange={setSensorW}
              suffix="mm"
            />
            <Field
              accent="indigo"
              label="Sensor height"
              value={sensorH}
              onChange={setSensorH}
              suffix="mm"
            />
          </div>
          <Chips
            accent="indigo"
            value={`${sensorW}x${sensorH}`}
            onPick={(v) => {
              const [w, h] = v.split("x");
              setSensorW(w);
              setSensorH(h);
            }}
            options={SENSORS.map((s) => ({
              label: s.label,
              value: `${s.w}x${s.h}`,
            }))}
          />
        </div>

        {mode === "toFov" ? (
          <div>
            <Field
              accent="indigo"
              label="Focal length"
              value={focal}
              onChange={setFocal}
              suffix="mm"
            />
            <Chips
              accent="indigo"
              value={focal}
              onPick={setFocal}
              options={FOCALS.map((v) => ({ label: `${v}mm`, value: v }))}
            />
          </div>
        ) : (
          <div>
            <Field
              accent="indigo"
              label="Field of view"
              value={fov}
              onChange={setFov}
              suffix="°"
              placeholder="39.6"
            />
            <Chips
              accent="indigo"
              value={axis}
              onPick={(v) => setAxis(v as Axis)}
              options={[
                { label: "Horizontal", value: "h" },
                { label: "Vertical", value: "v" },
                { label: "Diagonal", value: "d" },
              ]}
            />
          </div>
        )}
      </div>

      {error && <Message>{error}</Message>}

      {ready && (
        <>
          <div className="mt-6">
            <FovDiagram angle={hFov} />
          </div>
          <Results>
            {mode === "toFocal" && (
              <Stat
                big
                accent="indigo"
                label="Focal length"
                value={`${fmt(f!, 2)} mm`}
              />
            )}
            <Stat
              accent="indigo"
              label="Horizontal FOV"
              value={`${fmt(hFov, 2)}°`}
            />
            <Stat
              accent="indigo"
              label="Vertical FOV"
              value={`${fmt(vFov, 2)}°`}
            />
            <Stat
              accent="indigo"
              label="Diagonal FOV"
              value={`${fmt(dFov, 2)}°`}
            />
            <Stat
              accent="indigo"
              label="Full-frame equivalent"
              value={`${fmt(f! * crop, 1)} mm`}
              sub={`crop factor ${fmt(crop, 2)}×`}
            />
          </Results>
          <Message tone="info">
            In Blender: Camera → Lens → Focal Length {fmt(f!, 2)} mm, Sensor Fit
            Auto, Sensor Size {fmt(W!, 2)} mm. Match your render resolution to
            the sensor shape ({fmt(W! / H!, 3)}:1) to get the same vertical
            view.
          </Message>
        </>
      )}
    </ToolShell>
  );
}
