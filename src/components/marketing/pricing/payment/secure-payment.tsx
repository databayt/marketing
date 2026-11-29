"use client";

// Secure Payment section ported from hogwarts
// (src/components/saas-marketing/pricing/secure-payment.tsx).
import Image from "next/image";

import { useTranslations } from "@/lib/use-translations";

// Static files, not inline components: the old brand-icons.tsx embedded PNGs as base64 inside
// JSX SVGs (931 KB) that shipped in both the HTML and the client bundle.
const paymentMethods = [
  { name: "Visa", src: "/marketing/payment/visa.svg" },
  { name: "Mastercard", src: "/marketing/payment/mastercard.svg" },
  { name: "Amex", src: "/marketing/payment/amex.svg" },
  { name: "Apple Pay", src: "/marketing/payment/applepay.svg" },
  { name: "Google Pay", src: "/marketing/payment/googlepay.svg" },
  { name: "PayPal", src: "/marketing/payment/paypal.svg" },
  { name: "Bitcoin", src: "/marketing/payment/bitcoin.svg" },
  { name: "STCPay", src: "/marketing/payment/stcpay.png" },
  { name: "Fawry", src: "/marketing/payment/fawry.png" },
  { name: "Bankak", src: "/marketing/payment/bankak.png" },
  { name: "Mada", src: "/marketing/payment/mada.png" },
  { name: "Tabby", src: "/marketing/payment/tabby.svg" },
  { name: "Tamara", src: "/marketing/payment/tamara.svg" },
];

export default function SecurePayment() {
  const { t } = useTranslations();
  const securePayment = t.marketing.pricing.securePayment;

  return (
    <section className="bg-muted my-8 w-[90%] max-w-5xl rounded-3xl p-8 md:p-12">
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
        {/* Left side - Icon with blue bg */}
        <div className="flex w-full justify-center md:w-[30%]">
          <div className="flex h-52 w-52 items-center justify-center rounded-3xl bg-[#6A9BCC]">
            <Image
              src="/site/secure-payment.svg"
              alt={securePayment?.title || "Secure Payment"}
              width={168}
              height={168}
              className="object-contain"
            />
          </div>
        </div>

        {/* Right side - Content without bg */}
        <div className="flex w-full flex-col gap-4 md:w-[70%]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {securePayment?.title || "Secure Payment"}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              {securePayment?.description ||
                "Your security is our priority. We use industry-leading encryption and security protocols to ensure your payment information is always protected."}
            </p>
          </div>

          {/* Payment Icons Row */}
          <div className="mt-1 -mb-[12px] -ms-[13px] flex flex-wrap items-center">
            {paymentMethods.map(({ name, src }) => (
              <div
                key={name}
                className="-me-[16px] -mb-[4px] flex h-14 w-20 items-center justify-center overflow-visible"
              >
                <img src={src} alt={name} width={290} height={216} loading="lazy" decoding="async" className="h-full w-full" />
              </div>
            ))}
          </div>

          {/* Powered by Stripe */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-muted-foreground text-sm">
              {securePayment?.poweredBy || "Powered by"}
            </span>
            <span className="font-semibold">Stripe</span>
          </div>
        </div>
      </div>
    </section>
  );
}
