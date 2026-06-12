import { api } from "@/lib/api";

export const getApplications =
  async () => {
    const response =
      await api.get(
        "/applications"
      );

    return response.data;
  };

export const updateApplicationStatus =
  async (
    id: string,
    status: string
  ) => {
    const response =
      await api.put(
        `/applications/status/${id}`,
        {
          status,
        }
      );

    return response.data;
  };