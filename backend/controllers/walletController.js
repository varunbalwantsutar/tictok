const User = require('../models/User');

// Static Coin Packages Configuration
const COIN_PACKAGES = [
    { id: 1, coins: 70, price: 0.74, label: '$0.74' },
    { id: 2, coins: 350, price: 3.70, label: '$3.70' },
    { id: 3, coins: 700, price: 7.40, label: '$7.40' },
    { id: 4, coins: 1400, price: 14.80, label: '$14.80' },
    { id: 5, coins: 3500, price: 37.00, label: '$37.00' },
    { id: 6, coins: 7000, price: 74.00, label: '$74.00' },
    { id: 7, coins: 17500, price: 185.00, label: '$185.00' },
    { id: 8, coins: 'Custom', price: null, label: 'Large amount' } // special case
];

// @desc Get available coin packages
// @route GET /api/v1/wallet/packages
const getPackages = (req, res) => {
    res.json(COIN_PACKAGES);
};

// @desc Recharge coins (Simulate payment)
// @route POST /api/v1/wallet/recharge
// @access Private
const rechargeCoins = async (req, res) => {
    const { packageId, customAmount } = req.body;
    let coinsToAdd = 0;

    if (customAmount) {
        coinsToAdd = parseInt(customAmount);
    } else {
        const pkg = COIN_PACKAGES.find(p => p.id === packageId);
        if (pkg && typeof pkg.coins === 'number') {
            coinsToAdd = pkg.coins;
        }
    }

    if (coinsToAdd <= 0) {
        return res.status(400).json({ message: 'Invalid amount' });
    }

    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.coins = (user.coins || 0) + coinsToAdd;
        await user.save();

        res.json({
            success: true,
            newBalance: user.coins,
            message: `Successfully added ${coinsToAdd} coins!`
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Redeem a gift card code
// @route POST /api/v1/wallet/redeem
// @access Private
const redeemGiftCard = async (req, res) => {
    const { code } = req.body;

    // Mock Valid Codes (In real app, check against database)
    const VALID_CODES = {
        'TIKTOK100': 100,
        'GIFT500': 500,
        'WELCOME2025': 2025,
        'BONUS50': 50
    };

    const coinsToAdd = VALID_CODES[code];

    if (!coinsToAdd) {
        return res.status(400).json({ success: false, message: 'Invalid or expired gift code' });
    }

    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Check if code was already used? (Skipping for simple demo)

        user.coins = (user.coins || 0) + coinsToAdd;
        await user.save();

        res.json({
            success: true,
            newBalance: user.coins,
            added: coinsToAdd,
            message: `Successfully redeemed ${coinsToAdd} coins!`
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPackages, rechargeCoins, redeemGiftCard };
