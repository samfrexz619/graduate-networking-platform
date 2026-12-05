"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IProfile } from "../../types/profile.types";
import { updateProfile } from "../../api/profile.api";



export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<IProfile>) => {
      return updateProfile(payload)
    },

    onSuccess: (res) => {
      // Replace cached profile with the updated profile
      queryClient.setQueryData(["myProfile"], res);

      // Refresh current user because profileCompleted may have changed
      queryClient.invalidateQueries({
        queryKey: ["currentUser"]
      })
    }
  })
}