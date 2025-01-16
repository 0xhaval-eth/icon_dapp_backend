const { Joi } = require("express-validation");

exports.approveMiddleware = {
  body: Joi.object({
    spender: Joi.string().min(42).max(42).required(),
    amount: Joi.string().min(1).max(255).required(),
  }),
};
