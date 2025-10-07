import styles from "./Header.module.css";

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1>Your Website</h1>
      <nav className={styles.nav}>
        <ul>
          <li>
            <a href="#section1">Winners</a>
          </li>
          <li>
            <a href="#section2">Ongoing Participants</a>
          </li>
          <li>
            <a href="#section3">Eliminate Zone</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
