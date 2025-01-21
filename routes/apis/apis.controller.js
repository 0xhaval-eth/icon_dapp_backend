const { Router } = require("express");
const json = require("./json");
const ReadLicenseContract = require("../../transaction/license/ReadLicenseContract");
const ReadERC721IconTokenContract = require("../../transaction/ERC721IconTokenContract/ReadERC721IconTokenContract");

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

router.get("/apis/ip-token/ownerOf/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readERC721IconTokenContractInstance = new ReadERC721IconTokenContract();

  const owner = await readERC721IconTokenContractInstance.ownerOf(iconId);

  res.send(json({ owner }));
});

router.get("/apis/ip-token/tokenURI/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readERC721IconTokenContractInstance = new ReadERC721IconTokenContract();

  const uri = await readERC721IconTokenContractInstance.tokenURI(iconId);

  res.send(json({ uri }));
});

module.exports = router;
