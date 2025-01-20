const { Router } = require("express");
const ReadLicenseContract = require("../../transaction/license/ReadLicenseContract");

const router = Router();

router.get("/apis/license/:licenseId", async (req, res) => {
  const licenseId = req.params.licenseId;

  const readLicenseContractInstance = new ReadLicenseContract();

  const grantFee = await readLicenseContractInstance.getLicenseById(licenseId);

  res.send(grantFee);
});

module.exports = router;
