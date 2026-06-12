import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  jobSchema,
  type JobFormValues,
} from "@/lib/validations/job";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

import { Button } from "@/components/ui/button";

type Props = {
  initialValues?: JobFormValues;

  onSubmit: (
    values: JobFormValues
  ) => Promise<void> | void;

  isLoading?: boolean;

  submitText?: string;
};

export default function JobForm({
  initialValues,
  onSubmit,
  isLoading = false,
  submitText = "Submit",
}: Props) {
  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),

    defaultValues: {
      title: "",
      company: "",
      location: "",
      salary: 0,
      description: "",
    },
  });

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues);
    }
  }, [initialValues, form]);

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div>
        <Input
          placeholder="Job Title"
          {...form.register("title")}
        />

        {form.formState.errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {
              form.formState.errors.title
                .message
            }
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Company"
          {...form.register("company")}
        />

        {form.formState.errors.company && (
          <p className="mt-1 text-sm text-red-500">
            {
              form.formState.errors.company
                .message
            }
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Location"
          {...form.register("location")}
        />

        {form.formState.errors.location && (
          <p className="mt-1 text-sm text-red-500">
            {
              form.formState.errors.location
                .message
            }
          </p>
        )}
      </div>

      <div>
        <Input
          type="number"
          placeholder="Salary"
          {...form.register("salary", {
            valueAsNumber: true,
          })}
        />

        {form.formState.errors.salary && (
          <p className="mt-1 text-sm text-red-500">
            {
              form.formState.errors.salary
                .message
            }
          </p>
        )}
      </div>

      <div>
        <Textarea
          placeholder="Job Description"
          rows={5}
          {...form.register(
            "description"
          )}
        />

        {form.formState.errors
          .description && (
          <p className="mt-1 text-sm text-red-500">
            {
              form.formState.errors
                .description.message
            }
          </p>
        )}
      </div>

      <Button
        className="w-full"
        disabled={isLoading}
        type="submit"
      >
        {isLoading
          ? "Processing..."
          : submitText}
      </Button>
    </form>
  );
}