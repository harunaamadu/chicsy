import type { ProductCardData } from "../types";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: ProductCardData[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            priority={i < 4}
            showMeta
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
          />
        </li>
      ))}
    </ul>
  );
}
