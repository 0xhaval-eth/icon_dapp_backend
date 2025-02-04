const { Joi } = require("express-validation");

exports.grantMiddleware = {
  body: Joi.object({
    iconTokenId: Joi.string().min(1).max(255).required(),
    licenseType: Joi.string().min(1).max(255).required(),
    statDate: Joi.number(),
    endDate: Joi.number(),
    owner: Joi.string().min(1).max(255).required(),
    usageRight: Joi.string().min(1).max(255).required(),
    grantFee: Joi.string().min(1).max(255).required(),
  }),
};

exports.updateMiddleware = {
  body: Joi.object({
    licenseId: Joi.string().min(1).max(255).required(),
    licenseType: Joi.string().min(1).max(255).required(),
    statDate: Joi.number(),
    endDate: Joi.number(),
    usageRight: Joi.string().min(1).max(255).required(),
    grantFee: Joi.string().min(1).max(255).required(),
    owner: Joi.string().min(1).max(255).required(),
  }),
};

exports.revokeMiddleware = {
  body: Joi.object({
    licenseId: Joi.string().min(1).max(255).required(),
    status: Joi.boolean(),
  }),
};
