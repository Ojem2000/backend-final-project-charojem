const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', auth, upload.array('images', 6), donationController.createDonation);
router.get('/nearby', donationController.getNearby);
router.get('/:id', donationController.getDonation);

module.exports = router;
