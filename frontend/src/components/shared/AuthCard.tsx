import { Card } from "@/components/ui/card";

import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export default function AuthCard({
  title,
  children,
}: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-[420px] p-6">
        <h1 className="text-2xl font-bold mb-6">
          {title}
        </h1>

        {children}
      </Card>
    </div>
  );
}