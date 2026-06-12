import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import JobForm from "./JobForm";

import { useCreateJob } from "@/hooks/useCreateJob";

import type { JobFormValues } from "@/lib/validations/job";

import { toast } from "sonner";

export default function CreateJobDialog() {
  const [open, setOpen] =
    useState(false);

  const mutation =
    useCreateJob();

  const handleSubmit = async (
    values: JobFormValues
  ) => {
    try {
      await mutation.mutateAsync(
        values
      );

      toast.success(
        "Job Created Successfully"
      );

      setOpen(false);
    } catch (error) {
      toast.error(
        "Failed to create job"
      );

      console.error(error);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button>
          Create Job
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            Create New Job
          </DialogTitle>
        </DialogHeader>

        <JobForm
          onSubmit={handleSubmit}
          isLoading={
            mutation.isPending
          }
          submitText="Create Job"
        />
      </DialogContent>
    </Dialog>
  );
}