// src/data/posts.js
export const posts = [
  {
    slug: "battery-degradation",
    title: "🔋 Understanding Lithium-Ion Battery Degradation",
    summary:
      "In this post, I break down how temperature, current, and cycles affect battery life...",
    content: `
Lithium-ion batteries degrade over time due to:
- High temperatures
- Overcharging
- High discharge rates
`,
    author: "John Doe",
    date: "2024-07-30",
    tags: ["battery", "degradation", "EV"],
    category: "Batteries",
  },
  {
    slug: "ev-charging",
    title: "⚡ EV Charging Explained",
    summary:
      "AC vs. DC fast charging, battery SOC limits, and how charging affects your battery...",
    content: `
EVs can charge via:
- **AC** (slower but more available)
- **DC** (faster but requires special infrastructure)
`,
    author: "Jane Smith",
    date: "2024-07-28",
    tags: ["ev", "charging"],
    category: "EVs",
  },
];
