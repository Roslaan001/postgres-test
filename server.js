const express = require('express');
const { Client } = require('pg');

const app = express();
const port = process.env.PORT || 3000;
const connectionString = process.env.DATABASE_URL;

app.get('/', async (req, res) => {
  if (!connectionString) {
    return res.status(500).send('DATABASE_URL environment variable is not set.');
  }

  const client = new Client({ connectionString });
  
  try {
    await client.connect();
    const result = await client.query('SELECT NOW() as time');
    await client.end();
    
    res.send(`
      <div style="font-family: sans-serif; padding: 20px;">
        <h1 style="color: green;">Connection Successful! ✅</h1>
        <p>Successfully connected to the database.</p>
        <p><strong>Database time:</strong> ${result.rows[0].time}</p>
      </div>
    `);
  } catch (err) {
    res.status(500).send(`
      <div style="font-family: sans-serif; padding: 20px; color: red;">
        <h1>Connection Failed ❌</h1>
        <p>Could not connect to the database. Error details:</p>
        <pre style="background: #f4f4f4; padding: 15px; border-radius: 5px; color: black; overflow-x: auto;">${err.message}\n\n${err.stack}</pre>
      </div>
    `);
  }
});

app.listen(port, () => {
  console.log(`Test app listening on port ${port}`);
});
