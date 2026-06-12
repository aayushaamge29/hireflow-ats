import { useQuery } from "@tanstack/react-query";

import {
  getMyApplications,
} from "@/services/candidateService";

export const useMyApplications =
  () => {
    return useQuery({
      queryKey: [
        "my-applications",
      ],

      queryFn:
        getMyApplications,
    });
  };