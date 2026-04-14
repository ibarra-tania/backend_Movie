const express = require('express');
const cors = require('cors');
const driver = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Obtener películas
app.get('/movies', async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run("MATCH (m:Movie) RETURN m");

    const movies = result.records.map(record => record.get('m').properties);
    res.json(movies);
  } catch (error) {
    res.status(500).send(error);
  } finally {
    await session.close();
  }
});

// Recomendaciones simples
app.get('/recommendations/:user', async (req, res) => {
  const session = driver.session();
  const user = req.params.user;

  try {
    const result = await session.run(`
      MATCH (u:User {name: $user})-[:RATED]->(m:Movie)-[:BELONGS_TO]->(g:Genre)
      MATCH (rec:Movie)-[:BELONGS_TO]->(g)
      WHERE NOT (u)-[:RATED]->(rec)
      RETURN DISTINCT rec
    `, { user });

    const recs = result.records.map(r => r.get('rec').properties);
    res.json(recs);
  } catch (error) {
    res.status(500).send(error);
  } finally {
    await session.close();
  }
});

app.listen(3000, () => console.log("Servidor corriendo en puerto 3000"));