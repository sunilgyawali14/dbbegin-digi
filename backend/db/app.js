require('dotenv/config');
const express = require('express');
const routes = require('./routes/user-post.route.js');

const app = express();

app.use(express.json());
app.use('/api', routes);

app.get('/', (req, res) => {
  res.send({ status: 'ok', message: 'Prisma Express API running on port 8000' });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
