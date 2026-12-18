import type { Testimonial } from "@/types";

// Real customer reviews, copied word for word from our Google Business Profile.
// Only 5-star reviews are listed (checked 2026-12-09: 12 of the profile's 13 ratings are
// 5 stars; two of those have no written text). The home page shows the first six.
// Spelling mistakes in the original reviews are kept on purpose.
export const testimonials: Testimonial[] = [
  {
    name: "zeryab Imran",
    propertyType: "",
    rating: 5,
    review:
      "I recently used this company for maintenance services and was thoroughly impressed. They were professional, efficient, and handled everything perfectly. Highly recommend their work!",
  },
  {
    name: "Alistair Gilchrist",
    topics: ["painting"],
    propertyType: "",
    rating: 5,
    review: "Very good painting job, good quality and attention to detail, hard working, and professional service.",
  },
  {
    name: "Begoña Albaladejo",
    topics: ["painting"],
    propertyType: "",
    rating: 5,
    review:
      "I originally hired their services to paint the house, but ended up calling them for all kind of jobs around the house. Every time I have an issue, they're my go-to team. They're quick to respond, flexible with my availability, and always deliver high-quality results. They're efficient, tidy, and definitely not the kind of workers who do a rush job—everything they've done has been solid and professionally finished. I trust them completely and 100% recommend their services",
  },
  {
    name: "Madhurima Ray",
    topics: ["painting"],
    propertyType: "Local Guide",
    rating: 5,
    review:
      "Professional, reliable and prompt. I can depend on this team to do a neat, tidy job and also clean up after themselves.\nJobs done:\n- Painting\n- Sink change\n- Bathroom maintenance\n- Carpentry (wardrobe fixing)",
  },
  {
    name: "Sherif Baheeg",
    topics: ["painting"],
    propertyType: "Local Guide",
    rating: 5,
    review:
      "Massively professional they have nad things looks easier and bring all thinsg back as ir should be i felt that i have a smooth painting journey",
  },
  {
    name: "Sohaib Khan",
    propertyType: "",
    rating: 5,
    review:
      "Highly recommended! Top Tier Technical Services provides excellent and reliable tech support. They quickly solve problems",
  },
  {
    name: "Maria Acuna",
    topics: ["painting"],
    propertyType: "",
    rating: 5,
    review: "Really good job, they paint the ceiling the same color we had",
  },
  {
    name: "Ramón Arcos",
    propertyType: "",
    rating: 5,
    review: "Great service and reliable professionals. Trustworthy for any repair at home.",
  },
  {
    name: "Carmen Vonach",
    propertyType: "",
    rating: 5,
    review: "Perfect job\nThank you so much",
  },
  {
    name: "Gerard Bselis",
    propertyType: "Local Guide",
    rating: 5,
    review: "Excellent work! Thank you",
  },
];
