import { api } from "@/lib/api";

export const getMyApplications =
  async () => {
    const response =
      await api.get(
        "/applications/my-applications"
      );

    return response.data;
  };

  export const applyJob = async (
    jobId: string
    ) => {
    const response = await api.post(
        `/applications/${jobId}`
    );

    return response.data;
    };