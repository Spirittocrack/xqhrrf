// free signals: https://194-242-56-10.sslip.io/m/gh
export const KNOWN_EXCHANGES = [
  "hyperliquid",
  "lighter",
  "aster",
  "bybit",
  "extended",
] as const;

export type KnownExchange = (typeof KNOWN_EXCHANGES)[number];
