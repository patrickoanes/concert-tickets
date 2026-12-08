import Link from 'next/link'
import { getConcert } from '@/lib/db'

// SSR: ticket counts must be exact, so this page is rendered on every request.
export async function getServerSideProps({ params, query }) {
  const concert = await getConcert(params.id)
  if (!concert) return { notFound: true }
  return { props: { concert, renderedAt: new Date().toISOString(), result: query.result || null } }
}

export default function Tickets({ concert: c, renderedAt, result }) {
  const soldOut = c.tickets_available <= 0
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 760, margin: '2rem auto', padding: '0 1rem' }}>
      <Link href={`/concerts/${c.id}`}>&larr; {c.artist}</Link>
      <h1>Tickets: {c.artist}</h1>
      {result === 'ok' && <p style={{ color: 'green' }}>Purchase confirmed!</p>}
      {result === 'soldout' && <p style={{ color: 'crimson' }}>Not enough tickets left.</p>}
      <p><strong>{c.tickets_available}</strong> of {c.capacity} tickets left &middot; ${Number(c.price).toFixed(2)} each</p>
      {soldOut ? <p>Sold out.</p> : (
        <form method="POST" action="/api/buy">
          <input type="hidden" name="concertId" value={c.id} />
          <label>Quantity <input type="number" name="quantity" defaultValue={1} min={1} max={10} /></label>{' '}
          <button type="submit">Buy</button>
        </form>
      )}
      <p style={{ color: '#666' }}>SSR page, rendered {renderedAt}</p>
    </main>
  )
}
