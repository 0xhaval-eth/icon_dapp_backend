const { Router } = require("express");

const erc20IconRightController = require("./erc20IconRightToken/erc20IconRight.controller");
const stakeController = require("./stake/stake.controller");
const proposalController = require("./proposals/proposal.controller");
const kycController = require("./kyc/kyc.controller");
const userController = require("./user/user.controller");
const licenseController = require("./license/license.controller");
const notificationController = require("./notifications/notification.controller");
const apiController = require("./apis/apis.controller");

module.exports = Router().use([
  kycController,
  userController,
  proposalController,
  erc20IconRightController,
  stakeController,
  licenseController,
  notificationController,
  apiController,
]);
