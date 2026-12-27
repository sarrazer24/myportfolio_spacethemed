export type ProjectCategory = "AI" | "Web" | "Mobile";

export type ProjectDetailSection = {
  heading: string;
  body: string;
  flow?: string[];
  chart?: {
    title: string;
    bars: { label: string; value: number; total: number }[];
  }[];
  table?: { head: string[]; rows: string[][] };
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  featured: boolean;
  category: ProjectCategory;
  tags: string[];
  github: string;
  detailSections?: ProjectDetailSection[];
  links?: ProjectLink[];
};
