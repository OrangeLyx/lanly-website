import 'dotenv/config'
import express from 'express'
import mysql from 'mysql2/promise'

const app = express()
const port = Number(process.env.PORT || 3001)

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'lanly',
  waitForConnections: true,
  connectionLimit: 5,
})

app.use(express.json({ limit: '100kb' }))

app.get('/api/health', async (_request, response) => {
  try {
    await pool.query('SELECT 1')
    response.json({ ok: true, database: 'connected' })
  } catch (error) {
    response.status(503).json({ ok: false, database: 'unavailable' })
  }
})

app.post('/api/contact', async (request, response) => {
  const body = request.body || {}
  const requiredFields = ['name', 'email']

  if (requiredFields.some((field) => !String(body[field] || '').trim())) {
    return response.status(400).json({ error: 'Name and email are required.' })
  }

  try {
    await pool.execute(
      `INSERT INTO contact_submissions
        (name, company, email, phone, address, city, state, zip, product, processes,
         temperature, moisture, line_speeds, cycle_times, utilities, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        body.name,
        body.company || null,
        body.email,
        body.phone || null,
        body.address || null,
        body.city || null,
        body.state || null,
        body.zip || null,
        body.product || null,
        JSON.stringify(Array.isArray(body.processes) ? body.processes : []),
        body.temperature || null,
        body.moisture || null,
        body.lineSpeeds || null,
        body.cycleTimes || null,
        JSON.stringify(Array.isArray(body.utilities) ? body.utilities : []),
        body.notes || null,
      ],
    )

    return response.status(201).json({ ok: true })
  } catch (error) {
    console.error('Contact submission failed:', error.message)
    return response.status(500).json({ error: 'We could not save your request. Please try again.' })
  }
})

app.listen(port, () => {
  console.log(`Lanly API listening on http://localhost:${port}`)
})
