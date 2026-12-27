export type Credential = {
  title: string;
  issuer: string;
  date: string;
  link: string;
};

type FeaturedCredential = Credential & {
  sortDate: string;
};

const aiEthics: FeaturedCredential = {
  title: "AI Ethics",
  issuer: "DataCamp",
  date: "2025",
  sortDate: "2025-01",
  link: "https://drive.google.com/file/d/1I_ndf2y9wREFyt4__DRLGigqqcdV-yWO/view?usp=sharing",
};

const languageModels: FeaturedCredential = {
  title: "Large Language Models (LLMs) Concepts",
  issuer: "DataCamp",
  date: "2025",
  sortDate: "2025-01",
  link: "https://drive.google.com/file/d/12ZUc3AxCgFy6kkgJ2gbSZgUx8-otkK4Q/view?usp=sharing",
};

const machineLearning: FeaturedCredential = {
  title: "Understanding Machine Learning",
  issuer: "DataCamp",
  date: "2025",
  sortDate: "2025-01",
  link: "https://drive.google.com/file/d/1YehdBkgY34x-SLVCaEdgww2keRdYzMuB/view?usp=sharing",
};

const aiFundamentals: FeaturedCredential = {
  title: "AI Fundamentals",
  issuer: "DataCamp",
  date: "2025",
  sortDate: "2025-01",
  link: "https://drive.google.com/file/d/1t15qFlGGlPoo1alCxmiuSqAw678sVegd/view?usp=sharing",
};

const generativeAiProfessional: FeaturedCredential = {
  title: "Certified Generative AI Professional",
  issuer: "Oracle Cloud Infrastructure",
  date: "October 2025",
  sortDate: "2025-10",
  link: "https://drive.google.com/file/d/1i0RhP9g1rVN92irfuKihPLw_2PIUcNli/view?usp=drive_link",
};

export const featuredCertificates = [
  aiEthics,
  languageModels,
  machineLearning,
  aiFundamentals,
  generativeAiProfessional,
];

export const courseAchievements: Credential[] = [
  {
    title: "AWS Concepts",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/18LAvTFHPSng6qMgeXcmw7dpRZkA27XkG/view?usp=sharing",
  },
  {
    title: "PostgreSQL Data Functions",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1MNC-exHWJW7XGQQiMdzalWx8f9Ho7qE5/view?usp=sharing",
  },
  {
    title: "Intermediate SQL",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/17QbWs-UORvoqY3AxqVGCx9NeI2xXECHe/view?usp=sharing",
  },
  {
    title: "Introduction to SQL",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1695aGhQqHFioHLwtYOlDg-cn-adOH6Om/view?usp=sharing",
  },
  {
    title: "Cloud Computing",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1dz7pyD28a0Pbf7_qM35KIgfGwM2MIXPy/view?usp=sharing",
  },
  aiEthics,
  {
    title: "Artificial Intelligence",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1hcobIPTVrkYYjBACEmToSWkAhweC3rox/view?usp=sharing",
  },
  {
    title: "Understanding ChatGPT",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1rKF9StzmudbVVrTgJ1_2_isZVflLYsln/view?usp=sharing",
  },
  languageModels,
  {
    title: "Generative AI Concepts",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1vetc0nFj58fOzMK2p_4sHAIglmk_4koU/view?usp=sharing",
  },
  {
    title: "Cleaning Data with Generative AI",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1dDqAV4lPh1PSx7uGtpK2WOYHYDubWN66/view?usp=sharing",
  },
  machineLearning,
  {
    title: "Intermediate Python",
    issuer: "DataCamp",
    date: "2025",
    link: "https://drive.google.com/file/d/1sSzv5XewOBeai1esQv5r3ckGrwRyP3w5/view?usp=sharing",
  },
  {
    title: "Introduction to Python",
    issuer: "DataCamp",
    date: "2024",
    link: "https://drive.google.com/file/d/1w0maP1MxV23yQ3uJuwtA2clD9y7tOatC/view?usp=sharing",
  },
];

export const officialCertificates: Credential[] = [
  generativeAiProfessional,
  {
    title: "Future of AI",
    issuer: "BlueDot Impact",
    date: "2026",
    link: "https://drive.google.com/file/d/1JLHMkX2_wDea_t6onqxCMGFp_AG_p-mJ/view?usp=sharing",
  },
  aiFundamentals,
];

export const eventParticipation: Credential[] = [
  {
    title: "Hackathon Participation - Forsatic",
    issuer: "Algérie Télécom",
    date: "2026",
    link: "https://drive.google.com/file/d/1HLl-UWkOSX7TgDYAJtx9Gh4mgYd-ga3m/view?usp=drive_link",
  },
  {
    title: "Datathon Participation - AlphaAI (3rd edition)",
    issuer: "Alphabit Club",
    date: "2025",
    link: "https://drive.google.com/file/d/1dR2muITqBBxx4eRQfaMEQBKp9mw5bpHx/view?usp=sharing",
  },
  {
    title: "Hackathon Participation - DevFest Algiers 2024",
    issuer: "GDG Algiers",
    date: "2024",
    link: "https://drive.google.com/file/d/1ZjNUpMf6JFE9xAN4LgwtVqkC2O5qzLWW/view?usp=sharing",
  },
];
