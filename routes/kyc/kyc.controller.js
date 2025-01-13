const { Router } = require("express");
const { v4: uuidv4 } = require("uuid");

const kycContract = require("../../transaction/kyc");
const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");

const router = Router();

router.post("/kyc", async (req, res) => {
  const account = req.body.account;
  const result = await kycContract.setKycStatus(account);
  res.send({ result: result });
});

module.exports = router;
