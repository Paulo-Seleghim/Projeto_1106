const express = require('express');
const router = express.Router();
const leituraRoutes = require('./leituraRoutes');
router.get('/', (req, res) => res.json({ status: "Online", project: "backend-base-em" }));
router.get('/api/health', (req, res) => res.json({ status: "ok" }));
router.use('/api/leituras', leituraRoutes);
module.exports = router;