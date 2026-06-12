import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  useUpdateApplicationStatus,
} from "@/hooks/useUpdateApplicationStatus";

type Props = {
  id: string;
};

export default function UpdateStatusDialog({
  id,
}: Props) {
  const mutation =
    useUpdateApplicationStatus();

  const updateStatus =
    async (
      status: string
    ) => {
      try {
        await mutation.mutateAsync({
          id,
          status,
        });

        toast.success(
          "Status Updated"
        );
      } catch {
        toast.error(
          "Update Failed"
        );
      }
    };

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        onClick={() =>
          updateStatus(
            "shortlisted"
          )
        }
      >
        Shortlist
      </Button>

      <Button
        size="sm"
        variant="destructive"
        onClick={() =>
          updateStatus(
            "rejected"
          )
        }
      >
        Reject
      </Button>

      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          updateStatus(
            "hired"
          )
        }
      >
        Hire
      </Button>
    </div>
  );
}