import Link from "next/link";
import { Picture } from "@/components/Picture";
import { images } from "@/data/images";

const stats = [
  { value: 5, label: "Projects Completed" },
  { value: 4, label: "Industries Served" },
  { value: 15, label: "Services & Solutions" },
];
const photo = "absolute rounded-[14px] bg-white p-[5px] shadow-[0_10px_24px_-10px_rgba(17,17,17,0.35)]";
const tab = "M22,0.5 H150 C175,0.5 178,22.5 205,22.5 H270 Q291.5,22.5 291.5,44 V148 Q291.5,169.5 270,169.5 H22 Q0.5,169.5 0.5,148 V22 Q0.5,0.5 22,0.5 Z";

function Folder() {
  return (
    <div className="folder relative h-[372px] w-[440px] shrink-0 cursor-pointer [zoom:0.78] sm:[zoom:1]" tabIndex={0}>
      <div className="absolute top-[92px] left-20 h-[110px] w-[292px] rounded-[14px] bg-white shadow-[0_16px_30px_-10px_rgba(14,43,37,0.3)]" />
      <div className={`folder-l ${photo} top-[107px] left-[66px] h-[150px] w-[120px]`}>
        <Picture src={images.folderLeft} alt="Healium online pharmacy website" label="Picture 1" className="size-full rounded-[10px]" />
      </div>
      <div className={`folder-r ${photo} top-[119px] left-[272px] h-[140px] w-[110px]`}>
        <Picture src={images.folderRight} alt="Green mobile app interface" label="Picture 3" className="size-full rounded-[10px]" />
      </div>
      <div className={`folder-c ${photo} top-20 left-[148px] h-[188px] w-[152px]`}>
        <Picture src={images.folderCenter} alt="Professional website on laptop and phone" label="Picture 2" className="size-full rounded-[10px]" />
      </div>
      <svg width="292" height="170" viewBox="0 0 292 170" aria-hidden="true" className="absolute top-[202px] left-20 drop-shadow-[0_18px_18px_rgba(14,43,37,0.2)]">
        <path d={tab} fill="#fff" stroke="rgb(14 43 37 / 0.08)" />
      </svg>
      <span className="absolute top-[220px] left-[100px] text-xs font-bold text-muted">LEONEXIA</span>
      <Link href="/projects/" aria-label="See our projects" className="absolute top-[292px] left-[298px] flex size-[58px] items-center justify-center rounded-full border-4 border-white/70 bg-forest shadow-[0_10px_22px_-8px_rgba(19,78,38,0.6)]">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}

export function Numbers() {
  return (
    <section className="grid-bg px-6 py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 lg:flex-row lg:justify-between">
        <Folder />
        <div className="w-full max-w-[580px]">
          <h2 className="max-w-[442px] font-display text-[40px] leading-[1.02] font-light tracking-[-0.03em] max-lg:mx-auto max-lg:text-center lg:text-5xl">
            Digital Solutions Built for <span className="bg-linear-to-r from-ink to-[#8e9a94] bg-clip-text text-transparent">Different Industries</span>
          </h2>
          <ul className="counts mt-10 flex items-center justify-between gap-3">
            {stats.map((stat, i) => (
              <li key={stat.label} className="flex flex-1 items-center gap-3">
                {i > 0 && <span className="h-24 w-0.5 shrink-0 bg-linear-to-b from-transparent via-lime to-transparent lg:h-32" />}
                <div className="mx-auto">
                  <p className="flex items-start gap-1 font-display leading-none">
                    <span className="sr-only">{stat.value} or more</span>
                    <span aria-hidden="true" className="count text-[56px] tracking-[-0.04em] lg:text-[88px]" style={{ "--count": stat.value } as React.CSSProperties} />
                    <span aria-hidden="true" className="mt-1.5 text-2xl lg:text-[38px]">+</span>
                  </p>
                  <p className="mt-2.5 text-xs text-muted lg:text-[15px]">{stat.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
