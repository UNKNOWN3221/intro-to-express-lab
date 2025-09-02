const express = require('express')
const morgan = require('morgan')

const app = express()
const port = 3000;


app.use(morgan('dev'));


app.get('/greeting/:name', (req, res)=> {
    res.send(`Hello there ${req.params.name}`)
})


app.get('/roll/:ranNum',(req, res)=> {
    if (req.params.ranNum>=0 && req.params.ranNum<=1000){
        res.send(`You rolled ${Math.floor(Math.random() * (Number(req.params.ranNum) + 1))}`)
    }else{
        res.send(`You must specify a number.`)
    }
})

app.get('/collectibles/:index', (req, res)=>{
    const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
if (req.params.index>3){
    res.send('This item is not yet in stock. Check back soon!')
    return;
}
collectible = collectibles[req.params.index]
const name = collectible.name;
const price = collectible.price;
res.send(`So, you want the ${name}? For ${price}, it can be yours!`)
})
  

app.get('/shoes', (req, res)=> {
      const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
  let result = shoes
  if (req.query['min-price']){
    result = result.filter(shoe=> shoe.price >= Number(req.query['min-price']))
  }
  if (req.query['max-price']){
    result = result.filter(shoe=> shoe.price<= Number(req.query['max-price']))
  }
  if (req.query.type){
    result = result.filter(shoe => shoe.type === req.query.type)
  }
  res.send(result)
})




app.listen(port, () => {
  console.log('Listening on port 3000')
});