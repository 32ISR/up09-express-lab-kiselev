const app = require('./app')

const PORT = process.env.PORT || 6767

app.listen(PORT, () => {
  console.log(`Сервера запущен на ${PORT}`)
})