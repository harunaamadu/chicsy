import { getNewArrivals } from "@/features/products/queries/get-new-arrivals";

import { NewArrivalsTabs } from "./new-arrivals-tabs";

export async function NewArrivals() {
  const productsByGender = await getNewArrivals();
  return <NewArrivalsTabs productsByGender={productsByGender} />;
}