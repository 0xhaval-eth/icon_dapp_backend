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

exports.setPasswordMiddleware = {
  body: Joi.object({
    email: Joi.string().email().required(),
    verifyCode: Joi.string().min(4).max(4).required(),
    password: Joi.string().min(4).max(20).required(),
  }),
};

exports.loginMiddleware = {
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(4).max(20).required(),
  }),
};

exports.socialMiddleware = {
  body: Joi.object({
    email: Joi.string().email().required(),
    twitter: Joi.string().min(0).max(255),
    facebook: Joi.string().min(0).max(255),
    linkedin: Joi.string().min(0).max(255),
    tiktok: Joi.string().min(0).max(255),
  }),
};
