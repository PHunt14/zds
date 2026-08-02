import styles from './page.module.css';

export const metadata = {
  title: 'Clients | Zion Digital Services',
  description:
    'Current clients and projects built by Zion Digital Services.',
};

export default function ClientsPage() {
  return (
    <div className={styles.clients}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <h1>Our Clients</h1>
          <p className={styles.subtitle}>
            Businesses we&apos;ve built for and continue to support.
          </p>
        </div>
      </section>

      {/* Client Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.clientGrid}>
            <a
              href="https://thespasynergy.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clientCard}
            >
              <h2 className={styles.clientName}>The Spa Synergy</h2>
              <p className={styles.clientDescription}>
                Custom booking platform for a multi-service spa business.
                Online scheduling, payment processing, and staff management.
              </p>
              <span className={styles.clientLink}>
                thespasynergy.com &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
