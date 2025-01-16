const { Router } = require("express");
const { v4: uuidv4 } = require("uuid");
const { validate } = require("express-validation");

const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");
const { authenticateToken } = require("../../jwt/jwt.middleware");
const { approveMiddleware } = require("./erc20IconRight.middleware");
const { walletDecrypt } = require("../../crypto/wallet.encrypt");
const ERC20IconRightContract = require("../../transaction/ERC20IconRightContract");
const { EMPTY_TOKEN_ID, ZERO_ADDRESS } = require("../../config");

const router = Router();

const TABLE_NAME = "icon-dapp-proposals";

router.post(
  "/erc20-icon-right-token/approve",
  [authenticateToken, validate(approveMiddleware)],
  async (req, res) => {
    try {
      const id = uuidv4();
      console.log(req.user);
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const spender = req.body?.spender;
      const amount = req.body?.amount;

      const erc20IconRightContract = new ERC20IconRightContract(private_key);
      const txRes = await erc20IconRightContract.approve(spender, amount);

      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }
      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

module.exports = router;
