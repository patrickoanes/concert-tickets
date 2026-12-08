import Link from 'next/link'
import { getConcert } from '@/lib/db'

// ISR: details rarely change. Unknown ids are rendered on first request, then cached.
export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' }
}

export async function getStaticProps({ params }) {
  const concert = await getConcert(params.id)
  if (!concert) return { notFound: true, revalidate: 60 }
  return { props: { concert, builtAt: new Date().toISOString() }, revalidate: 60 }
}

export default function Concert({ concert: c, builtAt }) {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 760, margin: '2rem auto', padding: '0 1rem' }}>
      <Link href="/">&larr; All concerts</Link>
      <h1>{c.artist}</h1>
      <p>{c.venue}, {c.city}<br />{c.event_date}</p>
      <p>{c.description}</p>
      <p><strong>${Number(c.price).toFixed(2)}</strong> per ticket</p>
      <Link href={`/tickets/${c.id}`}><button>Check availability &amp; buy</button></Link>
      <p style={{ color: '#666' }}>ISR page, generated {builtAt}</p>
    </main>
  )
}
