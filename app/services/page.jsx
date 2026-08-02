import styles from './page.module.css';

export const metadata = {
  title: 'Services | Zion Digital Services',
  description:
    'Web design, booking platforms, and SaaS development. Transparent pricing with clear tiers.',
};

export default function ServicesPage() {
  return (
    <div className={styles.services}>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <h1>Services &amp; Pricing</h1>
          <p className={styles.subtitle}>
            Transparent pricing. No surprises. Pick the tier that matches your
            business.
          </p>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="section">
        <div className="container">
          <div className={styles.tierGrid}>
            {/* Row 1: Starter & Bronze */}
            <div className={styles.tierRow}>
              {/* Starter */}
              <div className={styles.tierCard}>
                <h2 className={styles.tierName}>Starter</h2>
                <p className={styles.tierPrice}>$100<span>/mo</span></p>
                <p className={styles.tierSetup}>$750 one-time setup</p>
                <p className={styles.tierDescription}>
                  A simple 1–2 page site for businesses that just need to exist
                  online. Clean design, fast load, done.
                </p>
                <ul className={styles.tierFeatures}>
                  <li>1–2 page responsive website</li>
                  <li>Simple, clean design</li>
                  <li>Hosting &amp; SSL included</li>
                  <li>Contact info or basic form</li>
                  <li>Security updates</li>
                </ul>
                <a href="/contact" className="btn btn-outline">
                  Get Started
                </a>
              </div>

              {/* Bronze */}
              <div className={styles.tierCard}>
                <h2 className={styles.tierName}>Bronze</h2>
                <p className={styles.tierPrice}>$250<span>/mo</span></p>
                <p className={styles.tierSetup}>$1,000 one-time setup</p>
                <p className={styles.tierDescription}>
                  A clean, fast website for businesses that need a professional
                  online presence without the complexity.
                </p>
                <ul className={styles.tierFeatures}>
                  <li>Custom-designed responsive website</li>
                  <li>Hosting &amp; SSL included</li>
                  <li>Basic SEO setup</li>
                  <li>Contact form</li>
                  <li>Uptime monitoring</li>
                  <li>Security updates</li>
                </ul>
                <a href="/contact" className="btn btn-outline">
                  Get Started
                </a>
              </div>
            </div>

            {/* Row 2: Silver, Gold & Platinum */}
            <div className={styles.tierRow}>
              {/* Silver */}
              <div className={styles.tierCard}>
                <h2 className={styles.tierName}>Silver</h2>
                <p className={styles.tierPrice}>$1,500 – $2,000<span>/mo</span></p>
                <p className={styles.tierSetup}>$2,000 – $5,000 one-time setup</p>
                <p className={styles.tierDescription}>
                  For businesses that need a reliable platform with monitoring and
                  maintenance.
                </p>
                <ul className={styles.tierFeatures}>
                  <li>Hosting &amp; infrastructure (AWS)</li>
                  <li>Uptime monitoring &amp; alerts</li>
                  <li>Dependency &amp; security updates</li>
                  <li>Incident response (24hr SLA)</li>
                  <li>Minor fixes (~5 hrs/mo support)</li>
                </ul>
                <a href="/contact" className="btn btn-outline">
                  Get Started
                </a>
              </div>

              {/* Gold */}
              <div className={`${styles.tierCard} ${styles.featured}`}>
                <h2 className={styles.tierName}>Gold</h2>
                <p className={styles.tierPrice}>$2,500 – $3,500<span>/mo</span></p>
                <p className={styles.tierSetup}>$5,000 – $8,000 one-time setup</p>
                <p className={styles.tierDescription}>
                  Everything in Silver plus active feature development on a
                  monthly retainer.
                </p>
                <ul className={styles.tierFeatures}>
                  <li>Everything in Silver</li>
                  <li>Feature development retainer</li>
                  <li>~10–15 hours/mo development</li>
                  <li>Priority bug fixes</li>
                  <li>Quarterly roadmap planning</li>
                </ul>
                <a href="/contact" className="btn btn-primary">
                  Get Started
                </a>
              </div>

              {/* Platinum */}
              <div className={styles.tierCard}>
                <h2 className={styles.tierName}>Platinum</h2>
                <p className={styles.tierPrice}>$4,000 – $5,000<span>/mo</span></p>
                <p className={styles.tierSetup}>$10,000+ one-time setup</p>
                <p className={styles.tierDescription}>
                  White-glove service. Priority support, analytics reporting, and
                  hands-on onboarding.
                </p>
                <ul className={styles.tierFeatures}>
                  <li>Everything in Gold</li>
                  <li>Priority support</li>
                  <li>Analytics &amp; monthly reporting</li>
                  <li>User onboarding &amp; training</li>
                  <li>Dedicated communication channel</li>
                </ul>
                <a href="/contact" className="btn btn-outline">
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className={`section ${styles.addonsSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Available Add-ons</h2>
          <p className={styles.addonsDescription}>
            Enhance any tier with additional features. Additional charges apply
            based on scope.
          </p>
          <div className={styles.addonsGrid}>
            <div className={styles.addonCard}>
              <h3>Blog / CMS Integration</h3>
              <p>Manage your own content with an easy-to-use publishing system.</p>
              <p className={styles.addonPrice}>From $500 setup</p>
            </div>
            <div className={styles.addonCard}>
              <h3>E-commerce (Basic)</h3>
              <p>Product listings, cart, and checkout for small catalogs.</p>
              <p className={styles.addonPrice}>From $1,500 setup + $100/mo</p>
            </div>
            <div className={styles.addonCard}>
              <h3>SEO Optimization Package</h3>
              <p>Technical SEO audit, metadata, structured data, and sitemap setup.</p>
              <p className={styles.addonPrice}>From $500</p>
            </div>
            <div className={styles.addonCard}>
              <h3>Analytics Dashboard</h3>
              <p>Custom reporting dashboard with traffic, conversions, and insights.</p>
              <p className={styles.addonPrice}>From $300 setup + $50/mo</p>
            </div>
            <div className={styles.addonCard}>
              <h3>Email Marketing Integration</h3>
              <p>Newsletter signup, drip campaigns, and audience segmentation.</p>
              <p className={styles.addonPrice}>From $400 setup</p>
            </div>
            <div className={styles.addonCard}>
              <h3>Booking / Scheduling</h3>
              <p>Online appointment booking with calendar sync and notifications.</p>
              <p className={styles.addonPrice}>From $1,000 setup + $75/mo</p>
            </div>
            <div className={styles.addonCard}>
              <h3>Custom Domain &amp; Email</h3>
              <p>Domain registration, DNS configuration, and professional email setup.</p>
              <p className={styles.addonPrice}>From $200 setup</p>
            </div>
            <div className={styles.addonCard}>
              <h3>Content Updates</h3>
              <p>Ongoing text, image, and layout updates managed for you.</p>
              <p className={styles.addonPrice}>$75/hr or $200/mo retainer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Setup Fees */}
      <section className={`section ${styles.setupSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Platform Setup</h2>
          <p className={styles.setupDescription}>
            For Silver, Gold, and Platinum tiers — new platform builds start with
            a one-time setup fee based on scope and complexity.
          </p>
          <div className={styles.setupGrid}>
            <div className={styles.setupCard}>
              <h3>Brochure / Marketing Site</h3>
              <p className={styles.setupPrice}>$2,000 – $5,000</p>
              <p>
                Multi-page responsive website with contact forms and CMS
                integration.
              </p>
            </div>
            <div className={styles.setupCard}>
              <h3>Custom Booking Platform</h3>
              <p className={styles.setupPrice}>$5,000 – $8,000</p>
              <p>
                Multi-vendor scheduling, payment processing, staff management,
                and notifications.
              </p>
            </div>
            <div className={styles.setupCard}>
              <h3>Full SaaS Application</h3>
              <p className={styles.setupPrice}>$10,000+</p>
              <p>
                Authentication, dashboards, APIs, integrations, and infrastructure.
                Scoped per project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hourly / Add-ons */}
      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>Additional Development</h2>
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
            Work outside your retainer is billed hourly.
          </p>
          <div className={styles.hourlyGrid}>
            <div className={styles.hourlyCard}>
              <h3>Standard Rate</h3>
              <p className={styles.hourlyPrice}>$125 – $150/hr</p>
            </div>
            <div className={styles.hourlyCard}>
              <h3>Loyalty / Referral Rate</h3>
              <p className={styles.hourlyPrice}>$100/hr</p>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Program */}
      <section className={`section ${styles.referralSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Referral Program</h2>
          <p className={styles.referralDescription}>
            Bring in new clients, save on your monthly rate. No cap — earn enough
            referrals and your service could be free.
          </p>
          <div className={styles.referralGrid}>
            <div className={styles.referralCard}>
              <h3>Standard Referral</h3>
              <p>Any signed client</p>
              <p className={styles.referralDiscount}>5% off monthly</p>
            </div>
            <div className={styles.referralCard}>
              <h3>Same-Level Referral</h3>
              <p>Client at $800+/mo</p>
              <p className={styles.referralDiscount}>10% off monthly</p>
            </div>
          </div>
          <p className={styles.referralNote}>
            Discounts remain active while the referred client is active.
            Compounds with each referral. Referral must sign and pay for at
            least 3 months to count.
          </p>
        </div>
      </section>
    </div>
  );
}
