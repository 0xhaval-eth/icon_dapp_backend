const { Router } = require("express");

const proposalController = require("./proposals/proposal.controller");

module.exports = Router().use(proposalController);
