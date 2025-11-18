const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// Talk to Python model
app.post('/api/chat', async (req, res) => {
  try {
    const response = await axios.post('http://localhost:5000/generate', {
      prompt: req.body.message
    });
    res.json({ reply: response.data.text });
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.listen(3001, () => console.log('Backend ready on 3001'));