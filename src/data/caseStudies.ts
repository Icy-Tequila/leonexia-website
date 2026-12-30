// SAMPLE case study. The story and every figure are made-up examples until a real project replaces them.
export const caseStudies = [
  {
    slug: "fleet-tracker",
    name: "Fleet Tracker",
    title: ["Fleet", "Tracker."],
    category: "Systems",
    summary: "Real-time routes and delivery tracking for a logistics team.",
    details: [
      ["Industry", "Logistics"],
      ["Type", "Web app"],
      ["Services", "UI/UX, Development"],
      ["Platform", "Web and mobile"],
      ["Status", "Sample project"],
    ],
    problem: {
      title: "Dispatch ran on calls and spreadsheets.",
      text: [
        "The team planned routes by hand and checked in with drivers by phone. Customers kept asking where their delivery was, and nobody had a quick answer.",
        "They needed one screen that shows every vehicle, every stop and every delay as it happens.",
      ],
    },
    before: [
      ["3 hrs", "a day spent planning routes by hand"],
      ["5 min", "to find out where one delivery was"],
      ["1", "screen for the whole fleet, our goal"],
    ],
    idea: {
      title: "Show the day at a glance.",
      text: [
        "We started from the dispatcher’s morning: what is late, what is next, who is free. Everything on the first screen answers one of those questions.",
        "Status uses plain colours, the map stays calm, and drivers get the same view on their phone with nothing extra to learn.",
      ],
      tags: ["One screen", "Plain status colours", "Works on any phone"],
    },
    build: [
      ["Design", "Flows for dispatchers and drivers, tried as clickable prototypes first."],
      ["Build", "A web dashboard with a live map, plus a driver view that works on any phone."],
      ["Support", "Training for the team and fixes after launch."],
    ],
    result: {
      title: "A calmer day for dispatch.",
      text: "Routes are planned in minutes, every delivery has a live status, and customers get answers without a phone call.",
      figures: [
        ["80%", "less time planning routes"],
        ["Live", "status on every delivery"],
        ["2 taps", "to reassign a stop"],
        ["100%", "of drivers on one app"],
      ],
    },
  },
];
