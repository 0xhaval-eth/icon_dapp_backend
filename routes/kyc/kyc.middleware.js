const { Joi } = require("express-validation");

exports.kycValidation = {
  body: Joi.object({
    email: Joi.string().email().required(),
    address: Joi.string().min(43).max(43).required(),
    private_key: Joi.string().min(65).max(65).required(),
  }),
};
