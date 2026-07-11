const express = require('express');
const router = express.Router();

//provide health check route
router.get('/', (req, res) => {
    res.render('index');
});

module.exports = router;