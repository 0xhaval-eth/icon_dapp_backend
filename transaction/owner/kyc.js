const Ethers = require("ethers");
const { Contract, ethers, Wallet } = Ethers;
const config = require("../../config");
const { KYC_CONTRACT_ADDRESS, RPC_ENDPOINT, ACCOUNT_KEY } = config;
const KycContractAbi = require("./KycABI.json");

exports.setKycStatus = async (account) => {
  try {
    const provider = new ethers.providers.JsonRpcProvider(RPC_ENDPOINT);
    const signer = new Wallet(ACCOUNT_KEY, provider);

    const kycContractInstance = new Contract(
      KYC_CONTRACT_ADDRESS,
      KycContractAbi,
      signer
    );
    // create transaction
    const unsignedTrx = await kycContractInstance.populateTransaction.enableKyc(
      account
    );
    console.log("Transaction created");

    // send transaction via signer so it's automatically signed
    const txResponse = await signer.sendTransaction(unsignedTrx);

    console.log(`Transaction signed and sent: ${txResponse.hash}`);
    // wait for block
    await txResponse.wait(1);
    console.log(
      `Transaction has been mined at blocknumber: ${txResponse.blockNumber}, transaction hash: ${txResponse.hash}`
    );
    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
};
