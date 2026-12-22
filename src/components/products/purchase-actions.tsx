"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingCart, Zap } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { addToCart, useCart, type CartItem } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export function PurchaseActions({ item }: { item: CartItem }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const cart = useCart();

  const user = session?.user;
  const inCart = cart.some((c) => c.productId === item.productId);

  const canProceed = (): boolean => {
    if (!user) {
      toast.info("Please login to continue");
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return false;
    }
    const role = (user.role as string | undefined) ?? "buyer";
    if (role !== "buyer") {
      toast.error("Only buyer accounts can purchase products");
      return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!canProceed()) return;
    addToCart(item);
    toast.success("Added to cart");
  };

  const handleBuyNow = () => {
    if (!canProceed()) return;
    addToCart(item);
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        size="lg"
        className="flex-1 transition-transform hover:-translate-y-0.5"
        onClick={handleBuyNow}
        isDisabled={isPending}
      >
        <Zap className="size-4" />
        Buy Now
      </Button>

      {inCart ? (
        <Link
        href="/cart"
        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-input bg-background px-6 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
        <ShoppingCart className="size-4" />
        View Cart
        </Link>

      ) : (
        <Button
          size="lg"
          variant="outline"
          className="flex-1 transition-transform hover:-translate-y-0.5"
          onClick={handleAdd}
          isDisabled={isPending}
        >
          <ShoppingCart className="size-4" />
          Add to Cart
        </Button>
      )}
    </div>
  );
}