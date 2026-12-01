import { Mic2 } from "lucide-react";

export const projects = [
  {
    slug: "plimsoll",
    title: "Plimsoll",
    tagline: "See exactly where your reps lose deals. Live AI buyer calls, then a precise diagnosis of every missed moment.",
    description:
      "A multi-agent voice system where separate models handle the live buyer persona, the coach, scenario generation, and post-call feedback. The call generates the signal; the feedback engine turns that signal into a specific, actionable diagnosis. Built with Python/Flask, orchestrated on Render, and proxied through Netlify serverless functions.",
    link: "https://www.useplimsoll.com",
    icon: Mic2,
    image: "/plimsoll-background.png",
    stats: [
      { label: "Stack", value: "Python, Flask, Postgres" },
      { label: "Voice", value: "Deepgram + Cartesia" },
      { label: "LLMs", value: "GPT-4o + Claude" },
      { label: "Cost", value: "~¢10 per coached call" },
    ],
  },
] as const;

export type Project = (typeof projects)[number];
