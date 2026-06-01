require('dotenv').config()
const express = require('express')
const app = express()
const port = 1212

app.get('/', (req, res) => {
  res.send('SARVDNYA')
})

app.get('/twitter', (req,res) =>{
    res.send("notyourtypenpm")
})

app.get('/login', (req,res) =>{
    res.send('<h1>plz login here</h1>')
})

app.get('/developer' , (req,res) =>{
    res.send('<h1>hello developer nice to meet you</h1>')
})

app.get('/express' , (req,res) => {
    res.send('<a href="https://expressjs.com/en/">EXPRESS</a>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})