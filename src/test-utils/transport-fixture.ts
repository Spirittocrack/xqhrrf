// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { OpportunitiesTransportValue } from "../lib/opportunitiesTransportContext";

export function makeTransport(
  overrides: Partial<OpportunitiesTransportValue> = {}
): OpportunitiesTransportValue {
  return {
    transportState: "connected",
    reconnectAttempt: 0,
    authRetryAttempt: 0,
    authStatus: "ok",
    authRetryAfterSeconds: null,
    authDetail: null,
    transportDetail: null,
    fallbackReason: null,
    lastMessageAtMs: null,
    transitions: [],
    retryNow: vi.fn(),
    ...overrides,
  };
}
