import type { ReactNode } from "react";
import { MainProviders } from "@/components/main-providers";
import { buildSearchIndex } from "@/lib/search";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <MainProviders searchIndex={buildSearchIndex()}>{children}</MainProviders>;
}
