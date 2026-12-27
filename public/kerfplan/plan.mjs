// Integer millimetres. Only adjacent finished pieces incur an allowance.
export function plan(stock, gap, lengths) {
  if (!Number.isInteger(stock) || stock < 1 || stock > 1_000_000)
    throw Error('Stock must be 1 to 1,000,000 whole millimetres.')
  if (!Number.isInteger(gap) || gap < 0 || gap > stock)
    throw Error('Enter a whole gap from zero to the stock length.')
  if (!Array.isArray(lengths) || lengths.length < 1 || lengths.length > 18)
    throw Error('Enter between 1 and 18 pieces.')
  if (lengths.some(n => !Number.isInteger(n) || n < 1 || n > stock))
    throw Error('Every piece needs a positive whole length that fits the stock.')

  // Transform the shared gap into a per-item charge with one refund per bar.
  const capacity = stock + gap
  const sizes = lengths.map(n => n + gap)
  const full = (1 << sizes.length) - 1
  const count = new Uint8Array(full + 1)
  const tail = new Uint32Array(full + 1)
  const last = new Uint8Array(full + 1)

  // For each subset minimize (bars, used length of last bar) in that order.
  // Adding a piece preserves this ordering, so retain one state per subset.
  for (let mask = 1; mask <= full; mask++) {
    count[mask] = 255
    for (let bits = mask; bits; bits &= bits - 1) {
      const bit = bits & -bits
      const id = 31 - Math.clz32(bit)
      const prev = mask ^ bit
      const extra = prev === 0 || tail[prev] + sizes[id] > capacity
      const bars = count[prev] + Number(extra)
      const used = (extra ? 0 : tail[prev]) + sizes[id]
      if (bars < count[mask] || (bars === count[mask] && used < tail[mask])) {
        count[mask] = bars
        tail[mask] = used
        last[mask] = id
      }
    }
  }

  const exact = Array.from({length: count[full]}, () => [])
  for (let mask = full; mask; mask ^= 1 << last[mask])
    exact[count[mask] - 1].push(last[mask])

  const greedy = [], remaining = []
  for (const id of sizes.map((_, i) => i).sort((a,b) => sizes[b] - sizes[a])) {
    let bin = remaining.findIndex(space => space >= sizes[id])
    if (bin < 0) {
      bin = greedy.length
      greedy.push([])
      remaining.push(capacity)
    }
    remaining[bin] -= sizes[id]
    greedy[bin].push(id)
  }
  function describe(layout) {
    return layout.map(ids => {
      const parts = ids.map(id => ({id: id + 1, mm: lengths[id]}))
      const allowance = gap * (ids.length - 1)
      const offcut = stock - allowance - parts.reduce((sum,p) => sum + p.mm, 0)
      return {parts, allowance, offcut}
    })
  }
  return {stock, gap, lengths: [...lengths], exact: describe(exact), greedy: describe(greedy)}
}
