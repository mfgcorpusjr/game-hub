import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function GameListItemSkeleton() {
  return (
    <Card className="pt-0">
      <CardHeader className="p-0">
        <Skeleton className="w-full h-80 md:h-40 rounded-b-none" />
      </CardHeader>

      <CardContent className="space-y-4">
        <Skeleton className="w-full h-4" />

        <Skeleton className="w-1/2 h-4" />
      </CardContent>
    </Card>
  );
}
