const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { STAKING_CONTRACT_ADDRESS, RPC_ENDPOINT } = config;
const StakingContractABI = require("./StakingContractABI.json");

class StakingContract {
  constructor(private_key) {
    const provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);
    this.signer = new Wallet(private_key, provider);

    this.stakingContractInstance = new Contract(
      STAKING_CONTRACT_ADDRESS,
      StakingContractABI,
      this.signer
    );
  }

  async stake(amount) {
    try {
      // create transaction
      const unsignedTrx =
        await this.stakingContractInstance.populateTransaction.stake(amount);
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

  async unstake(amount) {
    try {
      // create transaction
      const unsignedTrx =
        await this.stakingContractInstance.populateTransaction.unStake(amount);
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

module.exports = StakingContract;
