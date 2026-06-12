import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (
    value: string
  ) => void;
};

export default function JobSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <Search
        className="absolute left-3 top-3 text-muted-foreground"
        size={18}
      />

      <Input
        value={value}
        placeholder="Search jobs by title..."
        className="pl-10 h-11"
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
      />
    </div>
  );
}