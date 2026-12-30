// The questions in the "Request a Proposal" pop-up. Change the wording and choices here.
export type Question = {
  id: string;
  label: string;
  placeholder: string;
  many?: boolean; // true: the visitor can pick more than one
  options: string[];
};

export const steps: { title: [string, string]; questions: Question[] }[] = [
  {
    title: ["Tell us what", "you're looking for."],
    questions: [
      { id: "industry", label: "What industry is your business in?", placeholder: "Select your industry", options: ["Finance", "Healthcare", "E-commerce", "Manufacturing", "Logistics", "Construction", "Travel & Tourism", "Technology", "Food & Beverage", "Real Estate", "Other"] },
      { id: "help", label: "What can we help you with?", placeholder: "Select all that apply", many: true, options: ["Design (UI/UX, web, branding)", "Build (websites, apps, business systems)", "Automation and integrations", "Grow (SEO, social, marketing)"] },
      { id: "goal", label: "What are you hoping to achieve?", placeholder: "Select all that apply", many: true, options: ["Launch a new product", "Improve an existing system", "Automate manual work", "Get more traffic and customers", "Refresh our brand"] },
    ],
  },
  {
    title: ["Tell us about", "your project."],
    questions: [
      { id: "stage", label: "Where are you with the project?", placeholder: "Select your current stage", options: ["Just an idea", "Planning and researching", "Ready to start building", "Already in progress", "Improving an existing product"] },
      { id: "budget", label: "What is your estimated budget?", placeholder: "Select a budget range", options: ["Under PHP 100,000", "PHP 100,000 to 300,000", "PHP 300,000 to 750,000", "PHP 750,000 to 1.5M", "Over PHP 1.5M", "Not sure yet"] },
      { id: "timeframe", label: "When would you like to get started?", placeholder: "Select a timeframe", options: ["As soon as possible", "Within 1 month", "1 to 3 months", "3 to 6 months", "Just exploring"] },
    ],
  },
  {
    title: ["How can we", "reach you?"],
    questions: [
      { id: "hear", label: "How did you hear about us?*", placeholder: "Select all that apply", many: true, options: ["Google search", "Facebook or Instagram", "LinkedIn", "Referral from a friend or colleague", "Event or conference", "Other"] },
    ],
  },
];

export const promises = [
  ["The Right Solution for You", "We'll suggest solutions that fit your business, goals, and needs."],
  ["What This Project Includes", "Get a clear idea of what's included in your project and what we'll deliver."],
  ["Costs & Timeline", "Know the estimated cost and how long your project may take."],
];
