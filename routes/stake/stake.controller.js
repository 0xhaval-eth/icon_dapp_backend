const { Router } = require("express");
const { validate } = require("express-validation");

const { authenticateToken } = require("../../jwt/jwt.middleware");
const { stakeMiddleware, unstakeMiddleware } = require("./stake.middleware");
const { walletDecrypt } = require("../../crypto/wallet.encrypt");
const StakingContract = require("../../transaction/staking-contract");

const router = Router();

router.post(
  "/stake/stake",
  [authenticateToken, validate(stakeMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const amount = req.body?.amount;

      const stakingContract = new StakingContract(private_key);
      const txRes = await stakingContract.stake(amount);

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

router.post(
  "/stake/unstake",
  [authenticateToken, validate(unstakeMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const amount = req.body?.amount;

      const stakingContract = new StakingContract(private_key);
      const txRes = await stakingContract.unstake(amount);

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
