const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { ERC20_TOKEN_ADDRESS, RPC_ENDPOINT } = config;
const ERC20IconTokenABI = require("./ERC20IconTokenABI.json");

class ERC20IconRightContract {
  constructor(private_key) {
    const provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);
    this.signer = new Wallet(private_key, provider);

    this.erc20IconTokenInstance = new Contract(
      ERC20_TOKEN_ADDRESS,
      ERC20IconTokenABI,
      this.signer
    );
  }

  async approve(spender, amount) {
    try {
      // create transaction
      const unsignedTrx =
        await this.erc20IconTokenInstance.populateTransaction.approve(
          spender,
          amount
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

module.exports = ERC20IconRightContract;
