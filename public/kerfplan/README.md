# KerfPlan

[Try the planner](https://mekala27-45.github.io/kerfplan/)

Compare first fit decreasing with an exact layout for up to 18 parts of one material and cross-section. All dimensions are whole millimetres. The CSV lists parts in bar order, with the original piece ID, the gap before each part and the offcut on each final row.

## Reproduce

Run `node --test plan.test.mjs` from this folder with Node 22. Serve this directory with a static HTTP server to run the interface. No dependencies or accounts are required.

For 6,000 mm stock and a 3 mm gap, try 3,600, 3,000, 1,794 and three pieces of 1,197 mm. First fit decreasing uses three bars. The optimum uses two. The parts occupy 11,985 mm, four gaps take 12 mm and 3 mm remain.

## Why the minimum is exact

Add one gap to each part and to the capacity of each bar. A group of k parts now pays for exactly k minus one gaps. For every subset keep the layout with the fewest bars, breaking ties by the space used on the last bar. For each possible last piece, append it to the previous tail if possible or open another bar.

Appending the same piece preserves the ordering of states. A smaller tail can fit anything a larger tail fits. A state with fewer bars can open one and still have no more bars than its rival, with at most the same last load if tied. Every feasible packing can be read as an ordering of its pieces, so no better state is lost. Backtracking the recorded last pieces recovers the layout.

Time is O(n × 2ⁿ) and storage is O(2ⁿ). Tests compare 600 seeded orders with an independent enumeration of assignments and verify conservation of material and piece identities.

The objective is purchased bar count. Offcut value, trim, final separation cuts, defects, clamps, mixed stock and tooling constraints are outside this model.
