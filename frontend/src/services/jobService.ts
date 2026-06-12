import { api } from "@/lib/api";
import type { JobFormValues } from "@/lib/validations/job";

export const getJobs = async (
  keyword = "",
  page = 1
) => {
  const response =
    await api.get("/jobs", {
      params: {
        keyword,
        page,
        limit: 10,
      },
    });

  return response.data;
};

export const createJob = async (
  payload: JobFormValues
) => {
  const response =
    await api.post(
      "/jobs",
      payload
    );

  return response.data;
};

export const updateJob = async (
  id: string,
  payload: JobFormValues
) => {
  const response =
    await api.put(
      `/jobs/${id}`,
      payload
    );

  return response.data;
};

export const deleteJob = async (
  id: string
) => {
  const response =
    await api.delete(`/jobs/${id}`);

  return response.data;
};