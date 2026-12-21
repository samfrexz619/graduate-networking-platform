
import { apiRequest } from "@/lib/api";
import type { ConnectionsResponse } from "../types/connection.types";

export async function getConnections(): Promise<ConnectionsResponse> {
  return apiRequest<ConnectionsResponse>("/connections", {
    method: "GET",
  });
}
