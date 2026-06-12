import { Badge } from "@/components/ui/badge";

type Props = {
  status: string;
};

export default function ApplicationStatusBadge({
  status,
}: Props) {
  const styles = {
    applied:
      "bg-slate-100 text-slate-700 border",

    reviewing:
      "bg-blue-100 text-blue-700 border",

    shortlisted:
      "bg-green-100 text-green-700 border",

    rejected:
      "bg-red-100 text-red-700 border",

    hired:
      "bg-purple-100 text-purple-700 border",
  };

  return (
    <Badge
      className={
        styles[
          status as keyof typeof styles
        ]
      }
    >
      {status}
    </Badge>
  );
}