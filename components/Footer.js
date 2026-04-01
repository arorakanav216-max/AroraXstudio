import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.contactContainer}>
        <a href="tel:9317980869" className={styles.link}>
          9317980869
        </a>
        <span className={styles.separator}>|</span>
        <a href="mailto:aroraxstudios@gmail.com" className={styles.link}>
          aroraxstudios@gmail.com
        </a>
        <span className={styles.separator}>|</span>
        <a href="https://instagram.com/kanav.ar5" target="_blank" rel="noopener noreferrer" className={styles.link}>
          @kanav.ar5
        </a>
      </div>
    </footer>
  );
}
