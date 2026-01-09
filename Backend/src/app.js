const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors')

const app = express();

app.use(cors());
app.use(express.json()); // Middleware to parse JSON bodies

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

//  Yeh line fix kar di gayi hai
app.use('/ai', aiRoutes);

module.exports = app;
