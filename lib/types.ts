export type Degree = "Bachelor" | "Master" | "PhD" | "Diploma" | "Associate";

export type University = {
  id: string;
  slug: string;
  name: string;
  country: string;
  city: string;
  website?: string | null;
  logoUrl?: string | null;
  description?: string | null;
  ranking?: string | null;
  type: string;
  isFeatured: boolean;
  programsCount: number;
  programs?: Program[];
};

export type Program = {
  id: string;
  slug: string;
  name: string;
  degree: Degree;
  duration: string;
  durationMonths: number;
  language: string;
  intake: string[];
  tuitionFee: number;       // annual, USD-equivalent
  tuitionDisplay: string;
  scholarship: boolean;
  scholarshipNote?: string;
  universityId: string;
  universityName: string;
  universityInitials: string;
  universityColor: string;  // tailwind bg colour token
  universityLogo?: string | null;     // uploaded logo URL from backend
  universityWebsite?: string | null;  // used to derive favicon fallback
  country: string;
  city: string;
  description: string;
  tags: string[];
  featured: boolean;
  ranking?: string;
};

export type SortOption     = "relevance" | "fee-asc" | "fee-desc" | "duration-asc" | "name-asc";
export type ViewMode       = "grid" | "list";
export type FeeRange       = "any" | "under5k" | "5k-10k" | "10k-20k" | "over20k";
export type DurationBracket = "any" | "short" | "2-3y" | "4y" | "5plus";

export type ActiveFilters = {
  q:             string;
  countries:     string[];
  degrees:       string[];
  university:    string;
  feeRange:      FeeRange;
  durationRange: DurationBracket;
  intakes:       string[];
  languages:     string[];
  scholarship:   boolean;
  sort:          SortOption;
  page:          number;
  view:          ViewMode;
};

export const DEFAULT_FILTERS: ActiveFilters = {
  q:             "",
  countries:     [],
  degrees:       [],
  university:    "",
  feeRange:      "any",
  durationRange: "any",
  intakes:       [],
  languages:     [],
  scholarship:   false,
  sort:          "relevance",
  page:          1,
  view:          "grid",
};

/** Programs shown per "Load more" step. */
export const PAGE_SIZE = 18;

export type BlogCategory = {
  id: string;
  name: string;
  slug: string;
  color: string;
  description?: string | null;
  postsCount?: number;
};

export type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  featuredImage?: string | null;
  category?: BlogCategory | null;
  author?: { id: string; name: string } | null;
  status: "draft" | "published";
  isFeatured: boolean;
  views: number;
  seoTitle?: string | null;
  seoDescription?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
};
