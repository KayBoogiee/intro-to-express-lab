// app.js

const express = require('express')
const app = express()

// 1. Be Polite, Greet the User
app.get('/greetings/:username', (req, res) => {
  // Extract username from URL
  const username = req.params.username
  // Respond with custom greeting
  res.send(`Hello there, ${username}!`)
})

// 2. Rolling the Dice
app.get('/roll/:number', (req, res) => {
  const num = Number(req.params.number)
  // Validate if parameter is a number
  if (isNaN(num)) {
    res.send('You must specify a number.')
    return
  }
  // Generate random whole number in [0, num]
  const roll = Math.floor(Math.random() * (num + 1))
  res.send(`You rolled a ${roll}.`)
})

// 3. I Want THAT One!
const collectibles = ['Sword', 'Shield', 'Potion', 'Ring'] // Example data array
app.get('/collectibles/:index', (req, res) => {
  const idx = Number(req.params.index)
  // Validate index
  if (isNaN(idx) || idx < 0 || idx >= collectibles.length) {
    res.send('Invalid collectible index.')
    return
  }
  res.send(collectibles[idx])
})

module.exports = app


const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Hahnesses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
]

app.get('/shoes', (req, res) => {
  let results = shoes
  if (req.query.type) {
    results = results.filter(shoe => shoe.type === req.query.type)
  }
  if (req.query.maxPrice) {
    const max = Number(req.query.maxPrice)
    results = results.filter(shoe => shoe.price <= max)
  }
  res.send(results)
})
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('listening on', PORT))
