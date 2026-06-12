import { z } from "zod";

export const jobSchema = z.object({
  title: z
    .string()
    .min(2, "Title is required"),

  company: z
    .string()
    .min(2, "Company is required"),

  location: z
    .string()
    .min(2, "Location is required"),

  salary: z
    .number()
    .min(1, "Salary must be greater than 0"),

  description: z
    .string()
    .min(
      10,
      "Description must be at least 10 characters"
    ),
});

export type JobFormValues =
  z.infer<typeof jobSchema>;