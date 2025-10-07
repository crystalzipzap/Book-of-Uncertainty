import styles from "./footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; 2025 Book of Uncertainty. There are no true winners in such an
        uncertain time
      </p>
    </footer>
  );
};

export default Footer;
