import type { Metadata } from "next";
import { PostList } from "@/components/blog/PostList";
import { Breadcrumbs, wrap } from "@/components/PageParts";

export const metadata: Metadata = { title: "Blogs", description: "Practical notes on design, building software and growing your business online." };

export default function BlogPage() {
  return (
    <div className={`${wrap} pt-24 pb-12 lg:pt-[104px] lg:pb-32`}>
      <Breadcrumbs items={[{ label: "Blogs" }]} />
      <header className="dark-panel mt-8 flex min-h-[250px] flex-col items-center justify-center rounded-[28px] p-6 text-center text-white lg:min-h-[400px]">
        <h1 className="pl-[0.3em] font-display text-4xl tracking-[0.3em] uppercase lg:text-[64px]">Blogs</h1>
        <p className="mt-3.5 max-w-[520px] text-sm leading-relaxed lg:mt-5 lg:text-base text-white/85">Practical notes on design, building software and growing your business online.</p>
      </header>
      <div className="mt-10 lg:mt-14"><PostList /></div>
    </div>
  );
}
