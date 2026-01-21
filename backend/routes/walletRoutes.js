const express = require('express');
const router = express.Router();
const { getPackages, rechargeCoins, redeemGiftCard } = require('../controllers/walletController');
const { protect } = require('../middleware/authMiddleware');

router.get('/packages', getPackages);
router.post('/recharge', protect, rechargeCoins);
router.post('/redeem', protect, redeemGiftCard);

module.exports = router;
