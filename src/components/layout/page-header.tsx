import Link from "next/link";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export type Crumb = { label: string; href?: string };

const dots =
  "bg-[radial-gradient(circle,var(--border)_1.5px,transparent_1.5px)] bg-[length:14px_14px]";

export function PageHeader({ title, breadcrumbs }: { title: string; breadcrumbs: Crumb[] }) {
  return (
    <div className="relative overflow-hidden bg-muted/60">
      <div aria-hidden className={`absolute -bottom-4 left-[8%] hidden size-24 sm:block ${dots}`} />
      <div aria-hidden className={`absolute -top-2 right-[12%] hidden size-24 sm:block ${dots}`} />

      <div className="relative px-4 py-8 text-center sm:py-12">
        <h1 className="font-semibold text-3xl tracking-tight sm:text-4xl">{title}</h1>

        <Breadcrumb className="mt-3 flex justify-center">
          <BreadcrumbList className="justify-center text-xs">
            {breadcrumbs.map((crumb, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <Fragment key={crumb.label}>
                  <BreadcrumbItem>
                    {last || !crumb.href ? (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link href={crumb.href}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!last && <BreadcrumbSeparator />}
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}