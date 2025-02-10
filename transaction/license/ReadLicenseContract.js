const Ethers = require("ethers");
const { Web3 } = require("web3");
const config = require("../../config");
const { LICENSE_ADDRESS, RPC_ENDPOINT } = config;
const LicenseContractABI = require("./LicenseABI.json");

class ReadLicenseContract {
  constructor() {
    this.provider = new Web3(new Web3.providers.HttpProvider(RPC_ENDPOINT));

    this.licenseContractInstance = new this.provider.eth.Contract(
      LicenseContractABI,
      LICENSE_ADDRESS
    );
  }

  async getLicenseById(licenseId) {
    return await this.licenseContractInstance.methods
      .getLicenseById(licenseId)
      .call()
      .catch((e) => e);
  }

  async getLicenseIndicesByIconToken(iconId) {
    return await this.licenseContractInstance.methods
      .getLicenseIndicesByIconToken(iconId)
      .call()
      .catch((e) => e);
  }

  async getLicenseIndex() {
    return await this.licenseContractInstance.methods
      .licenseIndex()
      .call()
      .catch((e) => e);
  }
}

module.exports = ReadLicenseContract;
