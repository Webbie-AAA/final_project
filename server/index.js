require('dotenv').config()

const express = require("express")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes")
const taskRouter = require('./routes/taskLog')

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

app.get("/", (req, res) => {
    res.send("Time Tide API is running")    
})

app.use("/auth", authRoutes)
app.use('/task-log', taskRouter)

module.exports = app;
