import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card } from "@/components/ui/card";

import type { Job } from "@/types/job";
import JobActions from "./JobActions";
import { Briefcase } from "lucide-react";

type Props = {
  jobs: Job[];
};

export default function JobsTable({
  jobs,
}: Props) {
  if (!jobs.length) {
    return (
      <Card className="p-12 text-center">
        <Briefcase
          className="mx-auto mb-4"
          size={50}
        />

        <h3 className="text-xl font-semibold">
          No Jobs Found
        </h3>

        <p className="mt-2 text-muted-foreground">
          Create your first job
          posting to start hiring.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-muted/50 transition-colors">
            <TableHead>Title</TableHead>

            <TableHead>Company</TableHead>

            <TableHead>Location</TableHead>

            <TableHead>Salary</TableHead>

            <TableHead>Created</TableHead>

            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job._id}>
              <TableCell className="font-medium">
                {job.title}
              </TableCell>

              <TableCell>
                {job.company}
              </TableCell>

              <TableCell>
                {job.location}
              </TableCell>

              <TableCell>
                ₹{job.salary.toLocaleString()}
              </TableCell>

              <TableCell>
                <JobActions
                  job={job}
                />
              </TableCell>

              <TableCell>
                {new Date(
                  job.createdAt
                ).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}