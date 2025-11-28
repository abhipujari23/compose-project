const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
	user: process.env.DB_USER,
	host: process.env.DB_HOST,
	database: process.env.DB_NAME,
	password: process.env.DB_PASS,
	port: 5432,
});

app.get('/', async (req, res) => {
	res.send('Backend is running!');
});

app.get('/db', async (req, res) => {
	try{
		const result = await pool.query('SELECT NOW()');
		res.json({ db_time: result.rows[0] });
	} catch(err) {
		console.error(err);
		res.status(500).send("DB ERROR");
	}
});

app.get('/time', (req, res) => {
	res.json({ time: new Date().toISOString() });
});

app.listen(port, () => {
	console.log(`Backend running on port ${port}`);
});
