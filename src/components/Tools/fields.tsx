"use client";

import { ReactNode, useState } from "react";
import { ACCENTS, Accent } from "./accents";

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  accent: Accent;
  placeholder?: string;
  suffix?: string;
  hint?: string;
  invalid?: boolean;
  inputMode?: "decimal" | "numeric" | "text";
  highlight?: boolean;
};

export function Field({
  label,
  value,
  onChange,
  accent,
  placeholder,
  suffix,
  hint,
  invalid,
  inputMode = "decimal",
  highlight,
}: FieldProps) {
  const a = ACCENTS[accent];
  return (
    <label className="form-control w-full">
      <div className="label px-1 pb-1 pt-0">
        <span className="label-text text-stone-300">{label}</span>
        {hint && <span className="label-text-alt text-stone-500">{hint}</span>}
      </div>
      <div className="relative">
        <input
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`input w-full rounded-lg border-2 text-lg ${a.input} ${
            suffix ? "pr-14" : ""
          } ${invalid ? "!border-rose-600" : ""} ${
            highlight
              ? `placeholder:font-semibold ${a.placeholder}`
              : "placeholder:text-stone-600"
          }`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-500">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

export function Chips({
  options,
  value,
  onPick,
  accent,
}: {
  options: { label: string; value: string }[];
  value?: string;
  onPick: (value: string) => void;
  accent: Accent;
}) {
  const a = ACCENTS[accent];
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          onClick={() => onPick(o.value)}
          className={`rounded-md border-2 px-2 py-0.5 text-xs font-medium transition-all ${
            value === o.value ? a.chipActive : a.chip
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  accent,
}: {
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  accent: Accent;
}) {
  const a = ACCENTS[accent];
  return (
    <div className="mb-6 inline-flex rounded-lg border-2 border-stone-700 bg-stone-900 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
            value === o.value
              ? `${a.chipActive} border-0`
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Stat({
  label,
  value,
  sub,
  accent,
  big,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  accent: Accent;
  big?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border-2 border-stone-700 bg-stone-900/60 p-3 ${
        big ? "col-span-full" : ""
      }`}
    >
      <p className="text-xs uppercase tracking-wide text-stone-500">{label}</p>
      <p
        className={`font-semibold tabular-nums ${ACCENTS[accent].text} ${
          big ? "text-3xl" : "text-xl"
        }`}
      >
        {value}
      </p>
      {sub && <p className="text-sm text-stone-400">{sub}</p>}
    </div>
  );
}

export function Results({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 xs:grid-cols-2">{children}</div>
  );
}

export function Message({
  children,
  tone = "error",
}: {
  children: ReactNode;
  tone?: "error" | "info";
}) {
  return (
    <p
      className={`mt-4 rounded-lg border-2 p-2 text-sm ${
        tone === "error"
          ? "border-rose-800 bg-rose-950/40 text-rose-300"
          : "border-stone-700 bg-stone-900/60 text-stone-400"
      }`}
    >
      {children}
    </p>
  );
}

export function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className="btn-xs btn rounded-md border-2 border-stone-600 bg-stone-700 text-stone-300 hover:bg-stone-600"
    >
      {copied ? "Copied!" : label}
    </button>
  );
}
