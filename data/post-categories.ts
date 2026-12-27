export const postCategories = [
  "All",
  "Tech & AI",
  "Photography",
  "Life & Vlogs",
] as const;

export type PostCategory = (typeof postCategories)[number];
