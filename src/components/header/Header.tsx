import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./Header.module.css";
import { faHeartCrack } from "@fortawesome/free-solid-svg-icons";

/*
TODO: complete the section nav bar
<nav className={styles.nav}>
        <ul>
          {isOpen ? (
            <li>
              <a href="#winner">Winners</a>
            </li>
          ) : null}
          <li>
            <a href="#active">Ongoing Participants</a>
          </li>
          <li>
            <a href="#Eliminate">Eliminate Zone</a>
          </li>
        </ul>
      </nav>
*/

const Header: React.FC<{ days: number; isOpen: boolean }> = ({
  days,
  //isOpen,
}) => {
  return (
    <header className={styles.header}>
      <h1>It's been down for</h1>
      <h1 className={styles.daysCount}>{days}</h1>
      <h1>days...</h1>
      <FontAwesomeIcon icon={faHeartCrack} className={styles.heartIcon} />
    </header>
  );
};

export default Header;
