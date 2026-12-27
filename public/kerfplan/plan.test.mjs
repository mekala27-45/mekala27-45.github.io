import test from 'node:test'
import assert from 'node:assert/strict'
import {plan} from './plan.mjs'

function brute(stock, gap, parts, bins = [], i = 0) {
  if (i === parts.length) return bins.length
  let best = brute(stock, gap, parts, [...bins, parts[i]], i + 1)
  for (let k = 0; k < bins.length; k++) {
    if (bins[k] + gap + parts[i] > stock) continue
    const next = [...bins]
    next[k] += gap + parts[i]
    best = Math.min(best, brute(stock, gap, parts, next, i + 1))
  }
  return best
}
test('first fit decreasing wastes one bar in the sample', () => {
  const p = plan(6000, 3, [3600,3000,1794,1197,1197,1197])
  assert.equal(p.greedy.length, 3)
  assert.equal(p.exact.length, 2)
  assert.equal(p.exact.reduce((s,b) => s + b.offcut, 0), 3)
})
test('independent enumeration of 600 small orders', () => {
  let seed = 52
  const random = n => (seed = seed * 16807 % 2147483647) % n
  for (let k = 0; k < 600; k++) {
    const lengths = Array.from({length:1 + random(8)}, () => 1 + random(20))
    const gap = random(5)
    const {greedy,exact} = plan(20,gap,lengths)
    assert.equal(exact.length, brute(20,gap,lengths))
    for (const layout of [greedy,exact]) {
      const pieces = layout.flatMap(b => b.parts).sort((a,b) => a.id-b.id)
      assert.deepEqual(pieces, lengths.map((mm,i) => ({mm,id:i+1})))
      for (const b of layout) {
        assert.ok(b.offcut >= 0)
        assert.equal(b.allowance, gap*(b.parts.length-1))
        assert.equal(b.offcut+b.allowance+b.parts.reduce((s,p) => s+p.mm,0),20)
      }
    }
  }
})
test('bounds, duplicate lengths and invalid orders', () => {
  assert.equal(plan(10,0,Array(18).fill(5)).exact.length,9)
  assert.equal(plan(10,1,[5,5]).exact.length,2)
  for (const order of [[],[0],[11],[1.5],Array(19).fill(2)]) assert.throws(()=>plan(10,0,order))
  assert.throws(()=>plan(10,-1,[1]))
  assert.throws(()=>plan(NaN,0,[1]))
})
