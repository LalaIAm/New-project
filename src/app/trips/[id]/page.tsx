"use client";

import { useEffect, useState } from "react";

type TripResponse = {
  id: string;
  options: Array<{
    id: string;
    optionType: string;
    totalDriveMinutes: number;
    totalEstCost: number;
    score: number;
    days: Array<{ dayIndex: number; summaryText: string; stops: Array<{ name: string; category: string }> }>;
  }>;
};

export default function TripPage({ params }: { params: { id: string } }) {
  const [trip, setTrip] = useState<TripResponse | null>(null);

  async function load() {
    const response = await fetch(`/api/trips/${params.id}`);
    const data = await response.json();
    setTrip(data);
  }

  useEffect(() => {
    void load();
  }, []);

  async function share() {
    const response = await fetch(`/api/trips/${params.id}/share`, { method: "POST" });
    const data = await response.json();
    if (data.shareUrl) window.alert(`Share URL: ${data.shareUrl}`);
  }

  return (
    <main>
      <h1>Itinerary Options</h1>
      <button onClick={share}>Create Share Link</button>
      {!trip && <p>Loading...</p>}
      {trip?.options?.map((opt) => (
        <section className="card" key={opt.id}>
          <h2>{opt.optionType}</h2>
          <p>Drive: {opt.totalDriveMinutes} min | Cost est: ${opt.totalEstCost} | Score: {opt.score.toFixed(2)}</p>
          {opt.days.map((day) => (
            <article className="card" key={`${opt.id}-${day.dayIndex}`}>
              <h3>Day {day.dayIndex + 1}</h3>
              <p>{day.summaryText}</p>
              <ul>
                {day.stops.map((stop, i) => (
                  <li key={`${stop.name}-${i}`}>{stop.name} ({stop.category})</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      ))}
    </main>
  );
}
