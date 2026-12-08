"use client";

import { useState } from "react";
import { FINISHES, PRICES, SCENTS, finishById, rm, scentById, type FinishId, type ScentId } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export default function BarBuilder() {
  const [finishId, setFinish] = useState<FinishId>("champagne");
  const [scentId, setScent] = useState<ScentId>("tea");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const finish = finishById(finishId);
  const scent = scentById(scentId);

  return (
    <section id="build" className="wrap builder">
      <div className="stage" style={{ background: finish.stage }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={finish.photo} alt={finish.photoAlt} />
        <div className="stage-tag">
          <span className="dot" style={{ background: scent.band }} />
          {finish.name} · {scent.name}
        </div>
      </div>

      <div className="builder-copy">
        <h1>Your quiet room, on the move.</h1>
        <p className="lede">A slim metal scent bar for your sun visor. Pick a finish and a fine-fragrance scent. Refill in five seconds.</p>

        <div className="group">
          <span className="label">Finish: {finish.name}</span>
          <div className="row" style={{ gap: 12 }}>
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                className="swatch"
                aria-pressed={f.id === finishId}
                aria-label={f.name}
                style={{ background: f.swatch }}
                onClick={() => { setFinish(f.id); setAdded(false); }}
              />
            ))}
          </div>
        </div>

        <div className="group">
          <span className="label">Scent: {scent.name}</span>
          <div className="row">
            {SCENTS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={s.id === scentId}
                onClick={() => { setScent(s.id); setAdded(false); }}
              >
                <span className="dot" style={{ background: s.band }} />
                {s.name}
              </button>
            ))}
          </div>
          <span className="small">{scent.notes}</span>
        </div>

        <div className="row" style={{ gap: 18, paddingTop: 6 }}>
          <span className="price">{rm(PRICES.barKit)}</span>
          <span className="small">Bar + 1 cartridge</span>
          <button
            type="button"
            className="btn"
            onClick={() => { add({ kind: "bar", finish: finishId, scent: scentId, qty: 1 }); setAdded(true); }}
          >
            Add to cart
          </button>
        </div>
        <p className="added" aria-live="polite">{added ? `Added: ${finish.name} Bar with ${scent.name}.` : ""}</p>
      </div>
    </section>
  );
}
