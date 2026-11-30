import PageHead from '../components/PageHead';
import { EventItem, NoEvents } from '../components/BlogParts';
import { pastEvents, upcomingEvents } from '../lib/blog';

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents().slice(0, 8);
  return (
    <>
      <PageHead title="Eventos" lede="Festas, provas e convívios marcados pela Associação." />
      <section className="section">
        <div className="wrap">
          <h2>Próximos eventos</h2>
          {upcoming.length ? (
            <ul className="event-list">
              {upcoming.map((e) => (
                <EventItem key={e.id} e={e} />
              ))}
            </ul>
          ) : (
            <NoEvents />
          )}
          {past.length > 0 && (
            <>
              <h2 style={{ marginTop: '3.5rem' }}>Eventos anteriores</h2>
              <ul className="event-list">
                {past.map((e) => (
                  <EventItem key={e.id} e={e} />
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
