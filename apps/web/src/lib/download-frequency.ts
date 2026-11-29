/**
 * SNAP CUT Smart Frequency Capping Helper
 * ---------------------------------------------------------------------------
 * Swiss Minimalist Precision Architecture
 * - Grants 2 free instant downloads daily without ad modal interruption.
 * - Triggers sponsor/ad value-exchange modal starting from 3rd download.
 * - Stores daily counter in localStorage scoped by local date.
 * ---------------------------------------------------------------------------
 */

const STORAGE_KEY = "snapotter_daily_downloads";
const FREE_DOWNLOADS_THRESHOLD = 2; // First 2 downloads are 100% ad-free

interface DailyDownloadRecord {
  date: string; // YYYY-MM-DD
  count: number;
}

function getTodayString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function getDailyDownloadRecord(): DailyDownloadRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { date: getTodayString(), count: 0 };
    }
    const parsed = JSON.parse(raw) as DailyDownloadRecord;
    if (parsed.date !== getTodayString()) {
      return { date: getTodayString(), count: 0 };
    }
    return parsed;
  } catch {
    return { date: getTodayString(), count: 0 };
  }
}

/**
 * Checks if the current download should bypass the ad modal.
 * Returns true if the user is within the daily free quota (e.g. 1st or 2nd download).
 * Increments the download counter automatically.
 */
export function shouldBypassAdForFrequency(): boolean {
  try {
    const record = getDailyDownloadRecord();
    const nextCount = record.count + 1;

    // Update storage with incremented count
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: record.date, count: nextCount })
    );

    // If within threshold (1st or 2nd), bypass ad modal
    return record.count < FREE_DOWNLOADS_THRESHOLD;
  } catch {
    return false;
  }
}

/**
 * Gets remaining free instant downloads for today.
 */
export function getRemainingFreeDownloads(): number {
  const record = getDailyDownloadRecord();
  return Math.max(0, FREE_DOWNLOADS_THRESHOLD - record.count);
}

