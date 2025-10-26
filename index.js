// index.js
// Entry point for the backend

// Load environment variables from .env


const express = require('express');
const app = express();

// Middleware
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Example route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Import additional routes (if you have routes folder)
// const userRoutes = require('./routes/users');
// app.use('/api/users', userRoutes);

// Set the port from environment variable or default to 5000
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
