const express = require('express');   // Import the web server library
const app = express();                // Create a web server
const PORT = process.env.PORT || 3000; // Use env variable or default to 3000

// When someone visits the homepage, reply with JSON
app.get('/', (req, res) => {
  res.json({ message: 'Hello from DevOps demo!', status: 'ok' });
});

// Health check endpoint — Docker uses this to know app is alive
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app; // Export so tests can use it