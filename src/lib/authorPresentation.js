export function formatAuthorLifespan({ born, died }) {
  if (born && died) return `${born}－${died}`
  if (born) return `${born}－至今`
  if (died) return `生年待补－${died}`
  return '生年待补'
}
