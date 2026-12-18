import styles from "./Opening.module.css";

const updates = [
  ["HC-2611-0417", "Mangalore → Pune", "In transit"],
  ["HC-2611-0388", "Mangalore → Bengaluru", "Delivered"],
  ["HC-2611-0352", "Shanghai → Mangalore", "At customs"],
  ["HC-2611-0341", "Mangalore → Udupi", "Out for delivery"],
  ["HC-2611-0326", "Mangalore → Dubai", "Booked"],
  ["HC-2611-0309", "Chennai → Mangalore", "Delayed"],
];

function StatusTicker() {
  return (
    <div className={styles.ticker} role="region" aria-label="Shipment status updates" tabIndex={0}>
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {updates.map(([id, route, status]) => (
              <li key={id}>
                <b><a href={`/track/${id.toLowerCase()}`} tabIndex={copy ? -1 : 0}>{id}</a></b>
                <span>{route}</span>
                <span>{status}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Opening() {
  return (
    <>
    <section id="opening" className={styles.hero} aria-labelledby="freight-title">
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span>Ocean · Air · Road · Warehousing · Customs</span>
          <span>12.92° N &nbsp;74.80° E &nbsp;·&nbsp; <span data-port-clock>00:00</span> local</span>
        </div>
        <h1 id="freight-title">Freight that keeps<br />its word.</h1>
        <p className={styles.lead}>
          Horizon Cargo moves containers, air cargo and project loads across 42 countries.
          One coordinator, one file and a straight answer at every milestone.
        </p>
        <div className={styles.panel}>
          <form role="search" aria-label="Track a shipment" action="/track">
            <label htmlFor="hero-reference">Track a shipment</label>
            <div className={styles.row}>
              <input id="hero-reference" name="q" required placeholder="Container, B/L or AWB number" />
              <button type="submit">Track</button>
            </div>
          </form>
          <div>
            <span>Need a rate?</span>
            <p>Door-to-door quotes within one business day, any mode.</p>
            <a href="/quote">Get a quote</a>
          </div>
          <div>
            <span className={styles.live}>Live now</span>
            <strong>1,284</strong>
            <small>shipments moving on our network</small>
          </div>
        </div>
      </div>
    </section>
    <StatusTicker />
    </>
  );
}

