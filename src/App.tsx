import React, { useEffect, useState } from "react";
import Header from "./components/header/Header";
import styles from "./App.module.css";
import BarChart from "./components/bar-chart/BarChart";
import Footer from "./components/footer/Footer";
import biddingData from "./data/bidding.json";
import { DATES, STATUS, UI } from "./data/constants";

const App: React.FC = () => {
  const [daysClosed, setDaysSinceClosed] = useState<number>(0);
  const [activeData, setActiveData] = useState<{ [key: string]: number }>({});
  const [eliminatedData, setEliminatedData] = useState<{
    [key: string]: number;
  }>({});

  const calculateDays = () => {
    const closedDate = new Date("2025-10-01T00:00:00");
    const currentDate = new Date();

    const diffTime = currentDate.getTime() - closedDate.getTime() + 1;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    setDaysSinceClosed(diffDays);

    const active: { [key: string]: number } = {};
    const eliminated: { [key: string]: number } = {};

    Object.entries(biddingData).forEach(([name, days]) => {
      if (days <= diffDays) {
        eliminated[name] = days;
      } else {
        active[name] = days;
      }
    });

    setActiveData(active);
    setEliminatedData(eliminated);
  };

  useEffect(() => {
    calculateDays();
    const timer = setInterval(calculateDays, DATES.WHOLE_DAY_IN_SECONDS);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className={styles.main}>
      <Header days={daysClosed} isOpen={STATUS.OPEN} />
      <article className={styles.article}>
        <BarChart title="Ongoing Bidding" data={activeData} />
        <BarChart title="Eliminate Zone" data={eliminatedData} />
      </article>
      <Footer />
    </main>
  );
};

export default App;
