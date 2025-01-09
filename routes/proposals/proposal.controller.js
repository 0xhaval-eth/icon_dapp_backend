const { Router } = require("express");
const { v4: uuidv4 } = require("uuid");

const { DynamoDB } = require("../../aws");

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

module.exports = router;
