import type { Application } from "@/types/application";

import { Card } from "@/components/ui/card";

import ApplicationStatusBadge from "./ApplicationStatusBadge";

type Props = {
    applications: Application[];
};

const columns = [
    "applied",
    "reviewing",
    "shortlisted",
    "hired",
];

export default function ApplicationKanban({
    applications,
}: Props) {
    return (
        <div className="grid gap-6 lg:grid-cols-4">
            {columns.map((status) => {
                const filtered =
                    applications.filter(
                        (app) =>
                            app.status === status
                    );

                return (
                    <Card
                        key={status}
                        className="rounded-3xl p-4"
                    >
                        <div className="mb-4">
                            <h3 className="font-semibold capitalize">
                                {status}
                            </h3>

                            <p className="text-sm text-muted-foreground">
                                {filtered.length} Candidates
                            </p>
                        </div>

                        <div className="space-y-3">
                            {filtered.map((app) => (
                                <Card
                                    key={app._id}
                                    className="
                    rounded-2xl
                    border-0
                    shadow-sm
                    hover:shadow-xl
                    hover:-translate-y-1
                    transition-all
                    duration-300
                    cursor-pointer
                  "
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="
                                                    h-10
                                                    w-10
                                                    rounded-full
                                                    bg-gradient-to-br
                                                    from-blue-500
                                                    to-indigo-600
                                                    flex
                                                    items-center
                                                    justify-center
                                                    text-white
                                                    font-semibold
                                                    "
                                        >
                                            {app.candidate.name
                                                ?.charAt(0)
                                                .toUpperCase()}
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">
                                                {app.candidate.name}
                                            </h4>

                                            <p className="text-xs text-muted-foreground">
                                                {app.candidate.email}
                                            </p>
                                        </div>

                                        <p className="text-sm text-muted-foreground">
                                            {
                                                app.job
                                                    .title
                                            }
                                        </p>

                                        <ApplicationStatusBadge
                                            status={
                                                app.status
                                            }
                                        />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}