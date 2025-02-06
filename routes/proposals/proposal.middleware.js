const { Joi } = require("express-validation");

exports.proposalMiddleware = {
  body: Joi.object({
    index: Joi.string().min(1).max(255).required(),
    name: Joi.string().min(1).max(255).required(),
    description: Joi.string().min(1).max(1000).required(),
    creator: Joi.string().min(1).max(255).required(),
    licenseType: Joi.string().min(1).max(255).required(),
    image: Joi.string().min(1).max(255).required(),
    ipfsId: Joi.string().min(1).max(255).required(),
    type: Joi.string().min(1).max(255).required(),
    proposer: Joi.string().min(1).max(255).required(),
    proposalFee: Joi.string().min(1).max(255).required(),
    tokenId: Joi.string().min(1).max(255).required(),
    fullName: Joi.string().min(0).max(255).required(),
    contactInfo: Joi.string().min(0).max(255).required(),
    titleOfWork: Joi.string().min(0).max(255).required(),
    fromAddress: Joi.string().min(0).max(255).required(),
    workDescription: Joi.string().min(0).max(255).required(),
    typeOfMedia: Joi.string().min(0).max(255).required(),
    rightsHolder: Joi.string().min(0).max(255).required(),
    licenseInfo: Joi.string().min(0).max(255).required(),
    usagePermission: Joi.string().min(0).max(255).required(),
    relatedWorks: Joi.string().min(0).max(255).required(),
    note: Joi.string().min(0).max(255).required(),
    ownerAddress: Joi.string().min(0).max(255).required(),
    selectedTokenName: Joi.string().min(0).max(255).required(),
  }),
};

exports.voteMiddleware = {
  body: Joi.object({
    account: Joi.string().min(1).max(255).required(),
    proposalIndex: Joi.string().min(1).max(255).required(),
    voteResult: Joi.boolean(),
    stakedAmount: Joi.string().min(1).max(255).required(),
    proposalOwner: Joi.string().min(1).max(255).required(),
    proposalName: Joi.string().min(1).max(255).required(),
  }),
};

exports.executeMiddleware = {
  body: Joi.object({
    id: Joi.string().min(1).max(255).required(),
    account: Joi.string().min(1).max(255).required(),
    proposalIndex: Joi.string().min(1).max(255).required(),
  }),
};

exports.deleteMiddleware = {
  body: Joi.object({
    id: Joi.string().min(1).max(255).required(),
    account: Joi.string().min(1).max(255).required(),
    proposalIndex: Joi.string().min(1).max(255).required(),
  }),
};

exports.voteListMiddleware = {
  query: Joi.object({
    proposalIndex: Joi.string().min(1).max(255).required(),
  }),
};
