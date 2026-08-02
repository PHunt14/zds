import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>
            Web Solutions That <span className={styles.highlight}>Work</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Custom websites, booking platforms, and SaaS applications built with
            modern frameworks and cloud infrastructure. From concept to launch.
          </p>
          <div className={styles.heroCta}>
            <a href="/services" className="btn btn-primary">
              View Services
            </a>
            <a href="/contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>What We Build</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <h3>Custom Websites</h3>
              <p>
                Responsive, fast, and built to convert. Every site is designed
                from scratch to fit your brand and business goals — no templates,
                no page builders.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Booking Platforms</h3>
              <p>
                Multi-vendor scheduling, online payments, and automated
                notifications. Custom logic your business actually needs, not
                a one-size-fits-all plugin.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>SaaS Applications</h3>
              <p>
                Full-stack cloud applications with authentication, dashboards,
                and APIs. Built on modern infrastructure and scalable from day
                one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why ZDS */}
      <section className={`section ${styles.whySection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Zion Digital Services</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyItem}>
              <h3>No Cookie-Cutter Templates</h3>
              <p>
                Every project is built from scratch to match your business model.
                Your site should work the way you work, not the other way around.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3>Modern Tech Stack</h3>
              <p>
                Next.js, React, AWS — enterprise-grade tools at small business
                prices. Fast, secure, and built to last.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3>Ongoing Partnership</h3>
              <p>
                Not a one-and-done shop. We maintain, monitor, and evolve your
                platform as your business grows.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3>Transparent Pricing</h3>
              <p>
                Clear tiers, no hidden fees, and referral discounts that reward
                loyalty. You always know what you're paying for.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <h2>Ready to Build Something?</h2>
          <p>
            Let&apos;s talk about what your business needs and figure out the
            right solution together. No commitment, no pressure.
          </p>
          <a href="/contact" className="btn btn-primary">
            Start a Conversation
          </a>
        </div>
      </section>
    </div>
  );
}
