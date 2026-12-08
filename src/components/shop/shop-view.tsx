"use client";

import { useSearchParams } from "next/navigation";
import { ShopBrowser, type SortKey } from "./shop-browser";

/** Reads URL params once and remounts the browser when navigation changes them. */
export function ShopView() {
  const sp = useSearchParams();
  const cat = sp.get("cat");
  const sort = (sp.get("sort") as SortKey) ?? "featured";
  const deal = sp.get("deal") === "1";
  return <ShopBrowser key={sp.toString()} initialCats={cat ? [cat] : []} initialSort={sort} initialDeal={deal} />;
}
