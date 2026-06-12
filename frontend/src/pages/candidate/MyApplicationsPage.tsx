import { useMyApplications }
from "@/hooks/useMyApplications";

export default function MyApplicationsPage() {

  const {
    data,
    isLoading,
  } = useMyApplications();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        My Applications
      </h1>

      <pre>
        {JSON.stringify(
          data,
          null,
          2
        )}
      </pre>
    </div>
  );
}