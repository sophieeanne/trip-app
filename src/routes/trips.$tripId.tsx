import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, CalendarDays, Check, Circle, MapPin, Users, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { findTrip } from '@/lib/trips';
import { formatEuro, formatTravelDate, formatTravelTime } from '@/lib/travel-format';

export const Route = createFileRoute('/trips/$tripId')({
  loader: ({ params }) => { const trip = findTrip(params.tripId); if (!trip) throw notFound(); return { trip }; },
  head: ({ loaderData, params }) => ({
    meta: loaderData ? [{ title: `${loaderData.trip.title} | TripMate` }, { name: 'description', content: `Itinerary, dates, budget and plans for ${loaderData.trip.destination}.` }, { property: 'og:title', content: `${loaderData.trip.title} | TripMate` }, { property: 'og:url', content: `/trips/${params.tripId}` }] : [{ title: 'Trip | TripMate' }, { name: 'robots', content: 'noindex' }],
    links: [{ rel: 'canonical', href: `/trips/${params.tripId}` }],
  }),
  component: TripPage,
  notFoundComponent: () => <div className="p-12 text-center"><h1 className="text-xl font-semibold">Trip not found</h1><p className="mt-2 text-sm text-muted-foreground">This trip doesn't exist in the sample workspace.</p><Button asChild className="mt-6"><Link to="/">Back to dashboard</Link></Button></div>,
  errorComponent: () => <div className="p-12 text-center"><h1 className="text-xl font-semibold">This trip didn't load</h1><Button asChild className="mt-6"><Link to="/">Back to dashboard</Link></Button></div>,
});

function TripPage() {
  const { trip } = Route.useLoaderData();
  const spent = (trip.breakdown ?? []).reduce((s, b) => s + b.spent, 0);
  return <main className="mx-auto max-w-5xl px-5 py-8">
    <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft />Back to dashboard</Link></Button>
    <section className="relative mt-4 h-64 overflow-hidden rounded-lg">
      <img src={trip.image} alt={`View of ${trip.destination}`} className="absolute inset-0 size-full object-cover" />
      <div className="featured-shade" />
      <div className="absolute inset-x-6 bottom-6 text-white"><span className="status">{trip.status}</span><h1 className="mt-3 text-3xl font-bold">{trip.title}</h1><p className="mt-2 flex flex-wrap items-center gap-4 text-sm"><span className="flex items-center gap-1.5"><MapPin size={14} />{trip.destination}</span><span className="flex items-center gap-1.5"><CalendarDays size={14} />{formatTravelDate(trip.start)} – {formatTravelDate(trip.end)}</span><span className="flex items-center gap-1.5"><Users size={14} />{trip.people} travelers</span></p></div>
    </section>
    <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_320px]">
      <section aria-labelledby="itinerary"><h2 id="itinerary" className="text-lg font-semibold">Itinerary</h2>
        {(trip.itinerary ?? []).map(day => <div key={day.date} className="mt-5 rounded-lg border p-5"><p className="text-xs text-muted-foreground">{formatTravelDate(day.date)}</p><h3 className="font-semibold">{day.title}</h3><ul className="mt-3 space-y-3">{day.items.map(item => <li key={item.title} className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 text-sm"><span className="font-semibold text-primary">{formatTravelTime(item.time[0], item.time[1])}</span><div className="min-w-0"><p className="font-medium">{item.title}</p><p className="text-xs text-muted-foreground">{item.detail}</p></div></li>)}</ul></div>)}
      </section>
      <div className="space-y-8">
        <section aria-labelledby="budget" className="rounded-lg border p-5"><h2 id="budget" className="flex items-center justify-between text-lg font-semibold">Budget breakdown<Wallet size={17} className="text-muted-foreground" /></h2>
          {(trip.breakdown ?? []).map(b => <div key={b.category} className="mt-4 text-sm"><div className="flex justify-between"><span>{b.category}</span><span>{formatEuro(b.spent)} <span className="text-muted-foreground">/ {formatEuro(b.planned)}</span></span></div><div className="mt-1.5 h-1.5 rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${b.planned ? Math.min(100, (b.spent / b.planned) * 100) : 0}%` }} /></div></div>)}
          <div className="budget-line border-t pt-4"><span className="text-muted-foreground">Total Budget</span><strong>{formatEuro(trip.budget)}</strong></div>
          <div className="budget-line"><span className="text-muted-foreground">Spent so far</span><strong>{formatEuro(spent)}</strong></div>
          <div className="budget-line"><span className="text-muted-foreground">Remaining</span><strong className="text-primary">{formatEuro(trip.budget - spent)}</strong></div>
        </section>
        <section aria-labelledby="plans" className="rounded-lg border p-5"><h2 id="plans" className="text-lg font-semibold">Plans</h2>
          <ul className="mt-3 space-y-3">{(trip.plans ?? []).map(p => <li key={p.label} className="flex gap-3 text-sm">{p.done ? <Check size={16} className="mt-0.5 shrink-0 text-primary" /> : <Circle size={16} className="mt-0.5 shrink-0 text-muted-foreground" />}<div><p className="font-medium">{p.label}</p><p className="text-xs text-muted-foreground">{p.detail}</p></div></li>)}</ul>
        </section>
      </div>
    </div>
    <p className="mt-10 text-xs text-muted-foreground">TripMate · Sample workspace</p>
  </main>;
}
