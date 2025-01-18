const { Joi } = require("express-validation");

exports.notificationMiddleware = {
  query: Joi.object({
    account: Joi.string().min(1).max(255).required(),
  }),
};
