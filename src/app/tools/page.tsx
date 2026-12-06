import { GoogleTagManager } from "@next/third-parties/google";
import Link from "next/link";
import { TOOLS } from "@/components/Tools/registry";
import { ACCENTS } from "@/components/Tools/accents";

export const metadata = {
  title: "GAMMA2DOT2 - Tools",
  description: "Free calculators for 3D artists and animators.",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto min-h-screen max-w-3xl pb-6 pt-4 lg:pt-8">
      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const a = ACCENTS[tool.accent];
          const cls = `group ${tool.ipadUp ? "hidden min-[744px]:flex" : "flex"} h-36 flex-col items-center justify-center rounded-lg border-2 px-3 transition active:scale-[0.98] ${a.card}`;
          const inner = (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={a.cardIcon}
              >
                {tool.icon}
              </svg>
              <div
                className={`pt-1 text-center text-xl font-semibold ${a.cardTitle}`}
              >
                {tool.title}
              </div>
              <div className={`text-center text-sm ${a.cardBlurb}`}>
                {tool.blurb}
              </div>
            </>
          );
          // standalone apps (in /public) need a plain link; the rest are Next pages
          return tool.href ? (
            <a key={tool.slug} href={tool.href} className={cls}>
              {inner}
            </a>
          ) : (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className={cls}>
              {inner}
            </Link>
          );
        })}
      </div>
      <GoogleTagManager gtmId="GTM-KMB769RD" />
    </div>
  );
}
