export interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  profileUrl: string;
}

export const LEETCODE_FALLBACK: LeetCodeStats = {
  username: "KaziShahHamza",
  totalSolved: 100,
  easy: 55,
  medium: 40,
  hard: 5,
  profileUrl: "https://leetcode.com/u/KaziShahHamza/",
};
