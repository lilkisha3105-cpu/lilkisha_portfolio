import { ExperienceEntry, SkillGroup, SocialLink, Work } from "@/types";

/**
 * SITE-WIDE IDENTITY
 * Replace these with the real name, role and copy.
 */
export const SITE = {
  name: "Thông Nguyễn",
  role: "Editor / Filmmaker",
  tagline:
    "I cut and shoot stories that hold still long enough to feel something.",
  location: "Based in HO CHI MINH City, VietNam",
  email: "lil.kisha3105@gmail.com",
};

/**
 * SELECTED WORKS
 * Four featured projects. `poster` and `video` point at files you should
 * drop into /public/works — this template renders a clean title-card
 * placeholder when no image is present so nothing breaks out of the box.
 */
export const WORKS: Work[] = [
  {
    id: "VLOG PHU QUY",
    index: "01",
    title: "VLOG PHU QUY",
    category: "VLOG",
    year: "7/2026",
    role: "Editor",
    poster: "works/intromrmsc_full.mp4",
    video: "works/intromrmsc_full.mp4",
    tone: "ink",
  },
  {
    id: "VLOG PHU QUY 2",
    index: "02",
    title: "VLOG DAY 14",
    category: "MUSIC VIDEO",
    year: "4/2026",
    role: "Editor",
    poster: "/works/intro_day14_full.mp4",
    video: "works/intro_day14_full.mp4",
    tone: "ink",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    label: "Edit",
    items: ["Premiere Pro", "DaVinci Resolve" ],
  },
  {
    label: "Finish",
    items: ["After Effects", "DaVinci Color"],
  },
];
 
export const EXPERIENCE: ExperienceEntry[] = [
  { role: "Senior Editor", org: "Pixel Art", period: "2025-2026" },
  { role: "Freelance Editor / DP", org: "Self-employed", period: "2025-2026" },
  { role: "Assistant Editor", org: "VINATABA 2026", period: "Jan 2026-Jul 2026" },
];

export const SOCIALS: SocialLink[] = [
  { label: "Email", href: "mailto:lil.kisha3105@gmail.com", handle: "lil.kisha3105@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/lilkissha3105/", handle: "@lil.kissha3105" },
];
