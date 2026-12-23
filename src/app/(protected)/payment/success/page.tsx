import type { Metadata } from "next";
import { PaymentSuccessView } from "@/components/cart/payment-success-view";

export const metadata: Metadata = { title: "Payment Successful | PixelMart" };

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  return (
    <div className="px-4 py-16">
      <PaymentSuccessView sessionId={session_id ?? null} />
    </div>
  );
}