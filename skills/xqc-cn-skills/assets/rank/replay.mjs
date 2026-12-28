import { score } from './score.mjs'

const start = 1000
const results = [
  { matchId: 'A17', delta: -100 },
  { matchId: 'B42', delta: -100 },
  { matchId: 'A17', delta: -100 },
  { matchId: 'B42', delta: -100 },
]

console.log('起分', start)
for (const [index, event] of results.entries()) {
  console.log(index + 1, event.matchId, event.delta, '→', score(start, results.slice(0, index + 1)))
}
