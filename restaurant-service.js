// restaurant-service.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Include at least five sample restaurant records
const restaurants = [
  { id: 1, name: 'Pasta Palace', cuisine: 'Italian', location: 'Downtown' },
  { id: 2, name: 'Curry Corner', cuisine: 'Indian', location: 'Midtown' },
  { id: 3, name: 'Sushi Spot', cuisine: 'Japanese', location: 'Uptown' },
  { id: 4, name: 'Burger Barn', cuisine: 'American', location: 'Suburb' },
  { id: 5, name: 'Taco Tower', cuisine: 'Mexican', location: 'City Center' }
];

// REST API to search for restaurants by cuisine, name, or location
app.get('/restaurants', (req, res) => {
  const { cuisine, name, location } = req.query;
  let results = restaurants;

  if (cuisine) {
    results = results.filter(r => r.cuisine.toLowerCase().includes(cuisine.toLowerCase()));
  }
  if (name) {
    results = results.filter(r => r.name.toLowerCase().includes(name.toLowerCase()));
  }
  if (location) {
    results = results.filter(r => r.location.toLowerCase().includes(location.toLowerCase()));
  }

  res.json(results);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Restaurant Service is running on port ${PORT}`);
});
