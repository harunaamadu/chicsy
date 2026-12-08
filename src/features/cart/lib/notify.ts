import { toast } from "sonner";

import { useUIStore } from "@/stores/ui-store";

export function notifyAddedToCart() {
  toast.success("Added to cart", {
    action: {
      label: "View cart",
      onClick: () => useUIStore.getState().openCart(),
    },
  });
}
