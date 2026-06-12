import { Card } from "@/components/ui/card";

type Props = {
  title: string;
  value: number;
};

export default function StatsCard({
  title,
  value,
}: Props) {
  return (
    <Card className="p-6">
      <p className="text-muted-foreground">
        {title}
      </p>

      <h2 className="text-3xl font-bold">
        {value}
      </h2>
    </Card>
  );
}