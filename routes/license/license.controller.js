const { Router } = require("express");
const { validate } = require("express-validation");
const { v4: uuidv4 } = require("uuid");
const { authenticateToken } = require("../../jwt/jwt.middleware");
const {
  grantMiddleware,
  updateMiddleware,
  revokeMiddleware,
} = require("./license.middleware");
const { walletDecrypt } = require("../../crypto/wallet.encrypt");
const LicenseContract = require("../../transaction/license");
const ReadLicenseContract = require("../../transaction/license/ReadLicenseContract");
const DynamoDBCRUD = require("../../aws/DynamoDBCRUD")
const router = Router();
const TABLE_NAME = "icon-dapp-licenses";
const crud = new DynamoDBCRUD();
const { formatDate } = require("../../utils");
const { DynamoDB } = require("../../aws");

router.post(
  "/license/grant",
  [authenticateToken, validate(grantMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const iconTokenId = req.body?.iconTokenId;
      const licenseType = req.body?.licenseType;
      const statDate = req.body?.statDate;
      const endDate = req.body?.endDate;
      const owner = req.body?.owner;
      const usageRight = req.body?.usageRight;
      const grantFee = req.body?.grantFee;
      const readLicenseContract = new ReadLicenseContract(private_key);
      const indexRes = await readLicenseContract.getLicenseIndex();

      const licenseContract = new LicenseContract(private_key);
      const txRes = await licenseContract.grant(
        iconTokenId,
        licenseType,
        statDate,
        endDate,
        owner,
        usageRight,
        grantFee
      );
      const afterIndexRes = await readLicenseContract.getLicenseIndex();
      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }
      if (Number(afterIndexRes) > Number(indexRes)) {
        const params = {
          id: { S: String(indexRes) },
          iconTokenId: { S: iconTokenId || "" },
          licenseType: { S: licenseType || "" },
          licenseOwner: { S: owner || "" },
          startDate: { N: statDate.toString() },
          endDate: { N: endDate.toString() },
          usageRight: { S: usageRight || "" },
          // iconTokenId_lower: { S: iconTokenId.toLowerCase() || "" },
          licenseType_lower: { S: licenseType.toLowerCase() || "" },
          licenseOwner_lower: { S: owner.toLowerCase() || "" },
          usageRight_lower: { S: usageRight.toLowerCase() || "" },
          createdAt: { S: formatDate(new Date()) || "" },
        };
        await crud.createItem(TABLE_NAME, params);
      }
      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

router.post(
  "/license/update",
  [authenticateToken, validate(updateMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const licenseId = req.body?.licenseId;
      const licenseType = req.body?.licenseType;
      const statDate = req.body?.statDate;
      const endDate = req.body?.endDate;
      const usageRight = req.body?.usageRight;
      const grantFee = req.body?.grantFee;
      const owner = req.body?.owner;
      const licenseContract = new LicenseContract(private_key);

      // const txRes = await licenseContract.update(
      //   licenseId,
      //   licenseType,
      //   statDate,
      //   endDate,
      //   usageRight,
      //   owner,
      //   grantFee
      // );

      // if (!txRes.success) {
      //   return res.status(200).send({ success: false, error: txRes.error });
      // }

      await crud.updateItem(TABLE_NAME,
        { id: { S: licenseId } }, {
        licenseType: { S: licenseType || "" },
        licenseOwner: { S: owner || "" },
        startDate: { N: statDate.toString() },
        endDate: { N: endDate.toString() },
        usageRight: { S: usageRight || "" },
        grantFee: { S: grantFee || "" },
        // iconTokenId_lower: { S: iconTokenId.toLowerCase() || "" },
        licenseType_lower: { S: licenseType.toLowerCase() || "" },
        licenseOwner_lower: { S: owner.toLowerCase() || "" },
        usageRight_lower: { S: usageRight.toLowerCase() || "" },
        updatedAt: { S: formatDate(new Date()) || "" }
      });
      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);


router.post(
  "/license/revoke",
  [authenticateToken, validate(revokeMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const licenseId = req.body?.licenseId;
      const status = req.body?.status;

      const licenseContract = new LicenseContract(private_key);
      const txRes = await licenseContract.revoke(licenseId, status);

      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }
      await crud.updateItem(TABLE_NAME,
        { id: { S: licenseId } }, {
        enabled: {
          BOOL: status
        },
        updatedAt: { S: formatDate(new Date()) || "" }
      });
      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

module.exports = router;
