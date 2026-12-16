const express = require('express')
const taskRouter = require('./routes/gun')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(startedAt, req.method, req.originalUrl)
  })
  next()
})

app.get('/', (req, res) => {
  res.json({"message": "Server Health"}).status(200)
})

app.use("/api/gun", taskRouter)

app.use((req, res) => {
    res.json({error: `Маршрут ${req.originalUrl} не найден`}).status(404)
})


module.exports = app