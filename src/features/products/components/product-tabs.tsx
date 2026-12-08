"use client";

import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  description: ReactNode;
  additionalInfo: ReactNode;
  reviews: ReactNode;
  reviewCount: number;
};

const trigger =
  "h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 pb-3 pt-0 text-base text-muted-foreground shadow-none hover:text-foreground data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:border-foreground dark:data-[state=active]:bg-transparent sm:text-lg";

export function ProductTabs({
  description,
  additionalInfo,
  reviews,
  reviewCount,
}: Props) {
  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList variant="line">
        <TabsTrigger value="description">
          Description
        </TabsTrigger>
        <TabsTrigger value="additional">
          Additional Information
        </TabsTrigger>
        <TabsTrigger value="reviews">
          Review ({reviewCount})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="pt-8">
        {description}
      </TabsContent>
      <TabsContent value="additional" className="pt-8">
        {additionalInfo}
      </TabsContent>
      <TabsContent value="reviews" className="pt-8">
        {reviews}
      </TabsContent>
    </Tabs>
  );
}
