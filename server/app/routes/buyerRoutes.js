const express = require('express');
const router = express.Router();
const BuyerController = require('../controllers/BuyerController');
const { authenticate, authorize } = require('../middlewares/auth');

router.get(
    '/dashboard',
    authenticate,
    authorize('contact_agent'),
    BuyerController.getBuyerDashboard
);

router.post(
    '/request-agent',
    authenticate,
    authorize('contact_agent'),
    BuyerController.requestAgentPromotion
);

// Send a buy/rent request for a property
router.post(
    '/request',
    authenticate,
    authorize('contact_agent'),
    BuyerController.createPropertyRequest
);

// Cancel a property request
router.delete(
    '/request/:id',
    authenticate,
    authorize('contact_agent'),
    BuyerController.cancelRequest
);

module.exports = router;