import lisbon from '@/assets/lisbon-view.jpg.asset.json';
import bali from '@/assets/bali.jpg.asset.json';
import tokyo from '@/assets/tokyo.jpg.asset.json';

export type ItineraryItem = { time: [number, number]; title: string; detail: string };
export type ItineraryDay = { date: string; title: string; items: ItineraryItem[] };
export type BudgetItem = { category: string; planned: number; spent: number };
export type Plan = { label: string; detail: string; done: boolean };
export type Trip = { id: number; slug?: string; title: string; destination: string; start: string; end: string; people: number; image: string; status: string; budget: number; itinerary?: ItineraryDay[]; breakdown?: BudgetItem[]; plans?: Plan[] };

export const sampleTrips: Trip[] = [
  { id: 1, slug: 'lisbon', title: 'A little escape to Lisbon', destination: 'Lisbon, Portugal', start: '2026-12-12', end: '2026-12-17', people: 4, image: lisbon.url, status: 'Ready to go', budget: 2400,
    itinerary: [
      { date: '2026-12-12', title: 'Arrival and Alfama', items: [{ time: [9, 30], title: 'Flight London → Lisbon', detail: 'Arrives 12:15 at Humberto Delgado Airport' }, { time: [15, 0], title: 'Check in at Lisbon Garden Hotel', detail: 'Príncipe Real neighbourhood' }, { time: [19, 30], title: 'Fado dinner in Alfama', detail: 'Table for 4 reserved' }] },
      { date: '2026-12-13', title: 'Belém day', items: [{ time: [10, 0], title: 'Jerónimos Monastery', detail: 'Tickets bought online' }, { time: [13, 0], title: 'Pastéis de Belém', detail: 'Lunch and pastries' }, { time: [16, 30], title: 'Sunset at the river', detail: 'Walk to Belém Tower' }] },
      { date: '2026-12-14', title: 'Day trip to Sintra', items: [{ time: [8, 45], title: 'Train from Rossio', detail: '40-minute ride' }, { time: [10, 30], title: 'Pena Palace', detail: 'Timed entry at 10:30' }] },
    ],
    breakdown: [{ category: 'Flights', planned: 720, spent: 720 }, { category: 'Accommodation', planned: 950, spent: 950 }, { category: 'Food & drinks', planned: 450, spent: 192 }, { category: 'Activities', planned: 280, spent: 0 }],
    plans: [{ label: 'Flights booked', detail: 'Emma added all four tickets', done: true }, { label: 'Hotel confirmed', detail: '5 nights at Lisbon Garden Hotel', done: true }, { label: 'Sintra tickets', detail: 'Alex is checking availability', done: false }] },
  { id: 2, slug: 'bali', title: 'Bali, here we come', destination: 'Bali, Indonesia', start: '2027-02-08', end: '2027-02-18', people: 6, image: bali.url, status: 'In planning', budget: 4200,
    itinerary: [
      { date: '2027-02-08', title: 'Arrival in Denpasar', items: [{ time: [14, 20], title: 'Land at Ngurah Rai Airport', detail: 'Private transfer for 6' }, { time: [18, 0], title: 'Welcome dinner', detail: 'Location to be decided' }] },
      { date: '2027-02-10', title: 'Ubud and rice terraces', items: [{ time: [7, 0], title: 'Tegallalang Rice Terraces', detail: 'Early start to avoid crowds' }, { time: [12, 30], title: 'Cooking class', detail: 'Balinese cuisine, 3 hours' }] },
    ],
    breakdown: [{ category: 'Flights', planned: 1800, spent: 0 }, { category: 'Accommodation', planned: 1500, spent: 0 }, { category: 'Food & drinks', planned: 600, spent: 0 }, { category: 'Activities', planned: 300, spent: 0 }],
    plans: [{ label: 'Choose accommodation', detail: 'Group poll is open: 4 of 6 voted', done: false }, { label: 'Book flights', detail: 'Waiting on final dates from Ryan', done: false }, { label: 'Check visa rules', detail: 'Visa on arrival confirmed', done: true }] },
  { id: 3, slug: 'tokyo', title: 'Tokyo spring getaway', destination: 'Tokyo, Japan', start: '2027-04-02', end: '2027-04-12', people: 3, image: tokyo.url, status: 'In planning', budget: 3600,
    itinerary: [
      { date: '2027-04-02', title: 'Arrival and Shinjuku', items: [{ time: [16, 45], title: 'Land at Haneda Airport', detail: 'Monorail and train to Shinjuku' }, { time: [20, 0], title: 'Dinner in Omoide Yokocho', detail: 'Yakitori alley' }] },
      { date: '2027-04-03', title: 'Cherry blossoms', items: [{ time: [9, 0], title: 'Ueno Park hanami', detail: 'Picnic under the blossoms' }, { time: [14, 0], title: 'Asakusa and Senso-ji', detail: 'Walk along Nakamise Street' }] },
    ],
    breakdown: [{ category: 'Flights', planned: 1650, spent: 1650 }, { category: 'Accommodation', planned: 1200, spent: 0 }, { category: 'Food & drinks', planned: 500, spent: 0 }, { category: 'Activities', planned: 250, spent: 0 }],
    plans: [{ label: 'Flights booked', detail: '3 return tickets to Haneda', done: true }, { label: 'Japan Rail Pass', detail: 'Decide whether it is worth it', done: false }] },
];

export const findTrip = (slug: string) => sampleTrips.find(t => t.slug === slug);
