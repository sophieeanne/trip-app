import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { ArrowDownLeft, ArrowRight, Bell, CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, Compass, CreditCard, Globe2, Hotel, LayoutDashboard, MapPin, Menu, MessageSquare, Plane, Plus, Search, Settings, Sparkles, Users, Vote, Wallet, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { formatEuro, formatTravelDate, formatTravelTime } from '@/lib/travel-format';
import lisbon from '@/assets/lisbon-view.jpg.asset.json';
import bali from '@/assets/bali.jpg.asset.json';
import tokyo from '@/assets/tokyo.jpg.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Dashboard | TripMate' },
    { name: 'description', content: 'Your trips, travelers, budgets, and upcoming adventures, together in your TripMate dashboard.' },
    { property: 'og:title', content: 'Your Travel Dashboard | TripMate' },
    { property: 'og:description', content: 'A little less planning. A lot more exploring. Keep your next adventure together with TripMate.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Dashboard,
});
type Trip = { id: number; title: string; destination: string; start: string; end: string; people: number; image: string; status: string; budget: number };
const initialTrips: Trip[] = [
  { id: 1, title: 'A little escape to Lisbon', destination: 'Lisbon, Portugal', start: '2026-12-12', end: '2026-12-17', people: 4, image: lisbon.url, status: 'Ready to go', budget: 2400 },
  { id: 2, title: 'Bali, here we come', destination: 'Bali, Indonesia', start: '2027-02-08', end: '2027-02-18', people: 6, image: bali.url, status: 'In planning', budget: 4200 },
  { id: 3, title: 'Tokyo spring getaway', destination: 'Tokyo, Japan', start: '2027-04-02', end: '2027-04-12', people: 3, image: tokyo.url, status: 'In planning', budget: 3600 },
];
const navigation = [
  { title: 'Dashboard', icon: LayoutDashboard }, { title: 'My Trips', icon: Compass }, { title: 'Flights', icon: Plane },
  { title: 'Accommodation', icon: Hotel }, { title: 'Itinerary', icon: CalendarDays }, { title: 'Group Polls', icon: Vote },
  { title: 'Budget', icon: Wallet }, { title: 'Travel Wallet', icon: CreditCard }, { title: 'AI Travel Assistant', icon: Sparkles },
];
function Avatars({ count = 4 }: { count?: number }) {
  return <div className="avatar-stack" aria-label={`${count} travelers`}><span className="avatar">JD</span><span className="avatar">EM</span><span className="avatar">AL</span>{count > 3 && <span className="avatar">+{count - 3}</span>}</div>;
}
function TripMeta({ trip }: { trip: Trip }) {
  return <div className="trip-meta"><span><CalendarDays size={13} />{formatTravelDate(trip.start)} – {formatTravelDate(trip.end)}</span><span><Users size={13} />{trip.people} travelers</span></div>;
}
function Dashboard() {
  const [trips, setTrips] = useState(initialTrips);
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newTrip, setNewTrip] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [panel, setPanel] = useState<'notifications' | 'poll' | 'profile' | 'help' | null>(null);
  const [vote, setVote] = useState('');
  const [notice, setNotice] = useState('');
  const visibleTrips = trips.filter(t => `${t.title} ${t.destination}`.toLowerCase().includes(search.toLowerCase()));
  const featured = visibleTrips[0];
  function createTrip(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const start = String(data.get('start')); const end = String(data.get('end'));
    if (end < start) { setNotice('The end date must be on or after the start date.'); return; }
    setTrips(previous => [...previous, { id: Date.now(), title: String(data.get('title')), destination: String(data.get('destination')), start, end, people: 1, image: lisbon.url, status: 'In planning', budget: Number(data.get('budget')) }]);
    setNewTrip(false); setNotice(''); setSearch('');
  }
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><Plane size={21} /></span>TripMate{mobileOpen && <Button variant="ghost" size="icon" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X /></Button>}</div>
      <p className="nav-label">YOUR WORKSPACE</p>
      <nav aria-label="Main navigation">{navigation.map((item, index) => <Button key={item.title} variant="ghost" className={`nav-item ${index === 0 ? 'active' : ''}`} disabled={index > 1} title={index > 1 ? 'Not available yet' : item.title} onClick={() => { setSearch(''); setMobileOpen(false); if (index === 1) document.getElementById('upcoming-trips')?.scrollIntoView({ behavior: 'smooth' }); }}><item.icon size={18} />{item.title}{index === 1 && <span className="ml-auto text-xs">{trips.length}</span>}</Button>)}</nav>
      <div className="sidebar-bottom"><Button variant="ghost" className="nav-item" onClick={() => setPanel('help')}><CircleHelp />Help & Support</Button><Button variant="ghost" className="nav-item" onClick={() => setPanel('profile')}><Settings />Settings</Button><div className="profile"><span className="avatar">JD</span><div><p className="text-xs font-semibold">Jamie Davis</p><p className="mt-1 text-[10px] text-muted-foreground">Personal account</p></div><Button variant="ghost" size="icon" aria-label="Open profile" onClick={() => setPanel('profile')}><ChevronDown /></Button></div></div>
    </aside>
    <div className="workspace">
      <header className="topbar"><Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu /></Button><div className="search"><Search size={18} /><Input aria-label="Search trips" placeholder="Search your trips..." value={search} onChange={e => setSearch(e.target.value)} /></div><div className="topbar-right"><span className="date-label text-xs text-muted-foreground">Thursday, 03/12/2026</span><Button variant="ghost" size="icon" className="relative" aria-label="Notifications" onClick={() => setPanel('notifications')}><Bell /><span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-primary" /></Button><Button variant="ghost" size="icon" aria-label="Your profile" onClick={() => setPanel('profile')}><span className="avatar">JD</span></Button></div></header>
      <main>
        <div className="greeting"><div><h1>Good afternoon, Jamie <span className="text-xl">☀️</span></h1><p className="subtitle">Your next adventure is closer than you think.</p></div><Button onClick={() => { setNotice(''); setNewTrip(true); }} className="h-10"><Plus />Create a Trip</Button></div>
        <section className="stats" aria-label="Travel overview">
          {[{ label: 'Upcoming Trips', value: String(trips.length), note: 'A world of possibilities', icon: Compass, tone: '' }, { label: 'Travel Companions', value: '8', note: 'Better adventures, together', icon: Users, tone: 'sky' }, { label: 'Total Trip Budget', value: formatEuro(trips.reduce((sum, t) => sum + t.budget, 0)), note: 'Across all upcoming trips', icon: Wallet, tone: '' }, { label: 'Pending Decisions', value: vote ? '1' : '2', note: vote ? 'One more decision to make' : 'Your group is waiting for you', icon: Vote, tone: 'sun' }].map(stat => <article className="stat" key={stat.label}><div className="stat-top"><span>{stat.label}</span><span className={`stat-icon ${stat.tone}`}><stat.icon size={17} /></span></div><p className="stat-value">{stat.value}</p><p className="stat-note">{stat.note}</p></article>)}
        </section>
        <div className="dashboard-grid"><div>
          <section id="upcoming-trips"><div className="section-heading"><h2>Upcoming trips <span className="ml-2 text-xs font-normal text-muted-foreground">({visibleTrips.length})</span></h2><span className="text-xs text-muted-foreground">Next adventures</span></div>
          {featured ? <><article className="featured-trip"><img src={featured.image} alt={`City view of ${featured.destination}`} /><div className="featured-shade" /><div className="featured-content"><span className="status"><Check size={11} />{featured.status}</span><h3 className="featured-title">{featured.title}</h3><p className="mb-3 flex items-center gap-1.5 text-xs"><MapPin size={13} />{featured.destination}</p><TripMeta trip={featured} /><div className="trip-bottom"><Avatars count={featured.people} /><Button variant="photo" onClick={() => setSelectedTrip(featured)}>View Trip<ArrowRight /></Button></div></div></article>
          <div className="trip-grid">{visibleTrips.slice(1).map(trip => <article className="trip-card" key={trip.id}><div className="trip-card-image"><img src={trip.image} alt={trip.destination} /><span className="status">{trip.status}</span></div><div className="trip-card-body"><h3>{trip.title}</h3><TripMeta trip={trip} /><div className="trip-bottom"><Avatars count={trip.people} /><Button variant="ghost" size="icon" aria-label={`View ${trip.title}`} onClick={() => setSelectedTrip(trip)}><ArrowRight /></Button></div></div></article>)}</div></> : <p className="py-12 text-sm text-muted-foreground">No trips match “{search}”.</p>}
          </section>
          <section className="poll-section"><div className="section-heading"><h2>A little input, a better trip</h2><span className="status">{vote ? 1 : 2} open polls</span></div><div className="poll-row"><span className="stat-icon sun"><Vote size={20} /></span><div className="flex-1"><h3>Where should we stay in Bali?</h3><p>Bali, here we come · {vote ? 'You voted' : '4 of 6 travelers voted'}</p></div><Button variant="outline" size="sm" onClick={() => setPanel('poll')}>{vote ? 'View Vote' : 'Cast Your Vote'}<ArrowRight /></Button></div></section>
        </div><aside className="right-column" aria-label="Budget and updates">
          <section className="side-section"><div className="section-heading"><h2>Budget at a glance</h2><Wallet size={17} className="text-muted-foreground" /></div><p className="text-xs text-muted-foreground">Lisbon, Portugal</p><div className="budget-ring" role="img" aria-label="68 percent of the Lisbon budget spent"><div className="ring-label"><strong>68%</strong><span>of budget spent</span></div></div><div className="budget-legend"><span><i className="legend-dot" />Spent</span><span><i className="legend-dot remaining" />Remaining</span></div><div className="budget-line"><span className="text-muted-foreground">Total Budget</span><strong>{formatEuro(2400)}</strong></div><div className="budget-line"><span className="text-muted-foreground">Total Expenses</span><strong>{formatEuro(1632)}</strong></div><div className="budget-line border-t pt-4"><span className="text-muted-foreground">Remaining Budget</span><strong className="text-primary">{formatEuro(768)}</strong></div><p className="mt-4 flex items-center gap-1.5 text-[10px] text-primary"><Check size={12} />Looking good. Your budget is on track.</p></section>
          <section><div className="section-heading"><h2>Latest activity</h2><span className="size-1.5 rounded-full bg-primary" /></div>{[{ icon: Plane, text: <><strong>Emma</strong> added flight details to <strong>Lisbon</strong>.</>, time: 'Today, 14:30' }, { icon: ArrowDownLeft, text: <><strong>Alex</strong> added an expense of <strong>€48</strong> for dinner.</>, time: 'Today, 12:15' }, { icon: Vote, text: <><strong>Sophie</strong> created a new poll for <strong>Bali</strong>.</>, time: '02/12/2026, 18:05' }, { icon: Users, text: <><strong>Ryan</strong> joined your <strong>Tokyo</strong> trip.</>, time: '02/12/2026, 09:40' }].map((activity, index) => <div className="activity" key={index}><span className="activity-icon"><activity.icon size={14} /></span><div><p>{activity.text}</p><time>{activity.time}</time></div></div>)}</section>
        </aside></div>
        <footer className="footer"><span>Made for the journey, not just the destination.</span><span className="flex items-center gap-1.5"><Globe2 size={12} />TripMate · Sample workspace</span></footer>
      </main>
    </div>
    <Dialog open={newTrip} onOpenChange={setNewTrip}><DialogContent><DialogTitle>Create a Trip</DialogTitle><DialogDescription>A new adventure for your sample workspace.</DialogDescription><form className="form-grid" onSubmit={createTrip}><label>Trip name<Input name="title" placeholder="A weekend in Rome" required /></label><label>Destination<Input name="destination" placeholder="Rome, Italy" required /></label><div className="grid grid-cols-2 gap-4"><label>Start date<Input name="start" type="date" required /></label><label>End date<Input name="end" type="date" required /></label></div><label>Budget (€)<Input name="budget" type="number" min="0" step="1" defaultValue="1000" required /></label>{notice && <p role="alert" className="text-sm text-destructive">{notice}</p>}<Button type="submit"><Plus />Create Trip</Button></form></DialogContent></Dialog>
    <Dialog open={selectedTrip !== null} onOpenChange={open => { if (!open) setSelectedTrip(null); }}><DialogContent>{selectedTrip && <><DialogTitle>{selectedTrip.title}</DialogTitle><DialogDescription>{selectedTrip.destination}</DialogDescription><img className="h-48 w-full rounded-md object-cover" src={selectedTrip.image} alt={selectedTrip.destination} /><TripMeta trip={selectedTrip} /><div className="flex items-center justify-between"><Avatars count={selectedTrip.people} /><span className="status">{selectedTrip.status}</span></div><div className="budget-line"><span>Trip Budget</span><strong>{formatEuro(selectedTrip.budget)}</strong></div>{selectedTrip.id === 1 && <div className="border-t pt-4"><p className="flex items-center gap-2 text-sm font-semibold"><Plane size={16} />Outbound flight</p><p className="mt-2 text-xs text-muted-foreground">London → Lisbon · 12/12/2026 · {formatTravelTime(9, 30)}–{formatTravelTime(12, 15)}</p><p className="mt-4 flex items-center gap-2 text-sm font-semibold"><Hotel size={16} />Accommodation</p><p className="mt-2 text-xs text-muted-foreground">Lisbon Garden Hotel · 5 nights · Booking confirmed</p></div>}</>}</DialogContent></Dialog>
    <Dialog open={panel !== null} onOpenChange={open => { if (!open) setPanel(null); }}><DialogContent><DialogTitle>{panel === 'poll' ? 'Where should we stay in Bali?' : panel === 'profile' ? 'Your Account' : panel === 'help' ? 'Help & Support' : 'Notifications'}</DialogTitle><DialogDescription>{panel === 'poll' ? 'Bali, here we come · Accommodation poll' : panel === 'profile' ? 'Sample traveler profile' : panel === 'help' ? 'TripMate workspace information' : 'The latest updates from your travel group.'}</DialogDescription>{panel === 'poll' && <div className="grid gap-3">{['A villa in Ubud', 'A beachfront stay in Canggu', 'A resort in Seminyak'].map(option => <Button key={option} variant={vote === option ? 'secondary' : 'outline'} className="justify-between" onClick={() => setVote(option)}>{option}{vote === option ? <Check /> : <ChevronRight />}</Button>)}{vote && <p role="status" className="text-sm text-primary">Your vote for {vote.toLowerCase()} has been recorded in this sample workspace.</p>}</div>}{panel === 'profile' && <div className="flex items-center gap-4 py-4"><span className="avatar">JD</span><div><p className="font-semibold">Jamie Davis</p><p className="text-sm text-muted-foreground">jamie@example.com</p><p className="mt-2 text-xs text-muted-foreground">English · EUR (€)</p></div></div>}{panel === 'notifications' && <div className="space-y-5 text-sm"><p><strong>Emma added your Lisbon flight.</strong><br /><span className="text-muted-foreground">Today, 14:30</span></p><p><strong>Your group needs your vote.</strong><br /><span className="text-muted-foreground">Choose accommodation for Bali.</span></p><Button variant="outline" onClick={() => setPanel('poll')}><MessageSquare />View Group Poll</Button></div>}{panel === 'help' && <p className="text-sm leading-7 text-muted-foreground">This is a sample TripMate workspace. Trips and votes are kept only while this page stays open. Live bookings and account management are not connected.</p>}</DialogContent></Dialog>
  </div>;
}
