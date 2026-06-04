import { week1Events } from "./week1";
import { week2Events } from "./week2";
import { week3Events } from "./week3";

export const gameEvents = [...week1Events, ...week2Events, ...week3Events];

export const weekMeta: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: "第 1 周",
    subtitle: "入场与光环褪色",
  },
  2: {
    title: "第 2 周",
    subtitle: "单人股票初筛",
  },
  3: {
    title: "第 3 周",
    subtitle: "小组组合竞赛",
  },
};
