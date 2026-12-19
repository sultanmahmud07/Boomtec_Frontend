import type { Metadata } from "next";
import { ProductsPageView } from "@/components/pages/products-page-view";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Boomtec's complete industrial power products: magnetic-bearing and reaction axial-flow ORC turbines, saturated & back-pressure steam turbines, explosion-proof natural gas expanders, special process & energy storage turbines, oil-free mag-lev compressors & chillers, and CGT gas turbines.",
};

export default function ProductsPage() {
  return <ProductsPageView />;
}
