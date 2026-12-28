export function score(start, results) {
  return results.reduce((total, result) => total + result.delta, start)
}
