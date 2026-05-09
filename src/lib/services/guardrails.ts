const requests = new Map<string, { count: number; windowStart: number }>();
const idempotency = new Map<string, string>();

export function checkRateLimit(key: string, limit = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const current = requests.get(key);
  if (!current || now - current.windowStart > windowMs) {
    requests.set(key, { count: 1, windowStart: now });
    return true;
  }
  current.count += 1;
  return current.count <= limit;
}

export function getIdempotentResponse(key: string): string | null {
  return idempotency.get(key) ?? null;
}

export function setIdempotentResponse(key: string, payload: string): void {
  idempotency.set(key, payload);
}
