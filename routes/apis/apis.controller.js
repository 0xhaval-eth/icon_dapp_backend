const { Router } = require("express");
const json = require("./json");
const ReadLicenseContract = require("../../transaction/license/ReadLicenseContract");

const router = Router();

router.get("/apis/license/:licenseId", async (req, res) => {
  const licenseId = req.params.licenseId;

  const readLicenseContractInstance = new ReadLicenseContract();

  const license = await readLicenseContractInstance.getLicenseById(licenseId);

  res.send(json(license));
});

router.get("/apis/license/indices/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readLicenseContractInstance = new ReadLicenseContract();

  const licenseIndices =
    await readLicenseContractInstance.getLicenseIndicesByIconToken(iconId);

  res.send(json(licenseIndices));
});

module.exports = router;
