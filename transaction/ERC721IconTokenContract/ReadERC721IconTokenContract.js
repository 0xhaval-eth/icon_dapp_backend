const Ethers = require("ethers");
const { Web3 } = require("web3");
const config = require("../../config");
const { ERC721_ICON_ADDRESS, RPC_ENDPOINT } = config;
const ERC721IconTokenABI = require("./ERC721IconTokenABI.json");

class ReadERC721IconTokenContract {
  constructor() {
    this.provider = new Web3(new Web3.providers.HttpProvider(RPC_ENDPOINT));

    this.erc721IconTokenInstance = new this.provider.eth.Contract(
      ERC721IconTokenABI,
      ERC721_ICON_ADDRESS
    );
  }

  async ownerOf(iconId) {
    return await this.erc721IconTokenInstance.methods
      .ownerOf(iconId)
      .call()
      .catch((e) => e);
  }

  async tokenURI(iconId) {
    return await this.erc721IconTokenInstance.methods
      .tokenURI(iconId)
      .call()
      .catch((e) => e);
  }

  async nextTokenId() {
    return await this.erc721IconTokenInstance.methods
      .nextTokenId()
      .call()
      .catch((e) => e);
  }
}


module.exports = ReadERC721IconTokenContract;
