import { PRICES, SCENTS, rm } from "@/lib/catalog";
import { DEALER_CONTACT_HREF } from "@/lib/site";
import { asset } from "@/lib/asset";

export function Scents() {
  return (
    <section id="scents" className="wrap section">
      <h2>Four scents, made like fine perfume</h2>
      <div className="grid">
        {SCENTS.map((s) => (
          <div key={s.id} className="card">
            <div className="band" style={{ background: s.band }} />
            <div className="body">
              <h3>{s.name}</h3>
              <span className="small">{s.notes}</span>
              <span style={{ fontSize: 15 }}>{s.mood}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SHOTS = [
  { src: asset("/images/bar-champagne-cafe.jpg"), alt: "Hand holding a brushed champagne Nozé Bar at a marble café table, with a car key and espresso", caption: "Brushed champagne" },
  { src: asset("/images/bar-grey-night.jpg"), alt: "Smoked grey Nozé Bar on a sedan sun visor at night, city lights behind", caption: "Smoked grey" },
  { src: asset("/images/bar-bone-golden-hour.jpg"), alt: "Bone enamel Nozé Bar on an SUV sun visor at golden hour", caption: "Bone enamel" },
];

export function Gallery() {
  return (
    <section id="life" className="dark">
      <div className="wrap section">
        <div className="head-row">
          <h2>From the morning coffee to the late drive home</h2>
          <span style={{ fontSize: 15, color: "var(--night-text)" }}>Three finishes, made to sit quietly in any car.</span>
        </div>
        <div className="gallery">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Business() {
  return (
    <section id="business" className="business">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/handover-kit-unboxing.jpg")} alt="Nozé sleeve box with a sage band, half open on a quilted leather car seat, with the Bar on top" loading="lazy" />
        <div className="copy">
          <h2>Handover gifts for car dealers</h2>
          <p className="lede" style={{ maxWidth: 560 }}>
            Give every buyer a Nozé Handover Kit: a Bar, 3 refills and a subscription card. Your logo on the sleeve from
            300 kits. From {rm(PRICES.dealerKitFrom)} a kit.
          </p>
          <a className="btn" href={DEALER_CONTACT_HREF}>Request dealer pricing</a>
        </div>
      </div>
    </section>
  );
}
