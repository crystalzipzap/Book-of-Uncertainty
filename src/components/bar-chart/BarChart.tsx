// BarChart.tsx
import React, { useState } from "react";
import Plot from "react-plotly.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpZA,
  faArrowUpWideShort,
  faArrowUpShortWide,
  faArrowUpAZ,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./barChart.module.css";

interface BarChartProps {
  title: string;
  data: { [key: string]: number };
}

type SortType = "none" | "name-asc" | "name-desc" | "days-asc" | "days-desc";

const BarChart: React.FC<BarChartProps> = ({ title, data }) => {
  const [sortType, setSortType] = useState<SortType>("none");

  const entriesCount = Object.keys(data).length;
  const heightPerEntry = 100;
  const minHeight = 400;
  const maxHeight = 1200;
  const dynamicHeight = Math.max(
    minHeight,
    Math.min(maxHeight, entriesCount * heightPerEntry)
  );

  // Define colors for each bar
  const activeColors = ["#8f142f", "#061f3d"];
  const eliminatedColors = ["#3A3A3A", "#292929"];

  const colors = title.toLowerCase().includes("eliminate")
    ? eliminatedColors
    : activeColors;

  const sortedData = Object.entries(data).sort((a, b) => {
    switch (sortType) {
      case "name-asc":
        return b[0].localeCompare(a[0]);
      case "name-desc":
        return a[0].localeCompare(b[0]);
      case "days-asc":
        return b[1] - a[1];
      case "days-desc":
        return a[1] - b[1];
      default:
        return 0;
    }
  });

  const names = sortedData.map(([name]) => name);
  const values = sortedData.map(([, value]) => value);
  const maxDays = Math.max(...values) + 5;

  const plotData = [
    {
      type: "bar",
      orientation: "h",
      x: values,
      y: names,
      marker: {
        color: names.map((_, index) => colors[index % colors.length]),
      },
      text: values.map((value) => `${value} days`),
      textposition: "inside",
      hoverinfo: "none",
      textfont: {
        size: 14,
        color: "white",
      },
    },
  ];

  const layout = {
    title: {
      text: "",
      font: {
        size: 24,
        family: "Arial, sans-serif",
      },
    },
    height: dynamicHeight,
    width: "100%",
    margin: {
      l: 150, // Increased left margin
      r: 30,
      t: 30,
      b: 30,
    },
    xaxis: {
      title: "Days",
      range: [0, maxDays],
      gridcolor: "#E0E0E0",
      zerolinecolor: "#000000",
      tickfont: {
        size: 12,
      },
      fixedrange: true,
    },
    yaxis: {
      tickfont: {
        size: 14,
      },
      ticksuffix: "   ",
      fixedrange: true,
    },
    bargap: 0.2,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
  };

  const config = {
    displayModeBar: false,
    responsive: true,
    fillFrame: true,
  };

  return (
    <section className={styles.chartContainer}>
      <div className={styles.headerContainer}>
        <h2 className={styles.chartTitle}>{title}</h2>
        <div className={styles.sortIcons}>
          <FontAwesomeIcon
            icon={faArrowUpAZ}
            className={`${styles.sortIcon} ${
              sortType === "name-asc" ? styles.active : ""
            }`}
            onClick={() => setSortType("name-asc")}
            title="Sort by name (Top to Bottom)"
          />
          <FontAwesomeIcon
            icon={faArrowUpZA}
            className={`${styles.sortIcon} ${
              sortType === "name-desc" ? styles.active : ""
            }`}
            onClick={() => setSortType("name-desc")}
            title="Sort by name (Bottom to Top)"
          />
          <FontAwesomeIcon
            icon={faArrowUpShortWide}
            className={`${styles.sortIcon} ${
              sortType === "days-asc" ? styles.active : ""
            }`}
            onClick={() => setSortType("days-asc")}
            title="Sort by days (Highest at Top)"
          />
          <FontAwesomeIcon
            icon={faArrowUpWideShort}
            className={`${styles.sortIcon} ${
              sortType === "days-desc" ? styles.active : ""
            }`}
            onClick={() => setSortType("days-desc")}
            title="Sort by days (Lowest at Top)"
          />
        </div>
      </div>
      <Plot
        data={plotData}
        layout={layout}
        config={config}
        style={{ width: "100%", height: "100%" }}
      />
    </section>
  );
};

export default BarChart;
