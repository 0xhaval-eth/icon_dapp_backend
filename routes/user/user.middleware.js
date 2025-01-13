const { Joi } = require("express-validation");

exports.emailMiddleware = {
  query: Joi.object({
    email: Joi.string().email().required(),
  }),
};

exports.emailBodyMiddleware = {
  body: Joi.object({
    email: Joi.string().email().required(),
  }),
};
