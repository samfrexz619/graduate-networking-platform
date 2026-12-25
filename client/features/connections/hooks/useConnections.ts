import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { acceptConnectionRequest, cancelConnectionRequest, getConnections, getPendingConnections, rejectConnectionRequest, sendConnectionRequest } from "../api/connection.api";
import { connectionKeys } from "./connection.keys";


// export const connectionKeys = {
//   all: ["connections"] as const,
// };

export function useConnections() {
  return useQuery({
    queryKey: connectionKeys.all,
    queryFn: getConnections,
    staleTime: 1000 * 60 * 5
  });
}

export function usePendingConnections() {
  return useQuery({
    queryKey: connectionKeys.pending(),
    queryFn: getPendingConnections,
    staleTime: 60 * 1000,
  });
}

function useInvalidateConnectionQueries() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: connectionKeys.pending(),
    });

    queryClient.invalidateQueries({
      queryKey: connectionKeys.myConnections(),
    });

    queryClient.invalidateQueries({
      queryKey: connectionKeys.all,
    });
  };
}

export function useAcceptConnectionRequest() {
  const invalidate = useInvalidateConnectionQueries();

  return useMutation({
    mutationFn: acceptConnectionRequest,
    onSuccess: invalidate,
  });
}

export function useRejectConnectionRequest() {
  const invalidate = useInvalidateConnectionQueries();

  return useMutation({
    mutationFn: rejectConnectionRequest,
    onSuccess: invalidate,
  });
}

export function useCancelConnectionRequest() {
  const invalidate = useInvalidateConnectionQueries();

  return useMutation({
    mutationFn: cancelConnectionRequest,
    onSuccess: invalidate,
  });
}

export function useSendConnectionRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendConnectionRequest,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: connectionKeys.all
      });

      queryClient.invalidateQueries({
        queryKey: connectionKeys.pending(),
      });
    }
  })
}