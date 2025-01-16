const { Joi } = require("express-validation");

exports.stakeMiddleware = {
  body: Joi.object({
    amount: Joi.string().min(1).max(255).required(),
  }),
};

exports.unstakeMiddleware = {
  body: Joi.object({
    amount: Joi.string().min(1).max(255).required(),
  }),
};
