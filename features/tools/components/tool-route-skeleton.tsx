import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Skeleton} from "@/components/ui/skeleton";

export function ToolRouteSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-80 max-w-full" />
        <Skeleton className="h-5 w-[34rem] max-w-full" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardHeader>
            <Skeleton className="h-7 w-40" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-36 w-full rounded-[2rem]" />
            <Skeleton className="h-20 w-full rounded-[2rem]" />
            <Skeleton className="h-72 w-full rounded-[2rem]" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-7 w-28" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-24 w-full rounded-[2rem]" />
            <Skeleton className="h-24 w-full rounded-[2rem]" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
