'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          ZDS
        </Link>
        <ul className={styles.navLinks} role="list">
          <li>
            <Link
              href="/"
              className={pathname === '/' ? styles.active : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className={pathname === '/services' ? styles.active : ''}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/clients"
              className={pathname === '/clients' ? styles.active : ''}
            >
              Clients
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className={pathname === '/contact' ? styles.active : ''}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
