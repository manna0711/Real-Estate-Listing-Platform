const express = require('express');
const router = express.Router();
const PropertyController = require('../controllers/PropertyController');
const { authenticate, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const validate = require('../middlewares/validate');
const { createPropertySchema, updatePropertySchema } = require('../validations/propertyValidation');

// Public: Get all properties, get property by ID
router.get('/', PropertyController.getProperties);
router.get('/:id', PropertyController.getPropertyById);

// Protected: Create, update, delete (RBAC + image upload)
router.post(
    '/',
    authenticate,
    authorize('create_property'),
    upload.array('images', 10), // up to 10 images
    validate(createPropertySchema),
    PropertyController.createProperty
);

router.put(
    '/:id',
    authenticate,
    authorize('update_own_property'),
    upload.array('images', 10),
    validate(updatePropertySchema),
    PropertyController.updateProperty
);

router.delete(
    '/:id',
    authenticate,
    authorize('delete_own_property'),
    PropertyController.deleteProperty
);

module.exports = router;