
import { useApplications } from "@/hooks/useApplications";
import ApplicationKanban from "./ApplicationKanban";

export default function ApplicationsPage() {
  const {
    data,
    isLoading,
  } =
    useApplications();

  if (isLoading) {
    return (
      <div>
        Loading...
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Applications
      </h1>

      <div className="grid gap-4 md:grid-cols-4"></div>

      <ApplicationKanban
        applications={
          data?.data || []
        }
      />
    </div>
  );
}