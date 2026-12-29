const express = require('express');
const server = express();
const Database = require('better-sqlite3');
const db = new Database('destinations.db');

db.prepare(`
    CREATE TABLE IF NOT EXISTS destinations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        city TEXT NOT NULL,
        country TEXT NOT NULL,
        description TEXT,
        priority INTEGER NOT NULL
    )
`).run();

const PORT = 3000;

server.use(express.json());

server.get('/destinations', (req, res) => {
    try{
        const destinations = db.prepare("SELECT * FROM destinations").all();
        res.status(200).json(destinations);
    } catch (error) {
        res.status(500).json({
            error: "Kunde inte hämta resmålen"
        });
    } 
});

server.get('/destinations/:id', (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Ogiltigt ID"
            });
        }
        const destination = db.prepare("SELECT * FROM destinations WHERE id = ?").get(id);
        
        if (!destination) {
            return res.status(404).json({
                error: "Resmålet hittades inte"
            });
        }

        res.status(200).json(destination);

    } catch (error) {
        res.status(500).json({
            error: "Kunde inte hämta resmålet"
        });
    }
});

server.post('/destinations', (req, res) => {
    try {
        const { city, country, description, priority } = req.body;

        if (typeof city !== "string" || !city.trim() ||
            typeof country !== "string" || !country.trim() ||
            !Number.isInteger(priority) || priority < 1 || priority > 5)
            {
                return res.status(400).json({
                    error: "Ange stad, land och prioritet mellan 1 och 5"
                });
            }

            if (description != null && typeof description !== "string")
            {
                return res.status(400).json({
                    error: "Beskrivningen måste vara text"
                });
            }
            const result = db.prepare(
                `INSERT INTO destinations (city, country, description, priority)
                VALUES (?, ?, ?, ?)`
            ).run(city.trim(), country.trim(), description ?? null, priority);

            const destionation = db.prepare(
                `SELECT * FROM destinations WHERE id = ?`
            ).get(result.lastInsertRowid);

            res.status(201).json({
                message: "Resmålet har lagts till",
                destination: destination 
            });
        } catch (error) {
            res.status(500).json({
                error: "Kunde inte lägga till resmålet"
            });
        }   
});

server.put('/destinations/:id', (req, res) => {

})

server.delete('/destinations/:id', (req, res) => {
    
})

server.listen(PORT, () => {
    console.log(`Servern körs på port ${PORT}`);
})

