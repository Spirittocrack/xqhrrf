// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useContext } from "react";
import { OpportunitiesTransportContext } from "../lib/opportunitiesTransportContext";

export function useOpportunitiesTransport() {
  const value = useContext(OpportunitiesTransportContext);
  if (!value) {
    throw new Error("useOpportunitiesTransport must be used within OpportunitiesSocketProvider");
  }
  return value;
}
