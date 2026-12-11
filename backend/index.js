import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import mysql from 'mysql2'

const app = express()
const PORT = process?.env?.PORT || 3000

var conn = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4',
    timezone: 'Z'
})

const db = conn.promise()

app.use(cors())
app.use(express.json())

const demonstrationSelect = `
    SELECT d.id, d.name, d.date, d.count, d.image, d.party, d.leader_id,
        a.name AS leader_name, a.image AS leader_image
    FROM demonstrations d
    LEFT JOIN attendants a ON a.id = d.leader_id`

async function findDemonstration(id) {
    const [rows] = await db.query(`${demonstrationSelect} WHERE d.id = ?`, [id])
    return rows[0]
}

app.get('/api/demonstrations', async (req, res) => {
    try {
        const [rows] = await db.query(`${demonstrationSelect} ORDER BY d.id`)
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.get('/api/attendants/by-demonstration/:demonstration_id', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT a.id, a.name, a.image
            FROM attendants a
            JOIN marching m ON m.attendant_id = a.id
            WHERE m.demonstration_id = ?
            ORDER BY a.id`,
            [req.params.demonstration_id]
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.get('/api/marching/by-search/:search_word', async (req, res) => {
    try {
        const word = `%${req.params.search_word}%`
        const [rows] = await db.query(
            `SELECT d.id AS demonstration_id, d.name AS demonstration_name, d.date, d.count,
                d.image AS demonstration_image, d.party,
                a.id AS attendant_id, a.name AS attendant_name, a.image AS attendant_image
            FROM marching m
            JOIN demonstrations d ON d.id = m.demonstration_id
            JOIN attendants a ON a.id = m.attendant_id
            WHERE d.name LIKE ? OR a.name LIKE ? OR d.party LIKE ?
            ORDER BY d.id, a.id`,
            [word, word, word]
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.put('/api/demonstration', async (req, res) => {
    try {
        const { id } = req.body
        if (!id) {
            return res.status(400).json({ error: 'Az id megadása kötelező' })
        }
        if (!(await findDemonstration(id))) {
            return res.status(404).json({ error: 'Nincs ilyen menet' })
        }

        const changes = []
        const values = []
        for (const field of ['name', 'date', 'count', 'image', 'party', 'leader_id']) {
            if (req.body[field] !== undefined) {
                changes.push(`${field} = ?`)
                values.push(req.body[field])
            }
        }
        if (changes.length > 0) {
            await db.query(`UPDATE demonstrations SET ${changes.join(', ')} WHERE id = ?`, [...values, id])
        }
        res.json(await findDemonstration(id))
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.post('/api/demonstration', async (req, res) => {
    try {
        const { name, date, count, image, party, leader_id } = req.body
        if (!name) {
            return res.status(400).json({ error: 'A név megadása kötelező' })
        }
        const [result] = await db.query(
            'INSERT INTO demonstrations (name, date, count, image, party, leader_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, date ?? null, count ?? 0, image ?? null, party ?? 'FIDESZ', leader_id ?? null]
        )
        res.status(201).json(await findDemonstration(result.insertId))
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.post('/api/marching', async (req, res) => {
    try {
        const { name, demonstration_id } = req.body
        if (!name || !demonstration_id) {
            return res.status(400).json({ error: 'A név és a menet azonosítója kötelező' })
        }
        if (!(await findDemonstration(demonstration_id))) {
            return res.status(404).json({ error: 'Nincs ilyen menet' })
        }
        const [result] = await db.query('INSERT INTO attendants (name) VALUES (?)', [name])
        await db.query('INSERT INTO marching (attendant_id, demonstration_id) VALUES (?, ?)', [
            result.insertId,
            demonstration_id
        ])
        res.status(201).json({ attendant_id: result.insertId, name, demonstration_id })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.get('/api/marching/by-party/:party_name', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT d.id AS demonstration_id, d.name AS demonstration_name, d.date, d.count, d.image, d.party,
                a.id AS attendant_id, a.name AS attendant_name, a.image AS attendant_image
            FROM demonstrations d
            JOIN marching m ON m.demonstration_id = d.id
            JOIN attendants a ON a.id = m.attendant_id
            WHERE d.party = ?
            ORDER BY d.id, a.id`,
            [req.params.party_name]
        )

        const demonstrations = []
        for (const row of rows) {
            let demonstration = demonstrations.find((item) => item.demonstration_id === row.demonstration_id)
            if (!demonstration) {
                demonstration = {
                    demonstration_id: row.demonstration_id,
                    demonstration_name: row.demonstration_name,
                    date: row.date,
                    count: row.count,
                    image: row.image,
                    party: row.party,
                    attendants: []
                }
                demonstrations.push(demonstration)
            }
            demonstration.attendants.push({
                id: row.attendant_id,
                name: row.attendant_name,
                image: row.attendant_image
            })
        }
        res.json(demonstrations)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`)
})

export { app, conn }
