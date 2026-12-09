import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandColumn}>
          <h3 className={styles.logo}>RiffLink</h3>
          <p className={styles.tagline}>
            Платформа №1 для пошуку сесійних гітаристів та запису живого звуку.
          </p>
        </div>

        <div className={styles.contactsColumn}>
          <h4 className={styles.columnTitle}>Контакти & Соцмережі</h4>
          <div className={styles.links}>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              📷 Instagram: <span className={styles.highlight}>@rifflink_dev</span>
            </a>
            <a href="mailto:contact@rifflink.com" className={styles.link}>
              ✉️ Email: <span className={styles.highlight}>contact@rifflink.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} RiffLink. Усі права захищено.</p>
      </div>
    </footer>
  );
}