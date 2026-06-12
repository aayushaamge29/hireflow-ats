import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { Pencil } from "lucide-react";

import { toast } from "sonner";

import JobForm from "./JobForm";

import { useUpdateJob } from "@/hooks/useUpdateJob";

import type { Job } from "@/types/job";

export default function EditJobDialog({
  job,
}: {
  job: Job;
}) {
  const [open, setOpen] =
    useState(false);

  const mutation =
    useUpdateJob();

  const handleSubmit =
    async (values: any) => {
      try {
        await mutation.mutateAsync({
          id: job._id,
          payload: values,
        });

        toast.success(
          "Job updated successfully"
        );

        setOpen(false);
      } catch {
        toast.error(
          "Failed to update job"
        );
      }
    };

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
        >
          <Pencil size={16} />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            Edit Job
          </DialogTitle>
        </DialogHeader>

        <JobForm
          submitText="Update Job"
          isLoading={
            mutation.isPending
          }
          initialValues={{
            title: job.title,
            company: job.company,
            location: job.location,
            salary: job.salary,
            description:
              job.description,
          }}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}