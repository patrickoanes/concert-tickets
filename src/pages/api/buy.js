import { pool } from '@/lib/db'

// Atomic purchase: the WHERE clause prevents overselling under concurrent requests.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const concertId = Number(req.body.concertId)
  const quantity = Math.min(Math.max(Number(req.body.quantity) || 1, 1), 10)
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const [r] = await conn.query(
      'UPDATE concerts SET tickets_available = tickets_available - ? WHERE id = ? AND tickets_available >= ?',
      [quantity, concertId, quantity])
    if (r.affectedRows === 0) {
      await conn.rollback()
      return res.redirect(303, `/tickets/${concertId}?result=soldout`)
    }
    await conn.query('INSERT INTO orders (concert_id, quantity) VALUES (?, ?)', [concertId, quantity])
    await conn.commit()
    res.redirect(303, `/tickets/${concertId}?result=ok`)
  } catch (e) {
    await conn.rollback()
    res.status(500).json({ error: 'purchase failed' })
  } finally {
    conn.release()
  }
}
