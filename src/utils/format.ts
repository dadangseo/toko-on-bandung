export const formatSold = (sold: number): string =>
  sold >= 1000 ? `${(sold / 1000).toFixed(sold % 1000 === 0 ? 0 : 1)}K` : String(sold);
