import styles from './page.module.css';

export default function ContactPage() {
  return (
    <div className={styles.contact}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <h1>Get in Touch</h1>
          <p className={styles.subtitle}>
            Ready to talk about your project? Reach out and let&apos;s start a
            conversation.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container">
          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <h3>Email</h3>
              <p>
                <a href="mailto:patrick@fortinbras.net">patrick@fortinbras.net</a>
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>Phone</h3>
              <p>
                <a href="tel:+12403670395">(240) 367-0395</a>
              </p>
            </div>

            <div className={styles.infoCard}>
              <h3>Free Consultation</h3>
              <p>
                Initial consultations are always free. Let&apos;s figure out
                what you need before any commitment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
