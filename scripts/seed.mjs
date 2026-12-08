import mysql from 'mysql2/promise'
process.loadEnvFile('.env.local')

const conn = await mysql.createConnection({
  host: process.env.DB_HOST, user: process.env.DB_USER, password: process.env.DB_PASSWORD, multipleStatements: true,
})
await conn.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`; USE \`${process.env.DB_NAME}\`;
DROP TABLE IF EXISTS orders; DROP TABLE IF EXISTS concerts;
CREATE TABLE concerts (
  id INT AUTO_INCREMENT PRIMARY KEY, artist VARCHAR(100), venue VARCHAR(100), city VARCHAR(60),
  event_date DATETIME, description TEXT, price DECIMAL(8,2), capacity INT, tickets_available INT);
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY, concert_id INT, quantity INT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (concert_id) REFERENCES concerts(id));`)

const rows = [
  ['The Midnight Echoes', 'Greenfield Arena', 'Austin, TX', '2027-02-14 20:00', 'Synth-pop night with a full light show.', 79.5, 5000],
  ['Luna Reyes', 'Harbor Theater', 'Seattle, WA', '2027-02-27 19:30', 'Intimate acoustic set from the Latin-folk singer.', 55, 1200],
  ['Iron Canyon', 'Red Rock Amphitheater', 'Denver, CO', '2027-03-08 19:00', 'Stadium rock, two openers.', 95, 8000],
  ['DJ Prism', 'Neon Warehouse', 'Chicago, IL', '2027-03-20 22:00', 'All-night electronic set. 18+.', 45, 2500],
  ['The Velvet Strings', 'Symphony Hall', 'Boston, MA', '2027-04-02 20:00', 'A string quartet plays modern pop covers.', 65, 900],
  ['Maya & The Tides', 'Beachfront Stage', 'San Diego, CA', '2027-04-18 18:00', 'Sunset indie-folk on the water.', 60, 3000],
]
for (const [a, v, c, d, desc, p, cap] of rows)
  await conn.query('INSERT INTO concerts (artist, venue, city, event_date, description, price, capacity, tickets_available) VALUES (?,?,?,?,?,?,?,?)',
    [a, v, c, d, desc, p, cap, cap])
console.log(`Seeded ${rows.length} concerts into ${process.env.DB_NAME}`)
await conn.end()
