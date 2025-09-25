const express = require('express');
const router = express.Router();
const AgentController = require('../controllers/AgentController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { confirmPropertySchema } = require('../validations/agentValidation');

router.get(
    '/dashboard',
    authenticate,
    authorize('update_own_property'), // agent permission
    AgentController.getAgentDashboard
);

router.get(
    '/requests',
    authenticate,
    authorize('update_own_property'),
    AgentController.getAgentRequests
);

// Confirm property sold/rented (agent only)
router.post(
    '/confirm/:propertyId',
    authenticate,
    authorize('update_own_property'),
    validate(confirmPropertySchema),
    AgentController.confirmProperty
);

// Approve/reject buyer request (agent only)
router.patch(
    '/requests/:id',
    authenticate,
    authorize('update_own_property'),
    AgentController.handleBuyerRequest
);

module.exports = router;