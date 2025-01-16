const { Router } = require("express");

const erc20IconRightController = require("./erc20IconRightToken/erc20IconRight.controller");
const stakeController = require("./stake/stake.controller");
const proposalController = require("./proposals/proposal.controller");
const kycController = require("./kyc/kyc.controller");
const userController = require("./user/user.controller");

module.exports = Router().use([
  kycController,
  userController,
  proposalController,
  erc20IconRightController,
  stakeController,
]);
