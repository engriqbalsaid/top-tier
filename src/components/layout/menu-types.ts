import type { ReactNode } from "react";

// Service menu data prepared on the server (Header), so the client menus don't
// bundle the full services data.
export interface MenuGroup {
  title: string;
  items: { slug: string; label: string; icon: ReactNode }[];
}
