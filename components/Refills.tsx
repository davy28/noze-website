"use client";

import { useState } from "react";
import { FREQUENCIES, PRICES, SCENTS, rm, scentById, type Frequency, type ScentId } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export default function Refills() {
  const [plan, setPlan] = useState<"sub" | "once">("sub");
  const [every, setEvery] = useState<Frequency>(6);
  const [scentId, setScent] = useState<ScentId>("tea");
  const [done, setDone] = useState("");
  const { add } = useCart();
  const isSub = plan === "sub";
  const scent = scentById(scentId);
  const perYear = Math.round(52 / every);

  const submit = () => {
    if (isSub) {
      add({ kind: "subscription", scent: scentId, every, qty: 1 });
      setDone(`Subscription added: ${scent.name} every ${every} weeks.`);
    } else {
      add({ kind: "refill", scent: scentId, qty: 1 });
      setDone(`Added: ${scent.name} refill.`);
    }
  };

  return (
    <section id="refills" className="dark">
      <div className="wrap refills">
        <div className="copy">
          <h2>Never run out. Refills arrive on your schedule.</h2>
          <p>
            Subscribers pay {rm(PRICES.refillSubscriber)} a cartridge instead of {rm(PRICES.refill)}, with free shipping.
            Change scent, skip or cancel any time.
          </p>
          <ul>
            <li>First month {rm(PRICES.firstMonthSubscriber)} with any Bar</li>
            <li>Pay by card for automatic renewals, or by FPX with a payment link each time</li>
          </ul>
        </div>

        <div className="panel">
          <div className="row">
            {([["sub", "Subscribe and save"], ["once", "One-time purchase"]] as const).map(([id, name]) => (
              <button key={id} type="button" className="opt wide" aria-pressed={plan === id} onClick={() => { setPlan(id); setDone(""); }}>
                {name}
              </button>
            ))}
          </div>

          <div className="group">
            <span className="label">Scent</span>
            <div className="row">
              {SCENTS.map((s) => (
                <button key={s.id} type="button" className="chip" aria-pressed={s.id === scentId} onClick={() => { setScent(s.id); setDone(""); }}>
                  <span className="dot" style={{ background: s.band }} />
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {isSub && (
            <div className="group">
              <span className="label">Deliver every</span>
              <div className="row">
                {FREQUENCIES.map((n) => (
                  <button key={n} type="button" className="opt pill" aria-pressed={n === every} onClick={() => { setEvery(n); setDone(""); }}>
                    {n} weeks
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="sum">
            <div><span>{scent.name} cartridge</span><span>{rm(isSub ? PRICES.refillSubscriber : PRICES.refill)}</span></div>
            <div className="soft"><span>Shipping</span><span>{isSub ? "Free" : rm(PRICES.shippingOneOff)}</span></div>
            <div className="soft">
              <span>{isSub ? `About ${perYear} refills a year` : "Single cartridge"}</span>
              <span>{isSub ? `${rm(perYear * PRICES.refillSubscriber)} a year` : `${rm(PRICES.refill + PRICES.shippingOneOff)} total`}</span>
            </div>
          </div>

          <button type="button" className="btn btn-gold" onClick={submit}>
            {isSub ? `Start subscription, every ${every} weeks` : "Add refill to cart"}
          </button>
          <p className="small" style={{ color: "var(--night-text)" }} aria-live="polite">{done}</p>
        </div>
      </div>
    </section>
  );
}
