export const DATES = {
  CLOSED_DATE: new Date("2023-10-01T00:00:00"),
  WHOLE_DAY_IN_SECONDS: 86400000,
} as const;

export const STATUS = {
  OPEN: false,
} as const;

export const UI = {
  CHART_HEIGHT: 1200,
  CHART_WIDTH: 1200,
} as const;

export const STATS = {
  MEAN: 21.7,
  MEDIAN: 19,
} as const;
