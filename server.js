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
    res.status(200).json({
        message: "Här kommer alla resmål",
        destinations: []
    });
});

server.get('/destinations/:id', (req, res) => {

})

server.post('/destinations', (req, res) => {

})

server.put('/destinations/:id', (req, res) => {

})

server.delete('/destinations/:id', (req, res) => {
    
})

server.listen(PORT, () => {
    console.log(`Servern körs på port ${PORT}`);
})

