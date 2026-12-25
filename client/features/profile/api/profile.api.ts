import { apiRequest } from "@/lib/api";
import { ApiError } from "@/features/auth/utils/ApiError";
import { IProfile, ProfileResponse, PublicProfileResponse } from "../types/profile.types";



export async function getMyProfile(): Promise<ProfileResponse | null> {
  try {
    return await apiRequest<ProfileResponse | null>(`/profile/me`, {
      method: "GET"
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function createProfile(
  payload: Partial<IProfile>
): Promise<ProfileResponse> {
  return apiRequest<ProfileResponse>("/profile", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateProfile(payload: Partial<IProfile>): Promise<ProfileResponse> {
  return apiRequest<ProfileResponse>("/profile", {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function getPublicProfile(userId: string): Promise<PublicProfileResponse> {
  return apiRequest<PublicProfileResponse>(`/profile/${encodeURIComponent(userId)}`, {
    method: "GET"
  })
}