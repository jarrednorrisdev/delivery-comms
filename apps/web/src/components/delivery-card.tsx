import type { UpcomingDelivery } from '@delivery-comms/contracts';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const priceFormatter = new Intl.NumberFormat('en-GB', {
  currency: 'GBP',
  minimumFractionDigits: 2,
  style: 'currency',
});

export function DeliveryCard({
  freeGift,
  message,
  title,
  totalPrice,
}: UpcomingDelivery) {
  return (
    <main className="flex min-h-screen items-start justify-center bg-stone-100 px-4 py-20 sm:px-8 sm:py-24 lg:items-center lg:pr-24">
      <Card className="relative grid w-full max-w-[1400px] overflow-visible rounded-md border border-border bg-white py-0 shadow-none ring-0 lg:grid-cols-[45%_55%]">
        <div className="absolute left-1/2 top-0 z-10 size-24 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-border shadow-sm lg:static lg:-my-px lg:-ml-px lg:size-auto lg:translate-x-0 lg:translate-y-0 lg:rounded-[4px] lg:shadow-none">
          <img
            alt="A Maine Coon cat waiting beside its delivery"
            className="h-full w-full object-cover lg:min-h-[450px]"
            src="/cat-delivery-landscape.jpg"
          />
        </div>

        <div className="flex flex-col justify-center px-7 pb-14 pt-20 text-center sm:px-12 lg:px-8 lg:py-16 lg:text-left xl:px-16">
          <h1 className="text-balance text-[1.75rem] font-bold leading-tight text-primary sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {message}
          </p>
          <p className="mt-8 text-2xl font-bold text-foreground">
            Total price: {priceFormatter.format(totalPrice)}
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-20">
            <Button
              className="h-14 rounded-md text-lg font-bold uppercase"
              onClick={() =>
                toast.info('Delivery details are outside this demo’s scope.')
              }
              size="lg"
            >
              See details
            </Button>
            <Button
              className="h-14 rounded-md border-2 text-lg font-bold uppercase text-primary hover:text-primary"
              onClick={() =>
                toast.info('Delivery editing is outside this demo’s scope.')
              }
              size="lg"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--primary)',
              }}
              variant="outline"
            >
              Edit delivery
            </Button>
          </div>
        </div>

        {freeGift ? (
          <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 translate-y-1/2 rotate-[-5deg] border border-gift-border bg-accent px-7 py-2 text-2xl font-[700] uppercase text-accent-foreground shadow-sm lg:bottom-auto lg:left-auto lg:right-[-1.5rem] lg:top-0 lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-[8deg]">
            Free gift
          </div>
        ) : null}
      </Card>
    </main>
  );
}
