import styles from './Footer.module.css';

export default function Footer(): React.ReactElement {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        <span className={styles.brand}>nextia</span>
        {' '}—{' '}
        <span className={styles.tagline}>soluciones inteligentes</span>
        {' '}
        <span className={styles.copy}>© 2026</span>
      </p>
    </footer>
  );
}
