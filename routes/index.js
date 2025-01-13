const { Router } = require("express");

const proposalController = require("./proposals/proposal.controller");
const kycController = require("./kyc/kyc.controller");

module.exports = Router().use(proposalController);
module.exports = Router().use(kycController);
