// SAMPLE projects. Replace these with real ones: change the text, point `image` at a file in
// public/images and set sample to false. They show three to a row, in this order.
export const projects = [
  { name: "AI Assistant", description: "A conversational assistant that answers customer questions around the clock.", image: "/images/project-assistant.webp", sample: true },
  { name: "Fleet Tracker", description: "Real-time routes and delivery tracking for growing logistics teams.", image: "/images/project-fleet.webp", sample: true },
  { name: "Patient Portal", description: "Secure appointments and records for clinics and care teams.", image: "/images/project-patient.webp", sample: true },
  { name: "Online Store", description: "A fast e-commerce platform with inventory and order tracking built in.", image: "/images/project-store.webp", sample: true },
  { name: "Booking Platform", description: "Reservations, guest records, and payments in one simple system.", image: "/images/project-booking.webp", sample: true },
  { name: "Finance Dashboard", description: "A clear view of balances, spending, and investments in one place.", image: "/images/project-finance.webp", sample: true },
];

// SAMPLE work shown on the Projects page. `art` picks a drawing from components/projects/ProjectArt.tsx.
// Only a project with a `slug` has a case study page (see caseStudies.ts).
export const work = [
  { name: "Fleet Tracker", category: "Systems", art: "fleet", slug: "fleet-tracker", description: "Real-time routes and delivery tracking for a logistics team." },
  { name: "Business System", category: "Systems", art: "system", slug: "", description: "Projects, materials and payroll in one place, built around how a company works." },
  { name: "Point of Sale", category: "Systems", art: "pos", slug: "", description: "Fast checkout and daily sales at a glance for small shops." },
  { name: "Online Store", category: "Web", art: "store", slug: "", description: "A simple storefront that is quick to load and easy to manage." },
  { name: "Brand Identity", category: "Design", art: "brand", slug: "", description: "A logo, colours and type that look the same everywhere." },
  { name: "Company Website", category: "Web", art: "website", slug: "", description: "A clear site that turns visitors into enquiries." },
] as const;
