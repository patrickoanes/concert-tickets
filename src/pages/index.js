import Link from 'next/link'
import { listConcerts } from '@/lib/db'

// ISR: built once, regenerated in the background at most every 60 s.
export async function getStaticProps() {
  return { props: { concerts: await listConcerts(), builtAt: new Date().toISOString() }, revalidate: 60 }
}

export default function Home({ concerts, builtAt }) {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 760, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>Upcoming Concerts</h1>
      <p style={{ color: '#666' }}>ISR page, generated {builtAt} (refreshes every 60 s)</p>
      {concerts.map((c) => (
        <div key={c.id} style={{ borderBottom: '1px solid #ddd', padding: '1rem 0' }}>
          <h2 style={{ margin: 0 }}><Link href={`/concerts/${c.id}`}>{c.artist}</Link></h2>
          <div>{c.venue}, {c.city} &middot; {c.event_date}</div>
          <div>From ${Number(c.price).toFixed(2)}</div>
        </div>
      ))}
    </main>
  )
}
