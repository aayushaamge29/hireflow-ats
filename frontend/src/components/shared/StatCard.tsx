import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  value: number;
  icon: LucideIcon;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
}: Props) {
  return (
    <Card
      className="
      rounded-3xl
      border-0
      bg-white
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-xl
    "
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {title}
            </p>

            <h3 className="mt-3 text-4xl font-bold">
              {value}
            </h3>
          </div>

          <div
            className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-primary/10
          "
          >
            <Icon
              size={24}
              className="text-primary"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}