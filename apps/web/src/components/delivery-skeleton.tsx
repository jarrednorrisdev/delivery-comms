import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function DeliverySkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading upcoming delivery"
      className="flex min-h-screen items-start justify-center bg-stone-100 px-4 py-20 sm:px-8 sm:py-24 lg:items-center"
    >
      <Card className="grid w-full max-w-[1400px] overflow-hidden rounded-md border border-border bg-white py-0 shadow-none lg:grid-cols-[45%_55%]">
        <Skeleton className="mx-auto mt-[-3rem] size-24 rounded-full lg:m-0 lg:h-[450px] lg:w-full lg:rounded-none" />
        <div className="space-y-6 px-7 pb-14 pt-12 sm:px-12 lg:px-16 lg:py-16">
          <Skeleton className="mx-auto h-9 w-4/5 lg:mx-0" />
          <Skeleton className="mx-auto h-6 w-full lg:mx-0" />
          <Skeleton className="mx-auto h-6 w-3/4 lg:mx-0" />
          <Skeleton className="mx-auto mt-8 h-8 w-52 lg:mx-0" />
          <div className="grid gap-4 pt-12 sm:grid-cols-2">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </Card>
    </main>
  );
}
