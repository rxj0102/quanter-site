/** Share of the field at or above a rank, such as 0.5% for 2 of 426. */
export const topShare = (rank: number, of: number): string => `${((100 * rank) / of).toFixed(1)}%`;

export const longDate = (d: string): string =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
