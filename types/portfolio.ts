export type Profile = {
  firstName: string;
  lastName: string;
  title: string;
  introduction: string;
  bio: string;
  dateOfBirth: string;
  location: string;
  email: string;
  phone: string;
  avatar: string;
  /** Photographer credit shown in the footer. Remove it when using your own photo. */
  avatarCredit?: { name: string; url: string };
  /** Path in /public or full URL. The Download CV button is hidden while empty. */
  cvUrl: string;
};
export type SkillGroup = {
  type: string;
  category: string;
  items: string[];
};
export type Service = {
  type: string;
  title: string;
  description: string;
  tags: string[];
};
export type Project = {
  name: string;
  source: string;
  domain: string;
  thumbnail: string;
  description: string;
  techStack: string[];
  problem?: string;
  solution?: string;
  result?: string;
  role: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
};
export type WorkExperience = {
  source: string;
  company: string;
  position: string;
  startDate?: string;
  endDate?: string;
  description: string[];
};
export type Review = {
  name: string;
  role: string;
  /** Initials are shown when empty */
  avatar?: string;
  quote: string;
  rating: number;
};
export type Highlight = {
  yearsOfExperience: number;
};
export type ImpactMetric = {
  value: string;
  suffix?: string;
  label: string;
};
export type SocialLinks = Record<'github' | 'linkedin' | 'youtube' | 'email', string>;

export type Portfolio = {
  profile: Profile;
  highlight: Highlight;
  socialLinks: SocialLinks;
  skills: SkillGroup[];
  services: Service[];
  experiences: WorkExperience[];
  impactMetrics: ImpactMetric[];
  projects: Project[];
  reviews: Review[];
};
