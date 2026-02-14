const express = require('express');
const postRoutes = require('./server/routes/post.routes');
require('dotenv').config;

const app = express();

app.use(express.json());

const connectDB = require('./server/config/db')

connectDB();


app.use('/api/posts', postRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});