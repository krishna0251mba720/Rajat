import { makeSeedData } from "./data";
import type { DemoData } from "./types";

const STORAGE_KEY = "orane-talenthub-demo-v1";

export function loadDemoData(): DemoData {
  if (typeof window === "undefined") return makeSeedData();
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return makeSeedData();
    const parsed = JSON.parse(saved) as DemoData;
    if (!Array.isArray(parsed.candidates) || !Array.isArray(parsed.roles) || !Array.isArray(parsed.interviews)) return makeSeedData();
    return parsed;
  } catch {
    return makeSeedData();
  }
}

export function saveDemoData(data: DemoData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage can be unavailable in private browsing; in-memory state still works.
  }
}

export function clearDemoData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore blocked storage and restore the in-memory seed instead.
  }
}
