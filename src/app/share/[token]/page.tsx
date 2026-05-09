import { getTripByToken } from "@/lib/services/store";

export default function SharePage({ params }: { params: { token: string } }) {
  const trip = getTripByToken(params.token);

  if (!trip) {
    return (
      <main>
        <h1>Share Link Not Found</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>Shared Weekend Explorer Trip</h1>
      {trip.options.map((opt) => (
        <section key={opt.id} className="card">
          <h2>{opt.optionType}</h2>
          {opt.days.map((day) => (
            <article key={`${opt.id}-${day.dayIndex}`}>
              <h3>Day {day.dayIndex + 1}</h3>
              <ul>
                {day.stops.map((stop) => (
                  <li key={stop.poiId}>{stop.name}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      ))}
    </main>
  );
}
