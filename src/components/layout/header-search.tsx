"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";

export function HeaderSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const q = query.trim();
    if (!q) return;

    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <Drawer open={open} onOpenChange={setOpen} direction="top">
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Search">
          <Search className="size-4.5" />
        </Button>
      </DrawerTrigger>

      <DrawerContent className="px-4 pb-6 sm:max-w-lg mx-auto">
        <DrawerTitle className="sr-only">Search products</DrawerTitle>

        <form
          onSubmit={onSubmit}
          className="mx-auto flex w-full max-w-lg items-center gap-2 pt-4"
        >
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search everyday essentials..."
            aria-label="Search products"
          />

          <Button type="submit" disabled={!query.trim()}>
            Search
          </Button>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
