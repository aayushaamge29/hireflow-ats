import { Button } from "@/components/ui/button";

type Props = {
  page: number;

  pages: number;

  onPageChange: (
    page: number
  ) => void;
};

export default function Pagination({
  page,
  pages,
  onPageChange,
}: Props) {
  return (
    <div className="flex items-center justify-center gap-4">
      <Button
        variant="outline"
        disabled={page === 1}
        onClick={() =>
          onPageChange(page - 1)
        }
      >
        Previous
      </Button>

      <span>
        Page {page} of {pages}
      </span>

      <Button
        variant="outline"
        disabled={
          page === pages
        }
        onClick={() =>
          onPageChange(page + 1)
        }
      >
        Next
      </Button>
    </div>
  );
}