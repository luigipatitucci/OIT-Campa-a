import Link from 'next/link';
import { landingContent } from '../../content/landingContent';
import styles from './Footer.module.css';

export default function Footer() {
  const { footer } = landingContent;
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footerSection}>
      <div className={styles.footerContainer}>
        <div className={styles.footerInfo}>
          <p className={styles.footerText}>{footer.text}</p>
          <p className={styles.footerCopyright}>
            {footer.copyright}
            {footer.links.map((link, index) => (
              <span key={index}>
                {' '}
                <Link
                  href={link.url}
                  className={styles.footerLink}
                >
                  {link.text}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
