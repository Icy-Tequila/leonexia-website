// SAMPLE blog posts. A post with `sections` gets its own page; one without shows "Coming soon".
export type Post = {
  slug: string;
  date: string; // year-month-day
  category: "Web Design" | "Build" | "Grow" | "Automation";
  minutes: number;
  title: string;
  titleEnd?: string; // faded second half of the headline on the article page
  shortTitle?: string; // used in the small "Home > Blogs > ..." trail
  summary: string;
  sections?: { id: string; label: string; title: string; text: string[] }[];
  keyPoints?: string[];
};

export const categories = ["All", "Web Design", "Build", "Grow", "Automation"] as const;

export const posts: Post[] = [
  {
    slug: "plan-a-website-redesign",
    date: "2026-12-24",
    category: "Web Design",
    minutes: 8,
    title: "How to plan a website redesign that improves results",
    titleEnd: "that improves results",
    shortTitle: "Website redesign",
    summary: "A practical checklist for scoping, content and launch, so your redesign supports real business goals.",
    sections: [
      { id: "goals", label: "Goals", title: "Start with what should improve", text: [
        "A redesign is worth doing when it solves a problem you can name. Before anyone opens a design tool, write down what the current website fails to do: visitors leave before they understand the offer, inquiries are low, or the site is hard to update.",
        "Turn each problem into a goal you can check later. More completed inquiry forms, fewer questions about basic information, or a page your team can edit without help are all easier to judge than a site that simply looks newer.",
      ] },
      { id: "audit", label: "Audit", title: "Look at what you already have", text: [
        "Review your pages, traffic and search terms before removing anything. Some older pages may still bring in visitors, and deleting them without a redirect can cost you that traffic.",
        "Sort every page into keep, improve, merge or remove. Ask your sales and support people what customers often ask, because those answers usually belong on the website.",
      ] },
      { id: "content", label: "Content", title: "Plan content before layout", text: [
        "Design works best when it is built around real words. Draft the headline, the offer and the next step for each key page first, then let the layout support them.",
        "Keep the structure simple. A visitor should be able to tell what you do, who it is for and how to reach you within a few seconds, on a phone as much as on a desktop.",
      ] },
      { id: "build", label: "Design and build", title: "Design, test and build in small steps", text: [
        "Start with wireframes and a clickable prototype so changes are cheap. Test the main tasks with a few people who do not know your business and watch where they hesitate.",
        "During the build, check speed, accessibility and mobile layouts as you go. These are far harder to repair once every page is finished.",
      ] },
      { id: "launch", label: "Launch", title: "Launch carefully, then measure", text: [
        "Prepare redirects, test every form and back up the old site before switching over. Choose a quiet day so there is time to fix problems.",
        "After launch, compare the results with the goals you wrote at the start. Give the site a few weeks of data, then adjust the pages that are not doing their job.",
      ] },
      { id: "conclusion", label: "Conclusion", title: "A redesign is a business project", text: [
        "A new look helps, but the value comes from clear goals, useful content and steady follow up. Treat the launch as the start of the work, not the end of it.",
      ] },
    ],
    keyPoints: ["Set goals you can check after launch.", "Audit pages before removing any of them.", "Write the content before the layout.", "Test a prototype with real people.", "Set up redirects and test forms before going live."],
  },
  { slug: "custom-or-off-the-shelf", date: "2026-12-17", category: "Build", minutes: 6, title: "Do you need a custom system or an off-the-shelf tool?", summary: "Questions to answer before you pay for software your team will use every day." },
  { slug: "local-seo-basics", date: "2026-12-10", category: "Grow", minutes: 5, title: "Local SEO basics for Philippine businesses", summary: "Help nearby customers find you through search and maps." },
  { slug: "five-tasks-to-automate", date: "2026-12-03", category: "Automation", minutes: 4, title: "Five routine tasks you can automate first", summary: "Start with the repetitive steps that take time every week." },
  { slug: "good-landing-page", date: "2026-11-26", category: "Web Design", minutes: 5, title: "What a good landing page needs", summary: "One clear offer, one next step and content that loads fast on phones." },
  { slug: "spreadsheet-to-dashboard", date: "2026-11-19", category: "Build", minutes: 7, title: "From spreadsheet to dashboard", summary: "How to tell when your spreadsheet has outgrown itself." },
  { slug: "month-of-social-posts", date: "2026-11-12", category: "Grow", minutes: 4, title: "Planning a month of social media posts", summary: "A simple calendar keeps your pages active without daily stress." },
  { slug: "answer-questions-automatically", date: "2026-11-05", category: "Automation", minutes: 5, title: "Answering common questions automatically", summary: "Where an assistant helps, and where a person should reply." },
];
