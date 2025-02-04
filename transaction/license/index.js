const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { LICENSE_ADDRESS, RPC_ENDPOINT } = config;
const LicenseContractABI = require("./LicenseABI.json");

class LicenseContract {
  constructor(private_key) {
    const provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);
    this.signer = new Wallet(private_key, provider);

    this.licenseContractInstance = new Contract(
      LICENSE_ADDRESS,
      LicenseContractABI,
      this.signer
    );
  }

  async grant(
    iconTokenId,
    licenseType,
    statDate,
    endDate,
    owner,
    usageRight,
    grantFee
  ) {
    try {
      // create transaction
      const unsignedTrx =
        await this.licenseContractInstance.populateTransaction.grant(
          iconTokenId,
          licenseType,
          statDate,
          endDate,
          owner,
          usageRight,
          {
            value: Ethers.utils.parseUnits(grantFee, "ether"),
          }
        );
      console.log("Transaction created");

      // send transaction via signer so it's automatically signed
      const txResponse = await this.signer.sendTransaction(unsignedTrx);

      console.log(`Transaction signed and sent: ${txResponse.hash}`);
      // wait for block
      await txResponse.wait(1);
      console.log(
        `Transaction has been mined at blocknumber: ${txResponse.blockNumber}, transaction hash: ${txResponse.hash}`
      );
      return { success: true };
    } catch (e) {
      console.error("transaction error: ", e);
      return { success: false, error: e };
    }
  }

  async update(
    licenseId,
    licenseType,
    statDate,
    endDate,
    usageRight,
    owner,
    grantFee
  ) {
    try {
      // create transaction
      const unsignedTrx =
        await this.licenseContractInstance.populateTransaction.update(
          licenseId,
          licenseType,
          statDate,
          endDate,
          owner,
          usageRight,
          {
            value: Ethers.utils.parseUnits(grantFee, "ether"),
          }
        );
      console.log("Transaction created");

      // send transaction via signer so it's automatically signed
      const txResponse = await this.signer.sendTransaction(unsignedTrx);

      console.log(`Transaction signed and sent: ${txResponse.hash}`);
      // wait for block
      await txResponse.wait(1);
      console.log(
        `Transaction has been mined at blocknumber: ${txResponse.blockNumber}, transaction hash: ${txResponse.hash}`
      );
      return { success: true };
    } catch (e) {
      console.error("transaction error: ", e);
      return { success: false, error: e };
    }
  }

  async revoke(licenseId, status) {
    try {
      // create transaction
      const unsignedTrx =
        await this.licenseContractInstance.populateTransaction.revoke(
          licenseId,
          status
        );
      console.log("Transaction created");

      // send transaction via signer so it's automatically signed
      const txResponse = await this.signer.sendTransaction(unsignedTrx);

      console.log(`Transaction signed and sent: ${txResponse.hash}`);
      // wait for block
      await txResponse.wait(1);
      console.log(
        `Transaction has been mined at blocknumber: ${txResponse.blockNumber}, transaction hash: ${txResponse.hash}`
      );
      return { success: true };
    } catch (e) {
      console.error("transaction error: ", e);
      return { success: false, error: e };
    }
  }
}

module.exports = LicenseContract;
