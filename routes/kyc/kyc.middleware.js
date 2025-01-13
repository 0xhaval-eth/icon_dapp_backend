const { Joi } = require("express-validation");

exports.kycValidation = {
  body: Joi.object({
    email: Joi.string().email().required(),
    address: Joi.string().min(42).max(42).required(),
    private_key: Joi.string().min(64).max(64).required(),
  }),
};
