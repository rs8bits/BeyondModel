import { week1Events } from "./week1";
import { week2Events } from "./week2";

export const gameEvents = [...week1Events, ...week2Events];

export const weekMeta: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: "第 1 周",
    subtitle: "入场与光环褪色",
  },
  2: {
    title: "第 2 周",
    subtitle: "单人股票初筛",
  },
};
