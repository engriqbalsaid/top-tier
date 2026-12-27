import { tx } from "@/i18n/translate";

// The people who write our blog articles. Every article names one of them in its
// byline and in its BlogPosting schema. Painting topics go to Nadem; everything
// else (repairs, AC, plumbing, cleaning, maintenance) goes to Maghaz.
// Keep bios to facts the business has confirmed: name, trade and employer.
export type BlogAuthorId = "maghaz" | "nadem";

export interface BlogAuthor {
  id: BlogAuthorId;
  name: string;
  role: string;
  bio: string;
}

export const blogAuthors: Record<BlogAuthorId, BlogAuthor> = {
  maghaz: {
    id: "maghaz",
    name: tx("Maghaz"),
    role: tx("Handyman"),
    bio: tx("Maghaz is a handyman at Top Tier Technical Services in Dubai, working on everyday repairs and maintenance in villas and apartments."),
  },
  nadem: {
    id: "nadem",
    name: tx("Nadem"),
    role: tx("Painter"),
    bio: tx("Nadem is a painter at Top Tier Technical Services in Dubai, working on interior and exterior painting for homes and businesses."),
  },
};
