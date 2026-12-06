"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { mainNav, type NavItem } from "@/config/site-config";
import { cn } from "@/lib/utils";

function checkActive(item: NavItem, pathname: string, params: URLSearchParams) {
  const [path, query] = item.href.split("?");

  if (query) {
    const wanted = new URLSearchParams(query);
    return (
      pathname === path &&
      [...wanted].every(([key, value]) => params.get(key) === value)
    );
  }
  if (path === "/") return pathname === "/";
  if (path === "/shop") return pathname === "/shop" && !params.get("gender");
  return pathname === path || pathname.startsWith(`${path}/`);
}

/* Shared styles for the top-level items (links and dropdown triggers) */
const topLevel =
  "h-auto bg-transparent p-0 text-[13px] font-medium text-foreground/70 transition-colors hover:bg-transparent hover:text-foreground focus:bg-transparent focus:text-foreground data-[state=open]:bg-transparent data-[state=open]:text-foreground";

const activeStyle =
  "text-foreground underline decoration-gold decoration-2 underline-offset-8";

function NavList({ isActive }: { isActive: (item: NavItem) => boolean }) {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList className="gap-7">
        {mainNav.map((item) => {
          const hasChildren = !!item.children?.length;
          const active =
            isActive(item) || !!item.children?.some((child) => isActive(child));

          return (
            <NavigationMenuItem key={item.href} className="relative">
              {hasChildren ? (
                <>
                  <NavigationMenuTrigger
                    className={cn(topLevel, active && activeStyle)}
                  >
                    {item.label}
                  </NavigationMenuTrigger>

                  <NavigationMenuContent>
                    <ul className="grid w-90 grid-cols-2 gap-1 p-2">
                      {/* Parent page, so "Shop" is still reachable */}
                      <li className="col-span-2">
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md bg-muted/60 px-3 py-2 text-sm font-medium hover:bg-muted"
                          >
                            All {item.label.toLowerCase()}
                          </Link>
                        </NavigationMenuLink>
                      </li>

                      {item.children!.map((child) => (
                        <li key={child.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={child.href}
                              aria-current={
                                isActive(child) ? "page" : undefined
                              }
                              className={cn(
                                "block rounded-md px-3 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-foreground",
                                isActive(child) &&
                                  "bg-muted font-medium text-foreground",
                              )}
                            >
                              {child.label}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(topLevel, active && activeStyle)}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ActiveNav() {
  const pathname = usePathname();
  const params = useSearchParams();
  return <NavList isActive={(item) => checkActive(item, pathname, params)} />;
}

export function MainNav() {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <Suspense fallback={<NavList isActive={() => false} />}>
        <ActiveNav />
      </Suspense>
    </nav>
  );
}
