import Link from "next/link";
import PortfoliosMenu from "./PortfoliosMenu";
import ToobLogo from "../ToobLogo";

export default function Tabs() {
  return (
    <div className="w-full">
      <ul className="mx-auto items-center  flex flex-row justify-center px-2 md:w-1/2">
        <PortfoliosMenu />

        <Link
          href="/about"
          className="group mx-auto px-2 text-[1.08rem] transition-all xs:px-6 md:text-xl"
        >
          <li>
            About
            <span className="block h-[3px] max-w-0 rounded-full bg-brand-600 transition-all duration-300 group-focus-within:max-w-full group-hover:max-w-full"></span>
          </li>
        </Link>
        <Link
          href="/downloads"
          className="group mx-auto px-2 text-[1.08rem] transition-all  xs:px-6 md:text-xl"
        >
          <li>
            Downloads
            <span className="block h-[3px] max-w-0 rounded-full bg-brand-600 transition-all duration-300 group-focus-within:max-w-full group-hover:max-w-full"></span>
          </li>
        </Link>
        <Link
          href="/tools"
          className="group mx-auto px-2 text-[1.08rem] transition-all  xs:px-6 md:text-xl"
        >
          <li>
            Tools
            <span className="block h-[3px] max-w-0 rounded-full bg-brand-600 transition-all duration-300 group-focus-within:max-w-full group-hover:max-w-full"></span>
          </li>
        </Link>
        {/* Toob Studio is a standalone app in /public/toob-studio, so a plain link (not next/link) */}
        <a
          href="/toob-studio"
          title="Toob Studio"
          aria-label="Toob Studio"
          // only on iPad-size screens and up (iPad mini is 744px wide)
          className="group mx-auto hidden whitespace-nowrap min-[744px]:inline px-2 text-[1.08rem] transition-all  xs:px-6 md:text-2xl"
        >
          <li>
            <ToobLogo />
          </li>
        </a>
      </ul>
    </div>
  );
}
