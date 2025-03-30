const express = require('express')
const app = express()
const config = require('./config/default')

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
})