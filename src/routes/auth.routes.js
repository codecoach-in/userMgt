const express = require('express');
const router = express.Router();

//provide health check route
router.get('/', (req, res) => {
    res.send('User Management API is running');
});

module.exports = router;