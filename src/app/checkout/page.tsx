import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = { title: "تکمیل خرید و پرداخت" };

export default function CheckoutPage() {
  return <CheckoutView />;
}
