require('dotenv').config();
const express = require("express");
const app = express()
const cors = require('cors')
require('./models/db')
const userRouter = require('./routes/userRoutes')

const port = process.env.PORT || 5000;
app.use(cors())
app.use(express.json())

app.use('/api', userRouter)

app.listen(port, () => `Server running on port ${port} 🔥`);