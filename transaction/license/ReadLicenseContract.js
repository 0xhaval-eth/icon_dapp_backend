const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { LICENSE_ADDRESS, RPC_ENDPOINT } = config;
const LicenseContractABI = require("./LicenseABI.json");

class ReadLicenseContract {
  constructor() {
    this.provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);

    this.licenseContractInstance = new Contract(
      LICENSE_ADDRESS,
      LicenseContractABI,
      this.provider
    );
  }

  async getLicenseById(licenseId) {
    return await this.licenseContractInstance.getLicenseById(licenseId);
  }
}

module.exports = ReadLicenseContract;
