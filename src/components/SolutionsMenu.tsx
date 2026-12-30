import Link from "next/link";
import { industries } from "@/data/industries";
import { pickIndustry } from "@/lib/pickIndustry";
import { Icon } from "./Icon";
import { menuIconBox, menuItemClass } from "./ServicesMenu";

export function SolutionsMenu({ columns = "grid-cols-1" }: { columns?: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">Solutions by industry</span>
        <Link href="/#solutions" className="rounded-tr-xl rounded-bl-xl bg-green px-4 py-2 text-[13px] text-white">All solutions</Link>
      </div>
      <ul className={`grid gap-x-2 gap-y-1 ${columns}`}>
        {industries.map((industry, index) => (
          <li key={industry.name}>
            <Link href="/#solutions" className={menuItemClass} onClick={() => pickIndustry(index)}>
              <span className={menuIconBox}><Icon path={industry.icon} className="size-[18px]" /></span>
              {industry.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
