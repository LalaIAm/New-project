"use client";

import { useState } from "react";

const categories = ["nature", "sports", "art", "museums", "culture", "food", "music", "history"];

export default function HomePage() {
  const [tripId, setTripId] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  async function submit(formData: FormData) {
    setStatus("Creating trip...");
    const selected = categories
      .filter((c) => formData.get(c) === "on")
      .map((c) => ({ category: c, weight: 0.75 }));
    const payload = {
      originLat: Number(formData.get("originLat")),
      originLng: Number(formData.get("originLng")),
      startDate: String(formData.get("startDate")),
      endDate: String(formData.get("endDate")),
      maxDriveHours: Number(formData.get("maxDriveHours")),
      budgetBand: String(formData.get("budgetBand")),
      partyType: String(formData.get("partyType")),
      preferences: selected.length ? selected : [{ category: "nature", weight: 0.8 }]
    };
    const created = await fetch("/api/trips", { method: "POST", body: JSON.stringify(payload) }).then((r) => r.json());
    setTripId(created.tripId);
    setStatus("Generating itinerary options...");
    await fetch(`/api/trips/${created.tripId}/generate`, { method: "POST", headers: { "idempotency-key": crypto.randomUUID() } });
    window.location.href = `/trips/${created.tripId}`;
  }

  return (
    <main>
      <h1>Weekend Explorer</h1>
      <p>Discovery-first road trips for U.S. weekend travelers.</p>
      <form
        className="card"
        action={(formData) => {
          void submit(formData);
        }}
      >
        <label>
          Origin Latitude
          <input name="originLat" type="number" step="0.0001" defaultValue="41.8781" />
        </label>
        <label>
          Origin Longitude
          <input name="originLng" type="number" step="0.0001" defaultValue="-87.6298" />
        </label>
        <label>
          Start Date
          <input name="startDate" type="date" required />
        </label>
        <label>
          End Date
          <input name="endDate" type="date" required />
        </label>
        <label>
          Max Drive Hours / Day
          <input name="maxDriveHours" type="number" min="1" max="12" defaultValue="4" />
        </label>
        <label>
          Budget
          <select name="budgetBand" defaultValue="medium">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          Party Type
          <select name="partyType" defaultValue="couple">
            <option value="solo">Solo</option>
            <option value="couple">Couple</option>
            <option value="family">Family</option>
            <option value="friends">Friends</option>
          </select>
        </label>
        <div>
          <strong>Interests</strong>
          {categories.map((c) => (
            <label key={c} style={{ display: "block", textTransform: "capitalize" }}>
              <input name={c} type="checkbox" defaultChecked={c === "nature" || c === "food"} /> {c}
            </label>
          ))}
        </div>
        <button type="submit">Generate Trip</button>
        <p>{status}</p>
        <small>Trip ID: {tripId}</small>
      </form>
    </main>
  );
}
