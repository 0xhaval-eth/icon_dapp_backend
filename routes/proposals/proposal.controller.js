const { Router } = require("express");
const { v4: uuidv4 } = require("uuid");

const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");

const router = Router();

const TABLE_NAME = "icon-dapp-proposals";

router.post("/proposal", async (req, res) => {
  try {
    const id = uuidv4();

    const params = {
      id: { S: id },
      index: { S: req.body?.index || "" },
      name: { S: req.body?.name || "" },
      description: { S: req.body?.description || "" },
      creator: { S: req.body?.creator || "" },
      licenseType: { S: req.body?.licenseType || "" },
      image: { S: req.body?.image || "" },
      ipfsId: { S: req.body?.ipfsId || "" },
      type: { S: req.body?.type || "" },
      proposer: { S: req.body?.proposer || "" },
      status: { S: "CREATED" },
      createdAt: { S: formatDate(new Date()) || "" },
    };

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
    console.error(err);
    res.send({ err });
  }
});

router.get("/proposal", async (req, res) => {
  try {
    const proposals = await DynamoDB.scan({
      TableName: TABLE_NAME,
    }).promise();
    let data = proposals.Items.map((proposal) => {
      return {
        id: proposal.id?.S,
        index: proposal.index?.S,
        name: proposal.name?.S,
        description: proposal.description?.S,
        creator: proposal.creator?.S,
        licenseType: proposal.licenseType?.S,
        image: proposal.image?.S,
        ipfsId: proposal.ipfsId?.S,
        type: proposal.type?.S,
        proposer: proposal.proposer?.S,
        status: proposal.status?.S,
        createdAt: proposal.createdAt?.S,
      };
    });
    res.status(200).send(data);
  } catch (e) {
    console.error(error);
    res.status(500).send({ error });
  }
});

module.exports = router;
