import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import { Trash2 } from "lucide-react";

import { useDeleteJob } from "@/hooks/useDeleteJob";

import { toast } from "sonner";

type Props = {
  jobId: string;
};

export default function DeleteJobDialog({
  jobId,
}: Props) {
  const mutation =
    useDeleteJob();

  const handleDelete =
    async () => {
      try {
        await mutation.mutateAsync(
          jobId
        );

        toast.success(
          "Job deleted successfully"
        );
      } catch {
        toast.error(
          "Failed to delete job"
        );
      }
    };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
        >
          <Trash2 size={16} />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete Job
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}