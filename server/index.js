require('dotenv').config()

const express = require("express")
const cors = require("cors")
const path = require('path')

const authRoutes = require("./routes/authRoutes")
const taskRouter = require('./routes/taskLog')
const categoryRoutes = require('./routes/categoryRoutes')
const subcategoryRoutes = require('./routes/subcategoryRoutes')
const taskRoutes = require('./routes/taskRoutes')
const taskLogRoutes = require('./routes/taskLog')

const app = express()
app.use('/stats', express.static(
    path.join(__dirname, '../data/data-visulisation')
))

app.use(cors())
app.use(express.json())

app.use("/categories", categoryRoutes)
app.use("/subcategories", subcategoryRoutes)
app.use("/tasks", taskRoutes)
app.use('/tasklogs', taskLogRoutes)

const PORT = process.env.PORT

app.listen(PORT, (error) => {
    if (error) {
        console.error(error)
        return
    }

    console.log(`Server is running on port ${PORT}`)
})

app.get("/", (req, res) => {
    res.send("Time Tide API is running")    
})

app.use("/auth", authRoutes)
app.use('/task-log', taskRouter)

module.exports = app;
