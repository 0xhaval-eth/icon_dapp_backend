const { Router } = require("express");
const { v4: uuidv4 } = require("uuid");
const { validate } = require("express-validation");

const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");
const { authenticateToken } = require("../../jwt/jwt.middleware");
const {
  proposalMiddleware,
  voteMiddleware,
  executeMiddleware,
  voteListMiddleware,
  deleteMiddleware,
} = require("./proposal.middleware");
const { walletDecrypt } = require("../../crypto/wallet.encrypt");
const IconDaoContract = require("../../transaction/dao-contract");
const ReadERC721IconTokenContract = require("../../transaction/ERC721IconTokenContract/ReadERC721IconTokenContract");
const { sendNotificationByAddress } = require("../../notifications");

const router = Router();

const TABLE_NAME = "icon-dapp-proposals";
const VOTING_TABLE_NAME = "icon-dapp-voting";
const IPTOKEN_TABLE = "icon-dapp-icontokens";
const USER_TABLE_NAME = "icon-dapp-users";
const DynamoDBCRUD = require("../../aws/DynamoDBCRUD")
const crud = new DynamoDBCRUD();

router.post(
  "/proposal",
  [authenticateToken, validate(proposalMiddleware)],
  async (req, res) => {
    try {
      const id = uuidv4();
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const type = req.body?.type;
      const proposer = req.body?.proposer;
      const ipfsId = req.body?.ipfsId;
      const proposalFee = req.body?.proposalFee;
      const tokenId = req.body?.tokenId;
      const fromAddress = req.body?.fromAddress;
      const ownerAddress = req.body?.ownerAddress;
      const selectedTokenName = req.body?.selectedTokenName;

      const daoContract = new IconDaoContract(private_key);
      const txRes = await daoContract.createProposal(
        type,
        tokenId,
        proposer,
        fromAddress,
        ipfsId,
        proposalFee
      );

      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }

      const params = {
        id: { S: id },
        index: { S: req.body?.index || "" },
        tokenId: { S: req.body?.tokenId || "" },
        name: { S: req.body?.name || "" },
        description: { S: req.body?.description || "" },
        creator: { S: req.body?.creator || "" },
        licenseType: { S: req.body?.licenseType || "" },
        image: { S: req.body?.image || "" },
        ipfsId: { S: req.body?.ipfsId || "" },
        type: { S: req.body?.type || "" },
        proposer: { S: req.body?.proposer || "" },
        proposalFee: { S: req.body?.proposalFee || "" },
        proposal_status: { S: "Active" },
        createdAt: { S: formatDate(new Date()) || "" },
        fullName: { S: req.body?.fullName || "" },
        contactInfo: { S: req.body?.contactInfo || "" },
        titleOfWork: { S: req.body?.titleOfWork || "" },
        workDescription: { S: req.body?.workDescription || "" },
        typeOfMedia: { S: req.body?.typeOfMedia || "" },
        rightsHolder: { S: req.body?.rightsHolder || "" },
        licenseInfo: { S: req.body?.licenseInfo || "" },
        usagePermission: { S: req.body?.usagePermission || "" },
        relatedWorks: { S: req.body?.relatedWorks || "" },
        note: { S: req.body?.note || "" },
      };
      if (Number(type) > 1) {
        await sendNotificationByAddress({
          address: ownerAddress,
          title: `${selectedTokenName}`,
          content: `${proposer} has created proposal to ${Number(type) === 2 ? "Edit Token" : (Number(type) === 3 ? "Transfer Token" : "Dispute Token")
            } `,
        });
      }
      await DynamoDB.putItem(
        {
          TableName: TABLE_NAME,
          Item: params,
        },
        async (err) => {
          if (err) {
            console.error(err);
            res.send({ err });
          } else {
            res.status(200).send({ success: true });
          }
        }
      );
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

router.get("/proposal", async (req, res) => {
  try {
    const proposals = await DynamoDB.scan({
      TableName: TABLE_NAME,
      FilterExpression: 'isDeleted <> :deletedValue',
      ExpressionAttributeValues: {
        ':deletedValue': { S: 'deleted' }, // Assuming isDeleted is a boolean
      },
    }).promise();
    const users = await DynamoDB.scan({
      TableName: USER_TABLE_NAME
    }).promise();
    let data = proposals.Items.map((proposal) => {
      var user = users.Items.find(u => u.address?.S === proposal.proposer?.S);
      return {
        id: proposal.id?.S,
        index: proposal.index?.S,
        tokenId: proposal.tokenId?.S,
        name: proposal.name?.S,
        description: proposal.description?.S,
        creator: proposal.creator?.S,
        licenseType: proposal.licenseType?.S,
        image: proposal.image?.S,
        ipfsId: proposal.ipfsId?.S,
        type: proposal.type?.S,
        proposer: proposal.proposer?.S,
        status: proposal.proposal_status?.S,
        fullName: proposal.fullName?.S,
        contactInfo: proposal.contactInfo?.S,
        titleOfWork: proposal.titleOfWork?.S,
        workDescription: proposal.workDescription?.S,
        typeOfMedia: proposal.typeOfMedia?.S,
        rightsHolder: proposal.rightsHolder?.S,
        licenseInfo: proposal.licenseInfo?.S,
        usagePermission: proposal.usagePermission?.S,
        relatedWorks: proposal.relatedWorks?.S,
        note: proposal.note?.S,
        createdAt: proposal.createdAt?.S,
        twitter: (user ? user.twitter?.S : ""),
        facebook: (user ? user.facebook?.S : ""),
        linkedin: (user ? user.linkedin?.S : ""),
        tiktok: (user ? user.tiktok?.S : ""),
      };
    });
    res.status(200).send(data);
  } catch (e) {
    console.error(e);
    res.status(500).send({ e });
  }
});

router.get(
  "/proposal/vote",
  [validate(voteListMiddleware)],
  async (req, res) => {
    try {
      const proposalIndex = req.query.proposalIndex;

      const param = {
        FilterExpression: "proposalIndex = :proposalIndex",
        ExpressionAttributeValues: {
          ":proposalIndex": { S: proposalIndex },
        },
        TableName: VOTING_TABLE_NAME,
      };

      const votingList = await DynamoDB.scan(param).promise();

      const data = votingList.Items.map((proposal) => {
        return {
          id: proposal.id?.S,
          account: proposal.account?.S,
          proposalIndex: proposal.proposalIndex?.S,
          voteResult: proposal.voteResult?.S,
          createdAt: proposal.createdAt?.S,
        };
      });
      res.status(200).send(data);
    } catch (e) {
      console.error(error);
      res.status(500).send({ error });
    }
  }
);

router.post(
  "/proposal/vote",
  [authenticateToken, validate(voteMiddleware)],
  async (req, res) => {
    try {
      const id = uuidv4();

      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const account = req.body?.account;
      const proposalIndex = req.body?.proposalIndex;
      const voteResult = req.body?.voteResult;
      const stakedAmount = req.body?.stakedAmount;
      const proposalOwner = req.body?.proposalOwner;
      const proposalName = req.body?.proposalName;

      const daoContract = new IconDaoContract(private_key);
      const txRes = await daoContract.vote(proposalIndex, voteResult);

      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }

      const params = {
        id: { S: id },
        account: { S: account || "" },
        proposalIndex: { S: proposalIndex || "" },
        voteResult: { S: voteResult + "" },
        stakedAmount: { S: stakedAmount },
        createdAt: { S: formatDate(new Date()) || "" },
      };

      await sendNotificationByAddress({
        address: proposalOwner,
        title: `${proposalName}`,
        content: `${voteResult ? "Accepted" : "Rejected"
          } your proposal by ${account}. Voting power: ${stakedAmount}`,
      });

      await DynamoDB.putItem(
        {
          TableName: VOTING_TABLE_NAME,
          Item: params,
        },
        async (err) => {
          if (err) {
            console.error(err);
            res.send({ err });
          } else {
            res.status(200).send({ success: true });
          }
        }
      );
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

router.post(
  "/proposal/execute",
  [authenticateToken, validate(executeMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const id = req.body?.id;
      const account = req.body?.account;
      const proposalIndex = req.body?.proposalIndex;

      const daoContract = new IconDaoContract(private_key);
      const readERC721IconTokenContract = new ReadERC721IconTokenContract(private_key);
      const rNextIdRes = await readERC721IconTokenContract.nextTokenId();
      const txRes = await daoContract.execute(proposalIndex);
      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }
      const afterrNextIdRes = await readERC721IconTokenContract.nextTokenId();
      const proposal = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          id: { S: id },
        }
      }).promise();
      if (proposal.Item) {
        if (proposal.Item.type.S === "0" || proposal.Item.type.S === "1") {
          if (Number(afterrNextIdRes) > Number(rNextIdRes)) {
            const params = {
              id: { S: String(rNextIdRes) },
              targetAddress: { S: proposal.Item.proposer?.S || "" },
              tokenURI: { S: proposal.Item.ipfsId?.S || "" },
              proposalIndex: { S: proposalIndex || "" },
              proposalId: { S: id },
              createdAt: { S: formatDate(new Date()) || "" },
              title: { S: proposal.Item.name?.S || "" },
              description: { S: proposal.Item.description?.S || "" },
              creator: { S: proposal.Item.creator?.S || "" },
              licenseType: { S: proposal.Item.licenseType?.S || "" },
              image: { S: proposal.Item.image?.S || "" },
              proposaltype: { S: proposal.Item.type?.S || "" },
              proposer: { S: proposal.Item.proposer?.S || "" },
              proposalstatus: { S: proposal.Item.status?.S || "" },
              fullName: { S: proposal.Item.fullName?.S || "" },
              contactInfo: { S: proposal.Item.contactInfo?.S || "" },
              titleOfWork: { S: proposal.Item.titleOfWork?.S || "" },
              workDescription: { S: proposal.Item.workDescription?.S || "" },
              typeOfMedia: { S: proposal.Item.typeOfMedia?.S || "" },
              rightsHolder: { S: proposal.Item.rightsHolder?.S || "" },
              licenseInfo: { S: proposal.Item.licenseInfo?.S || "" },
              usagePermission: { S: proposal.Item.usagePermission?.S || "" },
              relatedWorks: { S: proposal.Item.relatedWorks?.S || "" },
              note: { S: proposal.Item.note?.S || "" },

              targetAddress_lower: { S: proposal.Item.proposer?.S.toLowerCase() || "" },
              tokenURI_lower: { S: proposal.Item.ipfsId?.S.toLowerCase() || "" },
              proposalId_lower: { S: id.toLowerCase() },
              title_lower: { S: proposal.Item.name?.S.toLowerCase() || "" },
              description_lower: { S: proposal.Item.description?.S.toLowerCase() || "" },
              creator_lower: { S: proposal.Item.creator?.S.toLowerCase() || "" },
              licenseType_lower: { S: proposal.Item.licenseType?.S.toLowerCase() || "" },
              image_lower: { S: proposal.Item.image?.S.toLowerCase() || "" },
              proposaltype_lower: { S: proposal.Item.type?.S.toLowerCase() || "" },
              proposer_lower: { S: proposal.Item.proposer?.S.toLowerCase() || "" },
              proposalstatus_lower: { S: proposal.Item.status?.S.toLowerCase() || "" },
              fullName_lower: { S: proposal.Item.fullName?.S.toLowerCase() || "" },
              contactInfo_lower: { S: proposal.Item.contactInfo?.S.toLowerCase() || "" },
              titleOfWork_lower: { S: proposal.Item.titleOfWork?.S.toLowerCase() || "" },
              workDescription_lower: { S: proposal.Item.workDescription?.S.toLowerCase() || "" },
              typeOfMedia_lower: { S: proposal.Item.typeOfMedia?.S.toLowerCase() || "" },
              rightsHolder_lower: { S: proposal.Item.rightsHolder?.S.toLowerCase() || "" },
              licenseInfo_lower: { S: proposal.Item.licenseInfo?.S.toLowerCase() || "" },
              usagePermission_lower: { S: proposal.Item.usagePermission?.S.toLowerCase() || "" },
              relatedWorks_lower: { S: proposal.Item.relatedWorks?.S.toLowerCase() || "" },
              note_lower: { S: proposal.Item.note?.S.toLowerCase() || "" },
            };
            await crud.createItem(IPTOKEN_TABLE, params);
          }
        }
        else if (proposal.Item.type.S === "2") {
          await crud.updateItem(IPTOKEN_TABLE,
            { id: { S: proposal.Item.tokenId.S } }, {
            tokenURI: { S: proposal.Item.ipfsId?.S || "" },
            proposalIndex: { S: proposalIndex || "" },
            proposalId: { S: id },
            updatedAt: { S: formatDate(new Date()) || "" },
            title: { S: proposal.Item.name?.S || "" },
            description: { S: proposal.Item.description?.S || "" },
            creator: { S: proposal.Item.creator?.S || "" },
            licenseType: { S: proposal.Item.licenseType?.S || "" },
            image: { S: proposal.Item.image?.S || "" },
            proposaltype: { S: proposal.Item.type?.S || "" },
            proposer: { S: proposal.Item.proposer?.S || "" },
            proposalstatus: { S: proposal.Item.status?.S || "" },
            fullName: { S: proposal.Item.fullName?.S || "" },
            contactInfo: { S: proposal.Item.contactInfo?.S || "" },
            titleOfWork: { S: proposal.Item.titleOfWork?.S || "" },
            workDescription: { S: proposal.Item.workDescription?.S || "" },
            typeOfMedia: { S: proposal.Item.typeOfMedia?.S || "" },
            rightsHolder: { S: proposal.Item.rightsHolder?.S || "" },
            licenseInfo: { S: proposal.Item.licenseInfo?.S || "" },
            usagePermission: { S: proposal.Item.usagePermission?.S || "" },
            relatedWorks: { S: proposal.Item.relatedWorks?.S || "" },
            note: { S: proposal.Item.note?.S || "" },
          });
        }
        else if (proposal.Item.type.S === "3") {
          await crud.updateItem(IPTOKEN_TABLE,
            { id: { S: proposal.Item.tokenId.S } }, {
            targetAddress: { S: proposal.Item.creator?.S || "" },
            proposalIndex: { S: proposalIndex || "" },
            proposalId: { S: id },
            updatedAt: { S: formatDate(new Date()) || "" }
          });
        }
        else if (proposal.Item.type.S === "4") {
          await crud.updateItem(IPTOKEN_TABLE,
            { id: { S: proposal.Item.tokenId.S } }, {
            burn: { BOOL: true },
            updatedAt: { S: formatDate(new Date()) || "" }
          });
        }
      }
      await DynamoDB.updateItem({
        TableName: TABLE_NAME,
        Key: {
          id: { S: id },
        },
        UpdateExpression:
          "set proposal_status = :proposal_status, executer = :executer",
        ExpressionAttributeValues: {
          ":proposal_status": {
            S: "Executed",
          },
          ":executer": {
            S: account,
          },
        },
        ReturnValues: "ALL_NEW",
      }).promise();

      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

router.post(
  "/proposal/remove",
  [authenticateToken, validate(deleteMiddleware)],
  async (req, res) => {
    try {
      const encrypted_private_key = req.user.private_key;
      const private_key = walletDecrypt(encrypted_private_key);

      const id = req.body?.id;
      const account = req.body?.account;
      const proposalIndex = req.body?.proposalIndex;

      const daoContract = new IconDaoContract(private_key);
      const txRes = await daoContract.execute(proposalIndex);

      if (!txRes.success) {
        return res.status(200).send({ success: false, error: txRes.error });
      }

      await DynamoDB.updateItem({
        TableName: TABLE_NAME,
        Key: {
          id: { S: id },
        },
        UpdateExpression:
          "set isDeleted = :isDeleted",
        ExpressionAttributeValues: {
          ":isDeleted": {
            S: "deleted",
          }
        },
        ReturnValues: "ALL_NEW",
      }).promise();

      return res.status(200).send({ success: true });
    } catch (e) {
      console.error(e);
      res.send({ e });
    }
  }
);

module.exports = router;
