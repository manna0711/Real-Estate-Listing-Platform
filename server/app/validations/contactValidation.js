const Joi = require('joi');

exports.contactSchema = Joi.object({
    property: Joi.string().required(),
    agent: Joi.string().required(),
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    message: Joi.string().min(5).max(1000).required()
});