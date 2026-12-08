"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, siteConfig } from "@/config/site-config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="font-semibold text-xl">
            {siteConfig.properName}.
          </SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile" className="p-2">
          <Accordion type="multiple" className="border-0">
            {mainNav.map((item) =>
              item.children?.length ? (
                <AccordionItem
                  key={item.href}
                  value={item.href}
                  className="border-b-0!"
                >
                  <AccordionTrigger className="px-3 py-3 text-sm font-medium border-0 hover:bg-muted hover:no-underline transition-colors duration-300">
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="pb-1">
                    <ul className="ml-3 border-l pl-2">
                      <li>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm hover:bg-muted no-underline! transition-colors duration-300"
                        >
                          All {item.label.toLowerCase()}
                        </Link>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-md px-3 py-2 text-sm hover:bg-muted no-underline! transition-colors duration-300"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-sm font-medium hover:bg-muted no-underline! transition-colors duration-300"
                >
                  {item.label}
                </Link>
              ),
            )}
          </Accordion>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
