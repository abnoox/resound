"use client";

import { createContext, type ReactNode, useContext } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import type { SearchIndex } from "@/lib/search";

const InsideChrome = createContext(false);

/** Header, footer and the toaster the site runs on. Safe to nest. */
export function MainProviders({
  children,
  searchIndex,
}: {
  children: ReactNode;
  /** Built on the server so the header's search stays light in the browser. */
  searchIndex?: SearchIndex;
}) {
  const alreadyWrapped = useContext(InsideChrome);

  if (alreadyWrapped) return <>{children}</>;

  return (
    <InsideChrome.Provider value={true}>
      <SiteHeader searchIndex={searchIndex} />
      {children}
      <SiteFooter />
      <Toaster position="bottom-right" />
    </InsideChrome.Provider>
  );
}
