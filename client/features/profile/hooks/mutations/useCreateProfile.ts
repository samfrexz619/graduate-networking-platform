"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IProfile } from "../../types/profile.types";
import { createProfile } from "../../api/profile.api";


export function useCreateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Partial<IProfile>) => createProfile(payload),

    onSuccess: (res) => {
      // Store the newly created profile in the cache
      queryClient.setQueryData(["myProfile"], res);

      queryClient.invalidateQueries({
        queryKey: ["currentUser"]
      })
    }
  })
}