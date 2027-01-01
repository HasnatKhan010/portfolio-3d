import { isIP } from "node:net";

// The shared limit lives at Vercel's edge. These bounded, process-local
// windows add a backstop for bursts and cap spend within each warm instance.
function windowLimit(max: number, period: number) {
  let count = 0;
  let resets = 0;
  return (now: number) => {
    if (now >= resets) {
      count = 0;
      resets = now + period;
    }
    if (count >= max) return Math.ceil((resets - now) / 1000);
    count++;
    return 0;
  };
}

export function createLimits() {
  const clients = new Map<string, number>();
  const overflow = windowLimit(8, 60_000);
  const minute = windowLimit(24, 60_000);
  const day = windowLimit(300, 86_400_000);
  let reset = 0;
  let active = 0;

  return {
    visitor(address: string | undefined, now: number) {
      if (now >= reset) {
        clients.clear();
        reset = now + 60_000;
      }
      const key = address && isIP(address) ? address : "unknown";
      const count = clients.get(key) ?? 0;
      if (!count && clients.size >= 2048) return overflow(now);
      if (count >= 8) return Math.ceil((reset - now) / 1000);
      clients.set(key, count + 1);
      return 0;
    },
    reserve(now: number) {
      if (active >= 3) return 5;
      const wait = minute(now) || day(now);
      if (!wait) active++;
      return wait;
    },
    release() { active--; },
  };
}
