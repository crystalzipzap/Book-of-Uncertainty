import React, { useState } from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
  type TooltipProps,
} from "recharts";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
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
  stats: {
    mean: number;
    median: number;
    xaxisStart: number;
  };
}

type SortType = "none" | "name-asc" | "name-desc" | "days-asc" | "days-desc";

const BarChart: React.FC<BarChartProps> = ({ title, data, stats }) => {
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
  const activeColor = "#061f3d";
  const eliminatedColor = "#292929";

  const getBarColor = (index: number, totalBars: number): string => {
    const baseColor = title.toLowerCase().includes("eliminate")
      ? eliminatedColor
      : activeColor;

    const opacity = 1 - (index / totalBars) * 0.5;

    // Convert hex to rgba
    const r = parseInt(baseColor.slice(1, 3), 16);
    const g = parseInt(baseColor.slice(3, 5), 16);
    const b = parseInt(baseColor.slice(5, 7), 16);

    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const sortedData = Object.entries(data).sort((a, b) => {
    switch (sortType) {
      case "name-asc":
        return a[0].localeCompare(b[0]);
      case "name-desc":
        return b[0].localeCompare(a[0]);
      case "days-asc":
        return a[1] - b[1];
      case "days-desc":
        return b[1] - a[1];
      default:
        return 0;
    }
  });

  const chartData = sortedData.map(([name, value]) => ({
    name,
    value,
  }));

  const CustomTooltip = ({
    active,
    payload,
  }: TooltipProps<ValueType, NameType> & {
    payload?: Array<{ value: number }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.customTooltip}>
          <p>{`${payload[0].value} days`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className={styles.chartContainer}>
      <div className={styles.headerContainer}>
        <h2 className={styles.chartTitle}>{title}</h2>
        <span className={styles.sortIcons}>
          <FontAwesomeIcon
            icon={faArrowUpAZ}
            className={`${styles.sortIcon} ${
              sortType === "name-asc" ? styles.active : ""
            }`}
            onClick={() => setSortType("name-asc")}
            title="Sort by name (A to Z)"
          />
          <FontAwesomeIcon
            icon={faArrowUpZA}
            className={`${styles.sortIcon} ${
              sortType === "name-desc" ? styles.active : ""
            }`}
            onClick={() => setSortType("name-desc")}
            title="Sort by name (Z to A)"
          />
          <FontAwesomeIcon
            icon={faArrowUpShortWide}
            className={`${styles.sortIcon} ${
              sortType === "days-asc" ? styles.active : ""
            }`}
            onClick={() => setSortType("days-asc")}
            title="Sort by days (Low to High)"
          />
          <FontAwesomeIcon
            icon={faArrowUpWideShort}
            className={`${styles.sortIcon} ${
              sortType === "days-desc" ? styles.active : ""
            }`}
            onClick={() => setSortType("days-desc")}
            title="Sort by days (High to Low)"
          />
        </span>
      </div>
      <div style={{ width: "100%", height: dynamicHeight }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={chartData}
            layout="vertical"
            margin={{
              left: window.innerWidth < 1024 ? -85 : 10,
              right: window.innerWidth < 1024 ? 50 : 10,
              top: 30,
              bottom: 20,
            }}
          >
            <XAxis
              type="number"
              domain={[
                stats.xaxisStart,
                Math.ceil(Math.max(...Object.values(data)) / 10) * 10,
              ]}
              tick={{ fontSize: 12 }}
              orientation="bottom"
              axisLine={{ strokeWidth: 1 }}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: window.innerWidth < 768 ? 12 : 14 }}
              width={140}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="value"
              fill="white"
              cursor="none"
              label={{
                position: "right",
                fill: "white",
                fontSize: 14,
                formatter: (value: React.ReactNode) => `${value} days`,
              }}
            >
              {chartData.map((_entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={getBarColor(index, chartData.length)}
                />
              ))}
            </Bar>
            {stats?.mean !== 0 && stats.xaxisStart < stats?.mean && (
              <ReferenceLine
                x={stats.mean}
                stroke="#b31942"
                strokeWidth={2}
                strokeDasharray="3 3"
                label={{
                  value: `Mean: ${stats.mean.toFixed(1)}`,
                  fill: "#b31942",
                  position: "top",
                  offset: 15,
                }}
              />
            )}
            {stats?.median !== 0 && stats.xaxisStart < stats?.median && (
              <ReferenceLine
                x={stats.median}
                stroke="#b31942"
                strokeWidth={2}
                strokeDasharray="3 3"
                label={{
                  value: `Median: ${stats.median.toFixed(1)}`,
                  fill: "#b31942",
                  position: "bottom",
                  offset: 15,
                }}
              />
            )}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default BarChart;
