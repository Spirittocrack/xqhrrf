// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query";
import { fetchStatus } from "../api/status";
import { POLL_INTERVAL_MS } from "../api/config";

export function useStatus() {
  const query = useQuery({
    queryKey: ["status"],
    queryFn: fetchStatus,
    refetchInterval: POLL_INTERVAL_MS,
  });

  return {
    data: query.data ?? null,
    error: query.error instanceof Error ? query.error.message : null,
    loading: query.isLoading,
    fetching: query.isFetching,
    refetch: query.refetch,
    fetchedAt: query.dataUpdatedAt,
  };
}
