export const FEATURE_FLAGS = {
  /**
   * LeetCode Visibility Gate.
   * Default: false.
   * When false, hides LeetCode stats completely and renders the Tech Myth Quiz
   * beside the GitHub Telemetry card in `01 // CUSTOM TELEMETRY PANEL`.
   */
  showLeetCode: process.env.NEXT_PUBLIC_SHOW_LEETCODE === "true",
} as const;
