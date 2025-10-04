// routes/modules.js or routes/courses.js
const express = require('express');
const router = express.Router();

// GET all courses
router.get('/courses', (req, res) => {
  res.json([
    { id: 1, name: "Math" },
    { id: 2, name: "Science" }
  ]);
});

module.exports = router;
