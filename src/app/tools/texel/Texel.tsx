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

type Mode = "check" | "pick";

const UNITS: Record<string, number> = {
  m: 1,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
};
const SIZES = ["512", "1024", "2048", "4096", "8192"];
const TARGETS = [
  { label: "Mobile · 256", value: "256" },
  { label: "Third-person · 512", value: "512" },
  { label: "First-person · 1024", value: "1024" },
  { label: "Close-up hero · 2048", value: "2048" },
];

export default function Texel() {
  const [mode, setMode] = useState<Mode>("check");
  const [texture, setTexture] = useState("2048");
  const [length, setLength] = useState("");
  const [unit, setUnit] = useState("m");
  const [uvSpan, setUvSpan] = useState("100");
  const [target, setTarget] = useState("1024");

  const len = num(length);
  const meters = len !== null ? len * UNITS[unit] : null;
  const span = num(uvSpan);
  const px = num(texture);
  const tgt = num(target);

  let error = "";
  if (length && (len === null || len <= 0))
    error = "Object length needs to be more than 0.";
  else if (uvSpan && (span === null || span <= 0 || span > 100))
    error = "UV span needs to be between 0 and 100%.";
  else if (mode === "check" && texture && (px === null || px <= 0))
    error = "Texture size needs to be more than 0.";
  else if (mode === "pick" && target && (tgt === null || tgt <= 0))
    error = "Target density needs to be more than 0.";

  const ready = !error && meters !== null && span !== null;
  const density = ready && px ? (px * (span! / 100)) / meters! : null;

  const needed =
    ready && mode === "pick" && tgt ? (tgt * meters!) / (span! / 100) : null;
  const pow2 = needed ? 2 ** Math.ceil(Math.log2(Math.max(1, needed))) : null;
  const densityAt = (size: number) => (size * (span! / 100)) / meters!;

  const tier = density
    ? [...TARGETS]
        .reverse()
        .find((t) => density >= Number(t.value) * 0.95)
        ?.label.split(" · ")[0] ?? "Below mobile"
    : null;

  return (
    <ToolShell
      title="Texel Density"
      subtitle="How sharp a texture is on a model, in pixels per meter, so every asset in a scene matches."
    >
      <Tabs
        accent="purple"
        value={mode}
        onChange={setMode}
        options={[
          { label: "Check my density", value: "check" },
          { label: "Pick a texture size", value: "pick" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {mode === "check" ? (
          <div>
            <Field
              accent="purple"
              label="Texture size"
              value={texture}
              onChange={setTexture}
              suffix="px"
              inputMode="numeric"
            />
            <Chips
              accent="purple"
              value={texture}
              onPick={setTexture}
              options={SIZES.map((v) => ({ label: v, value: v }))}
            />
          </div>
        ) : (
          <div>
            <Field
              accent="purple"
              label="Target density"
              value={target}
              onChange={setTarget}
              suffix="px/m"
              inputMode="numeric"
            />
            <Chips
              accent="purple"
              value={target}
              onPick={setTarget}
              options={TARGETS}
            />
          </div>
        )}
        <div>
          <Field
            accent="purple"
            label="Object length"
            value={length}
            onChange={setLength}
            suffix={unit}
            placeholder="2"
            hint="along one side"
          />
          <Chips
            accent="purple"
            value={unit}
            onPick={setUnit}
            options={Object.keys(UNITS).map((u) => ({ label: u, value: u }))}
          />
        </div>
        <Field
          accent="purple"
          label="UV span"
          value={uvSpan}
          onChange={setUvSpan}
          suffix="%"
          hint="how much of the UV width that side uses"
        />
      </div>

      {error && <Message>{error}</Message>}

      {mode === "check" && density !== null && (
        <Results>
          <Stat
            big
            accent="purple"
            label="Texel density"
            value={`${fmt(density, 1)} px/m`}
            sub={`${fmt(density / 100, 2)} px/cm · ${tier} level`}
          />
          {TARGETS.map((t) => {
            const ratio = density / Number(t.value);
            return (
              <Stat
                key={t.value}
                accent="purple"
                label={t.label + " px/m"}
                value={`${fmt(ratio * 100, 0)}%`}
                sub={
                  ratio >= 0.95
                    ? "meets it"
                    : `needs about ${fmt(Math.ceil(px! / ratio), 0)} px`
                }
              />
            );
          })}
        </Results>
      )}

      {mode === "pick" && needed !== null && pow2 !== null && (
        <Results>
          <Stat
            big
            accent="purple"
            label="Texture size"
            value={`${fmt(pow2, 0)} × ${fmt(pow2, 0)}`}
            sub={`smallest power of two that reaches ${fmt(
              tgt!,
              0
            )} px/m (needs ${fmt(Math.ceil(needed), 0)} px)`}
          />
          <Stat
            accent="purple"
            label={`Density at ${fmt(pow2, 0)}`}
            value={`${fmt(densityAt(pow2), 0)} px/m`}
          />
          {pow2 > 1 && (
            <Stat
              accent="purple"
              label={`Density at ${fmt(pow2 / 2, 0)}`}
              value={`${fmt(densityAt(pow2 / 2), 0)} px/m`}
              sub="one size down"
            />
          )}
        </Results>
      )}

      {mode === "pick" && pow2 !== null && pow2 > 8192 && (
        <Message tone="info">
          That is bigger than most engines like. Split the object across UDIM
          tiles or several materials, or use a tiling texture.
        </Message>
      )}

      <Message tone="info">
        Targets are common rules of thumb, not standards. The main thing is
        keeping the density the same across a scene.
      </Message>
    </ToolShell>
  );
}
