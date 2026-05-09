export function logEvent(eventType: string, payload: Record<string, unknown>): void {
  // Replace with OpenTelemetry/DataDog wiring in production.
  console.info(JSON.stringify({ level: "info", eventType, payload, at: new Date().toISOString() }));
}
