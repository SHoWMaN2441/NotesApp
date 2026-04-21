require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const app = express();

app.use(
  cors({
    origin: '*',
  })
);
app.use(express.json());

connectDB();

app.use('/api/notes', require('./routes/note.routes'));

app.listen(5000, () => {
  console.log('🚀 Server running on 5000');
});
