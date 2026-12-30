import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contents } from "@/components/blog/Contents";
import { Breadcrumbs, Fade, wrap } from "@/components/PageParts";
import { Reader, ReaderBar, ReaderDock, ReaderNav } from "@/components/Reader";
import { Socials } from "@/components/Socials";
import { posts } from "@/data/posts";

// The site is built ahead of time, so list every article that has text.
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.filter((post) => post.sections).map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return { title: post?.title, description: post?.summary };
}

const label = "font-display text-[11px] font-medium tracking-[0.14em] text-muted uppercase";

export default async function ArticlePage({ params }: Props) {
  const post = await find(params);
  if (!post?.sections) notFound();
  const date = new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  const details = [["Date", date], ["Category", post.category], ["Reading time", `${post.minutes} min read`], ["Author", "Leonexia Team"]];

  const parts = post.sections.map(({ id, label }) => ({ id, label }));
  const points = (post.keyPoints ?? []).map((text, i) => ({ text, part: parts[i].id }));

  return (
    <Reader parts={parts}>
    <div className="grid-bg">
      <header className={`${wrap} pt-24 lg:pt-[104px] lg:text-center`}>
        <Breadcrumbs items={[{ label: "Blogs", href: "/blog/" }, { label: post.shortTitle ?? post.title }]} />
        <p className="mt-7 inline-block rounded-md lg:mt-10 border border-deep/20 px-2.5 py-1 font-display text-[11.5px] font-medium tracking-[0.14em] text-body uppercase"><span className="max-lg:hidden">Blog · </span>{post.category}<span className="lg:hidden"> · {post.minutes} min</span> · Sample</p>
        <h1 className="mx-auto mt-5 max-w-[900px] font-display text-[44px] leading-[1.03] font-light tracking-[-0.035em] sm:text-5xl lg:mt-7 lg:text-[76px]">{post.titleEnd ? post.title.replace(post.titleEnd, "") : post.title}{post.titleEnd && <Fade>{post.titleEnd}</Fade>}</h1>
        <p className="mx-auto mt-6 max-w-[600px] text-lg leading-relaxed text-muted max-lg:hidden">{post.summary}</p>
      </header>

      <div className={`${wrap} pt-5 pb-7 lg:pt-14 lg:pb-0`}>
        <div aria-hidden="true" className="flex h-[230px] items-center justify-center rounded-[22px] lg:aspect-[16/7] lg:h-auto lg:rounded-[32px] bg-[#e4ece7] text-sm text-body">Cover image coming soon</div>
      </div>

      <ReaderBar label="Show one part of the article" />

      <div className={`${wrap} flex flex-col gap-12 pt-8 pb-4 lg:flex-row lg:items-stretch lg:justify-between lg:py-24`}>
        <div className="max-lg:hidden lg:w-[220px]">
          <nav aria-label="In this article" className="lg:sticky lg:top-8">
            <p className={`${label} mb-4`}>In this article</p>
            <Contents parts={parts} />
            <p className={`${label} mt-7 mb-3`}>Follow us</p>
            <div className="flex gap-2"><Socials itemClass="border-deep/15 bg-white/75 text-green" /></div>
          </nav>
        </div>

        <article className="min-w-0 space-y-12 lg:w-[660px] lg:space-y-16">
          {post.sections.map((section, i) => (
            <section key={section.id} id={section.id} data-read={section.id} className="scroll-mt-8">
              <p className="flex items-center gap-3.5 font-display text-xs font-medium tracking-[0.14em] text-green uppercase"><span className="text-muted">0{i + 1}</span><span className="h-px w-6 bg-green" />{section.label}</p>
              <h2 className="mt-4 font-display text-[30px] leading-tight font-light tracking-[-0.03em] lg:text-[38px]">{section.title}</h2>
              {section.text.map((text) => <p key={text} className="mt-4 text-[15px] leading-[1.75] text-body lg:text-base">{text}</p>)}
            </section>
          ))}
        </article>

        <aside className="flex flex-col gap-5 self-start max-lg:hidden lg:w-[300px]">
          <div className="glass w-full rounded-3xl p-6">
            <p className="mb-3 font-display text-xs font-medium tracking-[0.14em] text-green uppercase">Details</p>
            <dl>
              {details.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-t border-deep/10 py-3.5">
                  <dt className={label}>{term}</dt>
                  <dd className="text-right text-sm">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="glass w-full rounded-3xl p-6">
            <p className="mb-3 font-display text-xs font-medium tracking-[0.14em] text-green uppercase">Key points</p>
            <ul>
              {post.keyPoints?.map((point) => (
                <li key={point} className="flex gap-3 border-t border-deep/10 py-3 text-sm leading-normal text-body"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" />{point}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <ReaderNav />
      <div className="h-10 lg:hidden" />
    </div>
    <ReaderDock details={details} pointsName="Key points" pointsHint="Tap a point to read that part." points={points} social />
    </Reader>
  );
}
