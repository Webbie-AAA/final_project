require('dotenv').config()
const fs = require('fs') 
const db = require('./connect').default

const sql = fs.readFileSync('./database/userData.sql').toString()

db.query(sql)
    .then(data => {
        db.end()
        console.log('Database Setup Complete')
    })
    .catch((error) => console.log(error));