import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { ProductDetail } from "../types";

export function AdditionalInfoTable({ product }: { product: ProductDetail }) {
  const sizes = [...new Set(product.variants.map((v) => v.size))].join(", ");

  const rows = [
    { feature: "Material", value: product.material },
    { feature: "Size", value: sizes },
    { feature: "Color", value: product.colors.map((c) => c.name).join(", ") },
    { feature: "Country of Origin", value: product.countryOfOrigin },
    { feature: "Brand", value: product.brand },
  ].filter((r) => r.value);

  return (
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="border-0 bg-primary/75 hover:bg-primary">
            <TableHead className="w-1/3">
              Feature
            </TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.feature} className="even:bg-muted/50">
              <TableCell className="font-medium">{r.feature}</TableCell>
              <TableCell className="text-muted-foreground">{r.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
