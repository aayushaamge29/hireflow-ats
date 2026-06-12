import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  updateApplicationStatus,
} from "@/services/applicationService";

export const useUpdateApplicationStatus =
  () => {
    const queryClient =
      useQueryClient();

    return useMutation({
      mutationFn: ({
        id,
        status,
      }: {
        id: string;
        status: string;
      }) =>
        updateApplicationStatus(
          id,
          status
        ),

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            "applications",
          ],
        });

        queryClient.invalidateQueries({
          queryKey: [
            "dashboard",
          ],
        });
      },
    });
  };