import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { applyJob } from "@/services/candidateService";

export const useApplyJob = () => {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: applyJob,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-applications"],
      });
    },
  });
};