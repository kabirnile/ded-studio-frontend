export interface ShowcaseCarouselItem {
  id: string;
  category: string;
  title: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  durationLabel: string;
  aspectClass: string;
}

export const SHOWCASE_CAROUSEL_ITEMS: ShowcaseCarouselItem[] = [
  {
    id: "workspace-demos",
    category: "Product Demos",
    title: "Product & Workspace Demos",
    description: "Highlight multi-panel workflows with crisp auto-zooms and smooth pointer tracking.",
    videoSrc: "/videos/showcase/showcase-notion.mp4",
    posterSrc: "/images/posters/showcase-notion.webp",
    durationLabel: "0:13",
    aspectClass: "aspect-video",
  },
  {
    id: "interactive-slides",
    category: "Presentations",
    title: "Interactive Slide Decks",
    description: "Turn crisp deck transitions and UI edits into studio-grade launch clips.",
    videoSrc: "/videos/showcase/showcase-pitch.mp4",
    posterSrc: "/images/posters/showcase-pitch.webp",
    durationLabel: "0:12",
    aspectClass: "aspect-video",
  },
  {
    id: "fintech-flows",
    category: "Launch Clips",
    title: "Fintech & Checkout Flows",
    description: "Keep pricing tables, forms, and live metrics razor-sharp at 60 frames per second.",
    videoSrc: "/videos/showcase/showcase-stripe.mp4",
    posterSrc: "/images/posters/showcase-stripe.webp",
    durationLabel: "0:06",
    aspectClass: "aspect-video",
  },
  {
    id: "design-canvas",
    category: "Design Walkthroughs",
    title: "Design Canvas Walkthroughs",
    description: "Glide cleanly across dense visual editors without jarring jumps or blur.",
    videoSrc: "/videos/showcase/showcase-framer.mp4",
    posterSrc: "/images/posters/showcase-framer.webp",
    durationLabel: "0:06",
    aspectClass: "aspect-[10/7]",
  },
  {
    id: "developer-tutorials",
    category: "Developer Docs",
    title: "Developer & API Tutorials",
    description: "Explain schemas, queries, and dashboards with legible close-up zoom blocks.",
    videoSrc: "/videos/showcase/showcase-supabase.mp4",
    posterSrc: "/images/posters/showcase-supabase.webp",
    durationLabel: "0:16",
    aspectClass: "aspect-video",
  },
  {
    id: "ai-prototyping",
    category: "App Showcases",
    title: "AI App Prototyping",
    description: "Showcase prompt iterations and live code previews inside framed backgrounds.",
    videoSrc: "/videos/showcase/showcase-v0.mp4",
    posterSrc: "/images/posters/showcase-v0.webp",
    durationLabel: "0:16",
    aspectClass: "aspect-video",
  },
  {
    id: "ui-engineering",
    category: "Course Lessons",
    title: "UI Engineering & Docs",
    description: "Teach responsive layouts and component systems with smooth cursor trails.",
    videoSrc: "/videos/showcase/showcase-tailwind.mp4",
    posterSrc: "/images/posters/showcase-tailwind.webp",
    durationLabel: "0:16",
    aspectClass: "aspect-[11/7]",
  },
  {
    id: "feature-launches",
    category: "Social Posts",
    title: "Feature Launch Clips",
    description: "Publish polished release teasers tailored for X, LinkedIn, and YouTube.",
    videoSrc: "/videos/showcase/showcase-calendar.mp4",
    posterSrc: "/images/posters/showcase-calendar.webp",
    durationLabel: "0:16",
    aspectClass: "aspect-video",
  },
  {
    id: "engineering-updates",
    category: "Team Updates",
    title: "Engineering Team Updates",
    description: "Share async code walkthroughs and milestone reviews from Windows 10 & 11.",
    videoSrc: "/videos/showcase/showcase-github.mp4",
    posterSrc: "/images/posters/showcase-github.webp",
    durationLabel: "0:16",
    aspectClass: "aspect-video",
  },
];

export const STUDIO_WALLPAPERS = [
  {
    id: "bloom-cobalt",
    label: "Windows Bloom",
    src: "/images/wallpapers/bloom-cobalt.webp",
    accent: "#0052EE",
  },
  {
    id: "obsidian-night",
    label: "Obsidian Night",
    src: "/images/wallpapers/obsidian-night.webp",
    accent: "#6D9EFD",
  },
  {
    id: "tahoe-dark",
    label: "Deep Horizon",
    src: "/images/wallpapers/tahoe-dark.webp",
    accent: "#38BDF8",
  },
  {
    id: "sonoma-evening",
    label: "Cobalt Dusk",
    src: "/images/wallpapers/sonoma-evening.webp",
    accent: "#818CF8",
  },
  {
    id: "iridescent-wave",
    label: "Iridescent Silk",
    src: "/images/wallpapers/iridescent-wave.webp",
    accent: "#60A5FA",
  },
  {
    id: "energy-prism",
    label: "Studio Prism",
    src: "/images/wallpapers/energy-prism.webp",
    accent: "#3B82F6",
  },
] as const;

export const SUPPORTED_LANGUAGES = [
  "English",
  "Español",
  "Français",
  "Deutsch",
  "Italiano",
  "Nederlands",
  "한국어",
  "日本語",
  "Português (BR)",
  "Tiếng Việt",
  "简体中文",
  "繁體中文",
  "Türkçe",
] as const;
