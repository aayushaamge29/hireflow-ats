import type { Application } from "@/types/application";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import ApplicationStatusBadge from "./ApplicationStatusBadge";

import UpdateStatusDialog from "./UpdateStatusDialog";

type Props = {
  applications:
    Application[];
};

export default function ApplicationsTable({
  applications,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              Candidate
            </TableHead>

            <TableHead>
              Email
            </TableHead>

            <TableHead>
              Job
            </TableHead>

            <TableHead>
              Status
            </TableHead>

            <TableHead>
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {applications.map(
            (
              application
            ) => (
              <TableRow
                key={application._id}
                className="
                  hover:bg-muted/50
                  transition-colors
                "
              >
                <TableCell>
                  {
                    application
                      .candidate
                      .name
                  }
                </TableCell>

                <TableCell>
                  {
                    application
                      .candidate
                      .email
                  }
                </TableCell>

                <TableCell>
                  {
                    application.job
                      .title
                  }
                </TableCell>

                <TableCell>
                  <ApplicationStatusBadge
                    status={
                      application.status
                    }
                  />
                </TableCell>

                <TableCell>
                  <UpdateStatusDialog
                    id={
                      application._id
                    }
                  />
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </Table>
    </div>
  );
}