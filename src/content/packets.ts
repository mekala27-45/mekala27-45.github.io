// Frozen XDP Watch example, one token per second and a one-second idle timeout.
export const packets = [
  {
    time: 0,
    flow: 'A',
    one: 'Pass',
    two: 'Pass',
    reason: 'Both tables have space for A. Each starts with a full token.',
  },
  {
    time: 800,
    flow: 'B',
    one: 'Drop',
    two: 'Pass',
    reason: 'A still holds the first slot. Only the larger table has room for B.',
  },
  {
    time: 900,
    flow: 'B',
    one: 'Drop',
    two: 'Drop',
    reason: 'One table is full. In the other, B has earned back only 0.1 tokens.',
  },
  {
    time: 1000,
    flow: 'B',
    one: 'Pass',
    two: 'Drop',
    reason: 'A expires. B gets a fresh token in the smaller table but is still short in the larger.',
  },
] as const
