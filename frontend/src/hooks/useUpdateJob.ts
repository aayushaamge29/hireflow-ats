import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { updateJob } from "@/services/jobService";

export const useUpdateJob = () => {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: any;
    }) =>
      updateJob(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["jobs"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
};