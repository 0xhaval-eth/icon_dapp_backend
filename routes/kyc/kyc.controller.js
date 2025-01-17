const { Router } = require("express");
const { validate } = require("express-validation");

const kycContract = require("../../transaction/owner/kyc");
const kycMiddleWare = require("./kyc.middleware");

const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");
const walletEncrypt = require("../../crypto/wallet.encrypt");

const router = Router();

const TABLE_NAME = "icon-dapp-users";

router.post(
  "/sign_kyc",
  validate(kycMiddleWare.kycValidation, {}, {}),
  async (req, res) => {
    try {
      const address = req.body.address;
      const private_key = req.body.private_key;
      const email = req.body.email;
      return res.status(200).send({ success: "hi" });
      const kycVerified = await kycContract.setKycStatus(address);

      const params = {
        email: { S: email },
        address: { S: address || "" },
        private_key: { S: walletEncrypt.walletEncrypt(private_key) || "" },
        kycVerified: { S: kycVerified + "" || "" },
        createdAt: { S: formatDate(new Date()) || "" },
      };

      await DynamoDB.putItem(
        {
          TableName: TABLE_NAME,
          Item: params,
        },
        async (err) => {
          if (err) {
            console.error(err);
            res.send({ err });
          } else {
            res.status(200).send({ success: true, kycVerified: kycVerified });
          }
        }
      );
    } catch (e) {
      console.error(err);
      res.send({ err });
    }
  }
);

module.exports = router;
