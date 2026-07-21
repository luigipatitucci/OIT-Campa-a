import { landingContent } from '../../content/landingContent';
import styles from './Footer.module.css';

export default function Footer() {
  const { footer } = landingContent;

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
                <a
                  href={link.url}
                  className={styles.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.text}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
