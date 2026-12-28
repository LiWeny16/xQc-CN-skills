import { strictEqual } from 'node:assert'
import { test } from 'node:test'
import { score } from './score.mjs'

test('没打就不扣分', () => {
  strictEqual(score(1000, []), 1000)
})

test('两局各扣 100，两局都要算', () => {
  strictEqual(score(1000, [
    { matchId: 'A17', delta: -100 },
    { matchId: 'B42', delta: -100 },
  ]), 800)
})
