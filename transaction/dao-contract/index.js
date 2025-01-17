const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { ICON_DAO_ADDRESS, RPC_ENDPOINT, ACCOUNT_KEY } = config;
const IconDaoABI = require("./IconDaoABI.json");

class IconDaoContract {
  constructor(private_key) {
    const provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);
    this.signer = new Wallet(private_key, provider);

    this.daoContractInstance = new Contract(
      ICON_DAO_ADDRESS,
      IconDaoABI,
      this.signer
    );
  }

  async createProposal(
    proposalType,
    tokenId,
    targetAddress,
    fromAddress,
    tokenURI,
    proposalFee
  ) {
    try {
      // create transaction
      const unsignedTrx =
        await this.daoContractInstance.populateTransaction.createProposal(
          proposalType,
          tokenId,
          targetAddress,
          fromAddress,
          tokenURI,
          { value: Ethers.utils.parseUnits(proposalFee, "ether") }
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

  async vote(proposalIndex, voteResult) {
    try {
      // create transaction
      const unsignedTrx =
        await this.daoContractInstance.populateTransaction.vote(
          proposalIndex,
          voteResult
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

  async execute(proposalIndex) {
    try {
      // create transaction
      const unsignedTrx =
        await this.daoContractInstance.populateTransaction.execute(
          proposalIndex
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

module.exports = IconDaoContract;
