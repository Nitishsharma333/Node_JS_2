const express = require('express');
const router = express.Router();

let cards = [];
let nextId = 1;

// GET: List all cards
router.get('/', (req, res) => {
  res.json({ success: true, cards });
});

// POST: Add a new card
router.post('/', (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ success: false, message: 'Suit and value are required.' });
  }
  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);
  res.status(201).json({ success: true, message: 'Card added successfully.', card: newCard });
});

// GET: Retrieve a card by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find(c => c.id === id);
  if (!card) {
    return res.status(404).json({ success: false, message: 'Card not found.' });
  }
  res.json({ success: true, card });
});

// DELETE: Remove a card by ID
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Card not found.' });
  }
  const removed = cards.splice(index, 1);
  res.json({ success: true, message: 'Card deleted successfully.', removed });
});

module.exports = router;
