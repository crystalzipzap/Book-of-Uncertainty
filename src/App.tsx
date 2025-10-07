import React from "react";
import Header from "./components/header/Header";
import styles from "./App.module.css";
import GanttChart from "./components/gantt-chart/GanttChart";
import Footer from "./components/footer/Footer";
import Winners from "./components/winners/Winners";

const App: React.FC = () => {
  return (
    <main className={styles.main}>
      <Header />
      <article className={styles.article}>
        <Winners />
        <GanttChart />
        <GanttChart />
      </article>
      <Footer />
    </main>
  );
};

export default App;
