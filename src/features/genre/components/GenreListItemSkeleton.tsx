import { Skeleton } from "@/components/ui/skeleton";

export default function GenreListItemSkeleton() {
  return (
    <div className="flex items-center gap-2">
      <Skeleton className="size-10 object-cover rounded" />

      <Skeleton className="flex-1 h-4" />
    </div>
  );
}
