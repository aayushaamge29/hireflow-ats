import { useQuery } from "@tanstack/react-query";

import { getJobs } from "@/services/jobService";

export const useJobs = (
  keyword: string,
  page: number
) => {
  return useQuery({
    queryKey: [
      "jobs",
      keyword,
      page,
    ],

    queryFn: () =>
      getJobs(
        keyword,
        page
      ),
  });
};