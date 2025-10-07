import styles from "./winner.module.css";

const Winners: React.FC = () => {
  return (
    <section className={styles.winners}>
      <h2>Winners</h2>
      <p>Up to three winners.</p>
    </section>
  );
};

export default Winners;
