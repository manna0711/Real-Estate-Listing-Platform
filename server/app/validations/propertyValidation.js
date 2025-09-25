const Joi = require('joi');

exports.createPropertySchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    description: Joi.string().min(10).max(1000).required(),
    price: Joi.number().min(0).required(),
    listingType: Joi.string().valid('sale', 'rent').required(),
    location: Joi.string().min(2).max(100).required(),
    type: Joi.string().valid('flat', 'house', 'villa', 'plot').required(),
    bhk: Joi.number().min(1).max(20).required(),
    // images are handled by multer, not validated here
});

exports.updatePropertySchema = Joi.object({
    title: Joi.string().min(3).max(100).optional(),
    description: Joi.string().min(10).max(1000).optional(),
    price: Joi.number().min(0).optional(),
    listingType: Joi.string().valid('sale', 'rent').optional(),
    location: Joi.string().min(2).max(100).optional(),
    type: Joi.string().valid('flat', 'house', 'villa', 'plot').optional(),
    bhk: Joi.number().min(1).max(20).optional(),
    existingImages: Joi.alternatives().try(
        Joi.array().items(Joi.string()),
        Joi.string()
    ).optional(),
});