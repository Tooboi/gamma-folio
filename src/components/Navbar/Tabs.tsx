import Link from "next/link";
import PortfoliosMenu from "./PortfoliosMenu";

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
      </ul>
    </div>
  );
}
