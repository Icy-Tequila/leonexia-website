// What opens when you click a service on the Services page. The keys match the ids in services.ts.
// A picture with an empty `src` shows a labelled stand-in box until you add a file.
type Detail = {
  summary: string;
  more: string;
  examples: string[];
  included?: string[];
  pictures: [{ src: string; caption: string }, { src: string; caption: string }];
};

export const serviceDetails: Record<string, Detail> = {
  "ui-ux-design": {
    summary: "Apps and systems people get on the first try.",
    more: "We plan how people move through your app or business system, test the idea, then design each screen so the next step is obvious.",
    examples: ["A clinic app where patients book a visit in three taps", "A staff dashboard that shows today's tasks first", "A clickable prototype to try an idea before building it"],
    included: ["User flows", "Wireframing", "Prototyping", "Interface design"],
    pictures: [{ src: "", caption: "Mobile app screens" }, { src: "/images/project-patient.webp", caption: "Patient portal" }],
  },
  "web-design": {
    summary: "Sharp, fast websites that lead visitors to get in touch.",
    more: "We design websites that explain what you offer quickly and look right on phones and desktops.",
    examples: ["An online pharmacy with clear product pages", "A restaurant site with its menu and reservations", "A company site that turns visitors into inquiries"],
    included: ["Page layout", "Responsive design", "Landing pages"],
    pictures: [{ src: "", caption: "Online pharmacy website" }, { src: "/images/folder-website.webp", caption: "Website on laptop and phone" }],
  },
  branding: {
    summary: "One look and one voice, everywhere you show up.",
    more: "We give your business a consistent identity, with a short guide for using it.",
    examples: ["A new café with a logo, menu and packaging that match", "A growing company refreshing an outdated logo", "Social posts that are recognizably yours"],
    included: ["Logo", "Colors and type", "Brand guidelines"],
    pictures: [{ src: "", caption: "Logo and color sample" }, { src: "", caption: "Packaging or signage sample" }],
  },
  "web-app-development": {
    summary: "Fast, dependable, and easy to keep running.",
    more: "We build websites, web apps and mobile apps, then keep them updated and secure.",
    examples: ["An online store that tracks stock and orders", "A booking app for a salon or resort", "A customer portal for checking account status"],
    pictures: [{ src: "/images/project-store.webp", caption: "Online store" }, { src: "/images/project-booking.webp", caption: "Booking platform" }],
  },
  "business-systems": {
    summary: "Custom tools for the work your team does by hand.",
    more: "One system built around how your team already works, replacing scattered spreadsheets and paper.",
    examples: ["Fleet and delivery tracking for a logistics team", "Inventory and point of sale for a shop", "Balances and expenses in one finance dashboard"],
    pictures: [{ src: "/images/project-fleet.webp", caption: "Fleet tracker" }, { src: "/images/project-finance.webp", caption: "Finance dashboard" }],
  },
  automation: {
    summary: "Connect your tools and skip the repetitive tasks.",
    more: "We link the tools you use so routine steps happen on their own.",
    examples: ["An assistant that answers common customer questions", "Invoices sent automatically after an order", "Form inquiries added to your customer list"],
    pictures: [{ src: "/images/project-assistant.webp", caption: "AI assistant" }, { src: "", caption: "Workflow diagram" }],
  },
  seo: {
    summary: "Be the answer when people search.",
    more: "We improve your site and content so search engines can find and rank it.",
    examples: ['Appearing for searches like "dentist in Quezon City"', "A blog article that answers a common customer question", "A complete business listing on maps"],
    included: ["Keyword research", "Page improvements", "Map listing", "Blog writing"],
    pictures: [{ src: "", caption: "Search results view" }, { src: "", caption: "Map listing view" }],
  },
  "social-media": {
    summary: "Show up where your customers already are.",
    more: "We plan, design and publish posts, and keep your pages active.",
    examples: ["A monthly content calendar for a restaurant", "A short product demo video for a retail brand", "Replying to common questions in messages"],
    included: ["Content calendar", "Post graphics", "Short videos", "Replies"],
    pictures: [{ src: "", caption: "Content calendar" }, { src: "", caption: "Social post samples" }],
  },
  "digital-marketing": {
    summary: "Campaigns aimed at the customers you want.",
    more: "We plan and run paid and email campaigns, then report what they brought in.",
    examples: ["Ads for a clinic shown to people nearby", "A holiday promo for an online shop", "An email offer to past customers"],
    included: ["Paid campaigns", "Email", "Result reports"],
    pictures: [{ src: "", caption: "Ad campaign sample" }, { src: "", caption: "Campaign results report" }],
  },
};
