"use client";

import Link from "next/link";

// The Portfolios menu. daisyUI keeps a dropdown open while it has focus, so picking an option
// (client-side navigation, no page reload) left it hanging open: drop focus on click to close it.
export default function PortfoliosMenu() {
  const close = () => {
    const el = document.activeElement as HTMLElement | null;
    el?.blur();
  };
  return (
    <li>
      <div className="dropdown dropdown-hover">
        <div
          tabIndex={0}
          role="button"
          className="group btn block content-center rounded-lg border-none border-transparent bg-transparent pt-1 text-[1.08rem] font-normal normal-case transition-all duration-300 hover:bg-transparent xs:px-6 md:pt-0 md:text-xl"
        >
          Portfolios
          <span className="mt-1 block h-[3px] max-w-0 rounded-full bg-brand-600 transition-all duration-300 group-focus-within:max-w-full group-hover:max-w-full md:mt-0"></span>
        </div>
        <ul
          tabIndex={-1}
          className="dropdown-content menu z-[100] w-52 rounded-lg border-2 border-brand-700 bg-brand-900 p-2 group-hover:bg-transparent"
        >
          <li>
            <Link
              onClick={close}
              href="/renders"
              className="rounded-md text-[1rem] text-brand-300"
            >
              Renders
            </Link>
          </li>
          <li>
            <Link
              onClick={close}
              href="/animations"
              className="rounded-md text-[1rem] text-brand-300"
            >
              Animations
            </Link>
          </li>
          <li>
            <Link
              onClick={close}
              href="/devs"
              className="rounded-md text-[1rem] text-brand-300"
            >
              Development
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}
