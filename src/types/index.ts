export interface Work {
  id: string;
  index: string; // e.g. "01"
  title: string;
  category: string;
  year: string;
  role: string;
  /** Path to a poster / cover image in /public. Replace with real stills. */
  poster: string;
  /** Optional path to a muted looping preview clip in /public. */
  video?: string;
  /** Tone used for the placeholder title card background. */
  tone: "ink" | "line";
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}
