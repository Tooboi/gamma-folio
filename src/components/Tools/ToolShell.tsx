import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function ToolShell({ title, subtitle, children }: Props) {
  return (
    <div className="mx-auto min-h-screen max-w-3xl pb-6 pt-2 lg:pt-6">
      <Link
        href="/tools"
        className="mb-3 inline-flex items-center gap-1.5 rounded-md text-sm text-stone-400 transition-colors hover:text-stone-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        All tools
      </Link>
      <section className="rounded-lg border-2 border-stone-700 bg-stone-800">
        <div className="px-4 py-6 sm:px-8 sm:py-8">
          <h1 className="text-2xl font-bold text-stone-200">{title}</h1>
          <p className="mb-6 text-stone-400">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}
