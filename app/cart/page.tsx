"use client";

import Link from "next/link";
import { PRICES, finishById, rm, scentById } from "@/lib/catalog";
import { linePrice, useCart, type CartLine } from "@/lib/cart";

function describe(line: CartLine) {
  const scent = scentById(line.scent).name;
  if (line.kind === "bar") return { title: `${finishById(line.finish).name} Bar`, sub: `With a ${scent} cartridge` };
  if (line.kind === "refill") return { title: `${scent} refill`, sub: "One-time purchase" };
  return { title: `${scent} refill subscription`, sub: `Every ${line.every} weeks, free shipping` };
}

export default function CartPage() {
  const { lines, remove } = useCart();
  const hasOneOff = lines.some((l) => l.kind !== "subscription");
  const hasSub = lines.some((l) => l.kind === "subscription");
  const hasBar = lines.some((l) => l.kind === "bar");
  const subtotal = lines.reduce((n, l) => n + linePrice(l), 0);
  // Subscriptions ship free; a Bar or one-off refill order pays flat shipping.
  const shipping = hasOneOff && !hasSub ? PRICES.shippingOneOff : 0;
  // With a Bar in the order, the first subscription delivery costs RM9 instead of RM19.
  const firstMonthDiscount = hasSub && hasBar ? PRICES.refillSubscriber - PRICES.firstMonthSubscriber : 0;

  return (
    <section className="wrap cart">
      <h1>Your cart</h1>

      {lines.length === 0 ? (
        <>
          <p className="lede">Your cart is empty.</p>
          <Link href="/#build" className="btn" style={{ alignSelf: "flex-start" }}>Build your Bar</Link>
        </>
      ) : (
        <>
          <div>
            {lines.map((line, i) => {
              const d = describe(line);
              return (
                <div key={i} className="cart-line">
                  <div className="what">
                    <strong>{d.title}{line.qty > 1 ? ` × ${line.qty}` : ""}</strong>
                    <span className="small">{d.sub}</span>
                  </div>
                  <div className="row" style={{ gap: 16 }}>
                    <span>{rm(linePrice(line))}{line.kind === "subscription" ? " / delivery" : ""}</span>
                    <button type="button" className="link-btn" onClick={() => remove(i)}>Remove</button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sum" style={{ borderColor: "var(--line)" }}>
            <div><span>Shipping</span><span>{shipping ? rm(shipping) : "Free"}</span></div>
            {hasSub && hasBar && (
              <div><span>First month with a Bar</span><span>−{rm(firstMonthDiscount)}</span></div>
            )}
          </div>
          <div className="total"><span>Total today</span><span>{rm(subtotal + shipping - firstMonthDiscount)}</span></div>

          <p className="notice">
            Checkout is not open yet. Nozé launches in July 2027. Card payments for subscriptions and FPX for one-off
            orders will be added before launch.
          </p>
          <button type="button" className="btn" disabled style={{ alignSelf: "flex-start" }}>Checkout coming soon</button>
        </>
      )}
    </section>
  );
}
