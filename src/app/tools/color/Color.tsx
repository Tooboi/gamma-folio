"use client";

import { useState } from "react";
import ToolShell from "@/components/Tools/ToolShell";
import { Chips, CopyButton, Field, Message } from "@/components/Tools/fields";
import { fmt } from "@/components/Tools/format";

type RGB = number[]; // sRGB, 0–1

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const toLinear = (c: number) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const toSrgb = (c: number) =>
  c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;

function hexOf(rgb: RGB) {
  return (
    "#" +
    rgb
      .map((c) =>
        Math.round(clamp01(c) * 255)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
      .toUpperCase()
  );
}

function parseHex(s: string): RGB | null {
  let t = s.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(t))
    t = t
      .split("")
      .map((c) => c + c)
      .join("");
  if (!/^[0-9a-f]{6}$/i.test(t)) return null;
  return [0, 2, 4].map((i) => parseInt(t.slice(i, i + 2), 16) / 255);
}

/** "255, 128, 0", "rgb(255 128 0)", "0.5 0.2 0.1" → three numbers */
function parseTriple(s: string): number[] | null {
  const parts = s
    .replace(/[a-z()°%]/gi, " ")
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number);
  return parts.length === 3 && parts.every(Number.isFinite) ? parts : null;
}

const inRange = (v: number[], max: number) =>
  v.every((x) => x >= 0 && x <= max);

function rgbToHsv([r, g, b]: RGB) {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return [(h * 60 + 360) % 360, max ? d / max : 0, max];
}

function hsvToRgb(h: number, s: number, v: number): RGB {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
      ? [x, c, 0]
      : h < 180
      ? [0, c, x]
      : h < 240
      ? [0, x, c]
      : h < 300
      ? [x, 0, c]
      : [c, 0, x];
  return [r + m, g + m, b + m];
}

/** Approximate color of a blackbody light, 1000–40000 K (Tanner Helland fit) → sRGB 0–1 */
function kelvinToRgb(kelvin: number): RGB {
  const t = kelvin / 100;
  const r = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -0.1332047592;
  const g =
    t <= 66
      ? 99.4708025861 * Math.log(t) - 161.1195681661
      : 288.1221695283 * (t - 60) ** -0.0755148492;
  const b =
    t >= 66
      ? 255
      : t <= 19
      ? 0
      : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [r, g, b].map((c) => clamp01(c / 255));
}

const FIELDS: {
  key: string;
  label: string;
  hint: string;
  format: (rgb: RGB) => string;
  parse: (s: string) => RGB | null;
}[] = [
  {
    key: "hex",
    label: "Hex",
    hint: "sRGB · Blender's Hex field",
    format: hexOf,
    parse: parseHex,
  },
  {
    key: "rgb255",
    label: "RGB 0–255",
    hint: "sRGB · Photoshop, web",
    format: (rgb) => rgb.map((c) => Math.round(c * 255)).join(", "),
    parse: (s) => {
      const t = parseTriple(s);
      return t && inRange(t, 255) ? t.map((v) => v / 255) : null;
    },
  },
  {
    key: "srgb01",
    label: "sRGB 0–1",
    hint: "Substance, Unreal",
    format: (rgb) => rgb.map((c) => c.toFixed(3)).join(", "),
    parse: (s) => {
      const t = parseTriple(s);
      return t && inRange(t, 1) ? t : null;
    },
  },
  {
    key: "linear",
    label: "Linear RGB 0–1",
    hint: "Blender's RGB fields & shader values",
    format: (rgb) => rgb.map((c) => toLinear(c).toFixed(4)).join(", "),
    parse: (s) => {
      const t = parseTriple(s);
      return t && inRange(t, 1) ? t.map(toSrgb) : null;
    },
  },
  {
    key: "hsv",
    label: "HSV",
    hint: "hue °, saturation %, value %",
    format: (rgb) => {
      const [h, s, v] = rgbToHsv(rgb);
      return `${Math.round(h)}°, ${Math.round(s * 100)}%, ${Math.round(
        v * 100
      )}%`;
    },
    parse: (s) => {
      const t = parseTriple(s);
      if (!t || t[0] < 0 || t[0] > 360 || !inRange([t[1], t[2]], 100))
        return null;
      return hsvToRgb(t[0] % 360, t[1] / 100, t[2] / 100);
    },
  },
];

