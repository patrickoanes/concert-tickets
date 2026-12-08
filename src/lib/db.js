import mysql from 'mysql2/promise'

// One shared pool (avoids the connection leaks seen with per-request connections).
const globalForDb = globalThis
export const pool =
  globalForDb.__pool ||
  (globalForDb.__pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'concerts',
    connectionLimit: 10,
  }))

const COLS = `id, artist, venue, city, DATE_FORMAT(event_date, '%a, %b %e %Y %l:%i %p') AS event_date,
  description, price, capacity, tickets_available`
export const listConcerts = async () => (await pool.query(`SELECT ${COLS} FROM concerts ORDER BY event_date`))[0]
export const getConcert = async (id) => (await pool.query(`SELECT ${COLS} FROM concerts WHERE id = ?`, [id]))[0][0] || null
