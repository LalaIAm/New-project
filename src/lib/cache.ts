type CacheValue = { value: string; expiresAt: number };

const mem = new Map<string, CacheValue>();

export const cache = {
  async get(key: string): Promise<string | null> {
    const found = mem.get(key);
    if (!found) return null;
    if (Date.now() > found.expiresAt) {
      mem.delete(key);
      return null;
    }
    return found.value;
  },
  async set(key: string, value: string, ttlSeconds = 300): Promise<void> {
    mem.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
  }
};
