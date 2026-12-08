"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Replace with your real measurements (cm)
const rows = [
  { size: "S", chest: "88 - 93", waist: "73 - 78", hips: "90 - 95" },
  { size: "M", chest: "94 - 99", waist: "79 - 84", hips: "96 - 101" },
  { size: "L", chest: "100 - 105", waist: "85 - 90", hips: "102 - 107" },
  { size: "XL", chest: "106 - 111", waist: "91 - 96", hips: "108 - 113" },
  { size: "XXL", chest: "112 - 117", waist: "97 - 102", hips: "114 - 119" },
  { size: "XXXL", chest: "118 - 123", waist: "103 - 108", hips: "120 - 125" },
];

export function SizeGuideDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="link"
          className="h-auto p-0 text-xs font-medium underline"
        >
          View Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Size guide</DialogTitle>
          <DialogDescription>
            Body measurements in centimetres.
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Size</TableHead>
                <TableHead>Chest</TableHead>
                <TableHead>Waist</TableHead>
                <TableHead>Hips</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.size}>
                  <TableCell className="font-medium">{r.size}</TableCell>
                  <TableCell>{r.chest}</TableCell>
                  <TableCell>{r.waist}</TableCell>
                  <TableCell>{r.hips}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