const LIGHTS = [
  { label: "Candle 1900K", value: "1900" },
  { label: "Tungsten 3200K", value: "3200" },
  { label: "Golden hour 3500K", value: "3500" },
  { label: "Daylight 5600K", value: "5600" },
  { label: "Overcast 6500K", value: "6500" },
  { label: "Blue sky 10000K", value: "10000" },
];

export default function Color() {
  const [rgb, setRgb] = useState<RGB>([0.85, 0.42, 0.2]);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [kelvin, setKelvin] = useState("5600");

  const hex = hexOf(rgb);
  const lin = rgb.map(toLinear);
  const luminance = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  const textOnSwatch = luminance > 0.18 ? "text-stone-950" : "text-stone-50";
  const rgb255 = rgb.map((c) => Math.round(c * 255));
  const albedoTooDark = Math.max(...rgb255) < 30;
  const albedoTooBright = Math.min(...rgb255) > 240;

  const k = Math.min(40000, Math.max(1000, Number(kelvin) || 5600));
  const kRgb = kelvinToRgb(k);

  return (
    <ToolShell
      title="Color Converter"
      subtitle="Convert between hex, RGB, linear and HSV. Linear values are what Blender's RGB fields expect."
    >
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div>
          <label
            className={`relative flex aspect-square w-full cursor-pointer items-end rounded-lg border-2 border-stone-700 p-3 ${textOnSwatch}`}
            style={{ backgroundColor: hex }}
            title="Click to pick a color"
          >
            <span className="font-mono text-lg font-semibold">{hex}</span>
            <input
              type="color"
              value={hex.toLowerCase()}
              onChange={(e) => {
                const v = parseHex(e.target.value);
                if (v) setRgb(v);
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
          <p className="mt-2 text-xs text-stone-500">
            Click the swatch to pick a color.
          </p>
          <p className="mt-3 text-sm text-stone-400">
            Luminance{" "}
            <span className="font-semibold text-blue-400">
              {fmt(luminance * 100, 1)}%
            </span>
          </p>
          {(albedoTooDark || albedoTooBright) && (
            <p className="mt-1 text-xs text-amber-400">
              {albedoTooDark
                ? "Very dark for a PBR base color. Real non-metal surfaces rarely go below about 30 sRGB."
                : "Very bright for a PBR base color. Even fresh snow sits around 240 sRGB."}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {FIELDS.map((f) => {
            const shown = editing === f.key ? draft : f.format(rgb);
            const invalid =
              editing === f.key &&
              draft.trim() !== "" &&
              f.parse(draft) === null;
            return (
              <div key={f.key} className="flex items-end gap-2">
                <div className="flex-1">
                  <Field
                    accent="blue"
                    label={f.label}
                    hint={f.hint}
                    value={shown}
                    inputMode="text"
                    invalid={invalid}
                    onChange={(v) => {
                      setEditing(f.key);
                      setDraft(v);
                      const parsed = f.parse(v);
                      if (parsed) setRgb(parsed);
                    }}
                  />
                </div>
                <div className="pb-2">
                  <CopyButton text={f.format(rgb)} />
                </div>
              </div>
            );
          })}
          {editing && (
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="self-start text-xs text-stone-500 hover:text-stone-300"
            >
              Tidy up the value I typed
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 rounded-lg border-2 border-stone-700 bg-stone-900/40 p-4">
        <h2 className="text-lg font-semibold text-stone-300">
          Light color from temperature
        </h2>
        <p className="mb-3 text-sm text-stone-500">
          The color of a light at a given Kelvin, for lights without a built-in
          temperature setting.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div
            className="h-20 w-full shrink-0 rounded-lg border-2 border-stone-700 sm:w-28"
            style={{ backgroundColor: hexOf(kRgb) }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1000}
                max={12000}
                step={100}
                value={k}
                onChange={(e) => setKelvin(e.target.value)}
                className="range range-sm flex-1"
              />
              <span className="w-20 text-right font-semibold tabular-nums text-blue-400">
                {fmt(k, 0)} K
              </span>
            </div>
            <Chips
              accent="blue"
              value={kelvin}
              onPick={setKelvin}
              options={LIGHTS}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setRgb(kRgb);
              setEditing(null);
            }}
            className="btn-sm btn rounded-lg border-2 border-blue-700 bg-blue-950 text-blue-300 hover:bg-blue-900"
          >
            Use this color
          </button>
        </div>
      </div>

      <Message tone="info">
        Blender shows Hex in sRGB but its RGB sliders in linear, so paste the
        Linear values into RGB fields and the Hex value into the Hex field.
      </Message>
    </ToolShell>
  );
}
