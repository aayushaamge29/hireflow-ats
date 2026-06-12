import DeleteJobDialog from "./DeleteJobDialog";

import EditJobDialog from "./EditJobDialog";

import type { Job } from "@/types/job";

type Props = {
  job: Job;
};

export default function JobActions({
  job,
}: Props) {
  return (
    <div className="flex gap-2">
      <EditJobDialog
        job={job}
      />

      <DeleteJobDialog
        jobId={job._id}
      />
    </div>
  );
}