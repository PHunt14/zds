import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.logo}>ZDS</span>
          <p className={styles.tagline}>
            Custom web solutions built to grow your business.
          </p>
        </div>
        <div className={styles.links}>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>
        <p className={styles.copyright}>
          &copy; {currentYear} Zion Digital Services. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
