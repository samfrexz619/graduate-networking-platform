
import { apiRequest } from "@/lib/api";
import type { ConnectionsResponse, DiscoverPeopleFilters, DiscoverPeopleResponse, NetworkingRecommendationsResponse, PendingConnectionsResponse } from "../types/connection.types";

export async function getConnections(): Promise<ConnectionsResponse> {
  return apiRequest<ConnectionsResponse>("/connections", {
    method: "GET",
  });
}

export async function discoverPeople(
  filters: DiscoverPeopleFilters
): Promise<DiscoverPeopleResponse> {

  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  return apiRequest<DiscoverPeopleResponse>(
    `/connections/discover?${params.toString()}`, {
    method: "GET"
  }
  )
}

// Fetch incoming and outgoing connection requests
export async function getPendingConnections() {
  return apiRequest<PendingConnectionsResponse>(
    "/connections/pending",
    {
      method: "GET",
    }
  );
}

// Accept an incoming request
export async function acceptConnectionRequest(connectionId: string) {
  return apiRequest(
    `/connections/${connectionId}/accept`,
    {
      method: "PATCH",
    }
  );
}

// Reject an incoming request
export async function rejectConnectionRequest(connectionId: string) {
  return apiRequest(
    `/connections/${connectionId}/reject`,
    {
      method: "PATCH",
    }
  );
}

// Cancel an outgoing request
export async function cancelConnectionRequest(connectionId: string) {
  return apiRequest(
    `/connections/${connectionId}/cancel`,
    {
      method: "PATCH",
    }
  );
}

export async function sendConnectionRequest(userId: string) {
  return apiRequest(
    `/connections/${userId}`,
    {
      method: "POST",
    }
  );
}

export async function getNetworkingRecommendations(
  limit = 12,
): Promise<NetworkingRecommendationsResponse> {
  return apiRequest<NetworkingRecommendationsResponse>(
    `/connections/recommendations?limit=${limit}`,
    {
      method: "GET",
    },
  );
}