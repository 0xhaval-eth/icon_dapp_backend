const { Router } = require("express");

const proposalController = require("./proposals/proposal.controller");
const kycController = require("./kyc/kyc.controller");
const userController = require("./user/user.controller");

module.exports = Router().use([kycController, userController, proposalController]);
