import { Skeleton } from '@/components/ui/skeleton';

export function DeliverySkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading upcoming delivery"
      className="flex min-h-screen items-start justify-center bg-stone-100 px-4 py-20 sm:px-8 sm:py-24 lg:items-center"
    >
      <div className="relative grid w-full max-w-[1400px] overflow-visible rounded-md border border-border bg-white lg:grid-cols-[45%_55%]">
        <Skeleton className="absolute left-1/2 top-0 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border lg:static lg:-my-px lg:-ml-px lg:h-[452px] lg:w-auto lg:translate-x-0 lg:translate-y-0 lg:rounded-[4px]" />
        <div className="space-y-6 px-7 pb-14 pt-20 sm:px-12 lg:px-8 lg:py-16 xl:px-16">
          <Skeleton className="mx-auto h-9 w-4/5 lg:mx-0" />
          <Skeleton className="mx-auto h-6 w-full lg:mx-0" />
          <Skeleton className="mx-auto h-6 w-3/4 lg:mx-0" />
          <Skeleton className="mx-auto mt-8 h-8 w-52 lg:mx-0" />
          <div className="grid gap-4 pt-12 min-[390px]:grid-cols-2 lg:pt-14">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </div>
    </main>
  );
}
