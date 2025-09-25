const Joi = require('joi');

exports.confirmPropertySchema = Joi.object({
    buyerId: Joi.string().required(),
    status: Joi.string().valid('sold', 'rented').required()
});