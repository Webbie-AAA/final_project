const express = require("express")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes")
const categoryRoutes = require('./routes/categoryRoutes')
const subcategoryRoutes = require('./routes/subcategoryRoutes')
const taskRoutes = require('./routes/taskRoutes')

require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/categories", categoryRoutes)
app.use("/subcategories", subcategoryRoutes)
app.use("/tasks", taskRoutes)

const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

app.get("/", (req, res) => {
    res.send("Time Tide API is running")    
})

app.use("/auth", authRoutes)