import { Badge } from "@/components/ui/badge";

type Props = {
  status: string;
};

export default function JobStatusBadge({
  status,
}: Props) {
  const variants = {
    OPEN:
      "bg-green-100 text-green-700",

    CLOSED:
      "bg-red-100 text-red-700",

    DRAFT:
      "bg-yellow-100 text-yellow-700",
  };

  return (
    <Badge
      className={
        variants[
          status as keyof typeof variants
        ]
      }
    >
      {status}
    </Badge>
  );
}