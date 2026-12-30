import { Button } from "@/components/Button";
import { images } from "@/data/images";
import { proposalHref } from "@/data/site";

export function Hero() {
  return (
    <section
      className="flex min-h-[645px] flex-col items-center bg-[#f1f2f4] bg-cover bg-center px-6 pt-36 pb-16 text-center lg:min-h-[750px] lg:pt-44"
      style={images.heroBackground ? { backgroundImage: `url(${images.heroBackground})` } : undefined}
    >
      <p className="bg-linear-to-r from-[#004603] to-[#478277] bg-clip-text text-[10px] font-medium tracking-[0.22em] text-transparent uppercase sm:tracking-[0.3em]">
        Software development in the Philippines
      </p>
      <h1 className="mt-7 font-display text-[31px] leading-[1.12] font-extralight tracking-[0.02em] text-deep sm:text-5xl lg:text-[67px] lg:leading-[1.08]">
        <span className="uppercase">Y</span>ou have the idea
        <br />
        <span className="bg-linear-to-r from-deep to-[#8e9a94] bg-clip-text text-transparent">
          <span className="uppercase">W</span>e <span className="text-forest">build</span> the product
        </span>
      </h1>
      <p className="mt-7 max-w-[529px] text-sm leading-relaxed">
        We build websites, web and mobile apps, and workflow automation to help businesses operate better, serve customers, and grow online.
      </p>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button href={proposalHref} className="min-h-[52px]">Request a Proposal</Button>
        <Button href="/#solutions" variant="secondary" className="min-h-[52px]">Explore Our Solutions</Button>
      </div>
    </section>
  );
}
