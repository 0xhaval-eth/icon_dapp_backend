const { Router, response } = require("express");
const json = require("./json");
const ReadLicenseContract = require("../../transaction/license/ReadLicenseContract");
const ReadERC721IconTokenContract = require("../../transaction/ERC721IconTokenContract/ReadERC721IconTokenContract");
const { DynamoDB } = require("../../aws");
const config = require("../../config");
const { LICENSE_TABLE_NAME, IPTOKEN_TABLE_NAME, USER_TABLE_NAME } = config;

const router = Router();

router.get("/apis/license/:licenseId", async (req, res) => {
  const licenseId = req.params.licenseId;

  const readLicenseContractInstance = new ReadLicenseContract();

  const license = await readLicenseContractInstance.getLicenseById(licenseId);

  res.send(json(license));
});

router.get("/apis/license/indices/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readLicenseContractInstance = new ReadLicenseContract();

  const licenseIndices =
    await readLicenseContractInstance.getLicenseIndicesByIconToken(iconId);

  res.send(json(licenseIndices));
});

router.get("/apis/license", async (req, res) => {
  const { startDate, endDate, licenseType, iconTokenId, licenseOwner, usageRight, createdAt } = req.query;
  const filterExpressions = [];
  const expressionAttributeValues = {};
  if (startDate) {
    const unixTimestamp = +new Date(startDate) / 1000;
    filterExpressions.push("startDate = :startDate");
    expressionAttributeValues[":startDate"] = { N: String(unixTimestamp) };
  }
  if (endDate) {
    const unixTimestamp = +new Date(endDate) / 1000;
    filterExpressions.push("endDate = :endDate");
    expressionAttributeValues[":endDate"] = { N: String(unixTimestamp) };
  }
  if (licenseType) {
    filterExpressions.push("contains(licenseType_lower, :licenseType)");
    expressionAttributeValues[":licenseType"] = { S: licenseType.toLowerCase() };
  }
  if (iconTokenId) {
    filterExpressions.push("iconTokenId = :iconTokenId");
    expressionAttributeValues[":iconTokenId"] = { S: iconTokenId };
  }
  if (licenseOwner) {
    filterExpressions.push("contains(licenseOwner_lower, :licenseOwner)");
    expressionAttributeValues[":licenseOwner"] = { S: licenseOwner.toLowerCase() };
  }
  if (usageRight) {
    filterExpressions.push("contains(usageRight_lower, :usageRight)");
    expressionAttributeValues[":usageRight"] = { S: usageRight };
  }
  const params = {
    TableName: LICENSE_TABLE_NAME, // Replace with your DynamoDB table name
    FilterExpression: filterExpressions.join(" AND "),
    ExpressionAttributeValues: expressionAttributeValues,
  };
  try {
    const data = await DynamoDB.scan(params).promise();
    const resData = data.Items.map((license) => {
      return {
        id: license.id?.S,
        licenseOwner: license.licenseOwner?.S,
        endDate: new Date(parseInt(license.endDate?.N.toString()) * 1000).toDateString(),
        grantFee: license.grantFee?.S,
        licenseType: license.licenseType?.S,
        updatedAt: license.updatedAt?.S,
        startDate: new Date(parseInt(license.startDate?.N.toString()) * 1000).toDateString(),
        usageRight: license.usageRight?.S,
      }
    })
    return res.json(resData);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

router.get("/apis/ip-token/ownerOf/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readERC721IconTokenContractInstance = new ReadERC721IconTokenContract();

  const owner = await readERC721IconTokenContractInstance.ownerOf(iconId);

  res.send(json({ owner }));
});

router.get("/apis/ip-token/tokenURI/:iconId", async (req, res) => {
  const iconId = req.params.iconId;

  const readERC721IconTokenContractInstance = new ReadERC721IconTokenContract();

  const uri = await readERC721IconTokenContractInstance.tokenURI(iconId);

  res.send(json({ uri }));
});

router.get("/apis/ip-token", async (req, res) => {
  const { targetAddress, tokenURI, title, description, creator,
    licenseType, image, proposaltype, proposer, proposalstatus, fullName, contactInfo, titleOfWork, workDescription, typeOfMedia, rightsHolder,
    licenseInfo, usagePermission, relatedWorks, note } = req.query;
  const filterExpressions = [];
  const expressionAttributeValues = {};
  if (usagePermission) {
    filterExpressions.push("contains(usagePermission_lower, :usagePermission)");
    expressionAttributeValues[":usagePermission"] = { S: usagePermission };
  }
  if (relatedWorks) {
    filterExpressions.push("contains(relatedWorks_lower, :relatedWorks)");
    expressionAttributeValues[":relatedWorks"] = { S: relatedWorks };
  }
  if (note) {
    filterExpressions.push("contains(note_lower, :note)");
    expressionAttributeValues[":note"] = { S: note };
  }
  if (licenseInfo) {
    filterExpressions.push("contains(licenseInfo_lower, :licenseInfo)");
    expressionAttributeValues[":licenseInfo"] = { S: licenseInfo };
  }

  if (proposalstatus) {
    filterExpressions.push("contains(proposalstatus_lower, :proposalstatus)");
    expressionAttributeValues[":proposalstatus"] = { S: proposer };
  }
  if (fullName) {
    filterExpressions.push("contains(fullName_lower, :fullName)");
    expressionAttributeValues[":fullName"] = { S: fullName };
  }
  if (contactInfo) {
    filterExpressions.push("contains(contactInfo_lower, :contactInfo)");
    expressionAttributeValues[":contactInfo"] = { S: contactInfo };
  }
  if (titleOfWork) {
    filterExpressions.push("contains(titleOfWork_lower, :titleOfWork)");
    expressionAttributeValues[":titleOfWork"] = { S: titleOfWork };
  }
  if (workDescription) {
    filterExpressions.push("contains(workDescription_lower, :workDescription)");
    expressionAttributeValues[":workDescription"] = { S: workDescription };
  }
  if (typeOfMedia) {
    filterExpressions.push("contains(typeOfMedia_lower, :typeOfMedia)");
    expressionAttributeValues[":typeOfMedia"] = { S: typeOfMedia };
  }
  if (creator) {
    filterExpressions.push("contains(creator_lower, :creator)");
    expressionAttributeValues[":creator"] = { S: creator };
  }
  if (licenseType) {
    filterExpressions.push("contains(licenseType_lower, :licenseType)");
    expressionAttributeValues[":licenseType"] = { S: licenseType };
  }
  if (image) {
    filterExpressions.push("contains(image_lower, :image)");
    expressionAttributeValues[":image"] = { S: image };
  }
  if (proposaltype) {
    filterExpressions.push("contains(proposaltype_lower, :proposaltype)");
    expressionAttributeValues[":proposaltype"] = { S: proposaltype };
  }
  if (proposer) {
    filterExpressions.push("contains(proposer_lower, :proposer)");
    expressionAttributeValues[":proposer"] = { S: proposer };
  }
  if (targetAddress) {
    filterExpressions.push("contains(targetAddress_lower, :targetAddress)");
    expressionAttributeValues[":targetAddress"] = { S: targetAddress.toLowerCase() };
  }
  if (tokenURI) {
    filterExpressions.push("tokenURI_lower = :tokenURI");
    expressionAttributeValues[":tokenURI"] = { S: tokenURI };
  }
  if (title) {
    filterExpressions.push("contains(title_lower, :title)");
    expressionAttributeValues[":title"] = { S: title.toLowerCase() };
  }
  if (description) {
    filterExpressions.push("contains(description_lower, :description)");
    expressionAttributeValues[":description"] = { S: description };
  }
  filterExpressions.push("isDeleted <> :deletedValue");
  expressionAttributeValues[":deletedValue"] = { S: 'deleted' };
  try {
    const params = {
      TableName: IPTOKEN_TABLE_NAME, // Replace with your DynamoDB table name
      FilterExpression: filterExpressions.join(" AND "),
      ExpressionAttributeValues: expressionAttributeValues,
    };
    const data = await DynamoDB.scan(params).promise();
    const resData = data.Items.map((token) => {
      return {
        id: token.id?.S,
        targetAddress: token.proposer?.S,
        tokenURI: token.ipfsId?.S,
        proposalIndex: token.proposalIndex.S,
        proposalId: token.proposalId?.S,
        createdAt: token.createdAt?.S,
        description: token.description?.S,
        creator: token.creator?.S,
        licenseType: token.licenseType?.S,
        image: token.image?.S,
        ipfsId: token.ipfsId?.S,
        type: token.type?.S,
        proposer: token.proposer?.S,
        status: token.token_status?.S,
        fullName: token.fullName?.S,
        contactInfo: token.contactInfo?.S,
        titleOfWork: token.titleOfWork?.S,
        workDescription: token.workDescription?.S,
        typeOfMedia: token.typeOfMedia?.S,
        rightsHolder: token.rightsHolder?.S,
        licenseInfo: token.licenseInfo?.S,
        usagePermission: token.usagePermission?.S,
        relatedWorks: token.relatedWorks?.S,
        note: token.note?.S,
      }
    })
    return res.json(resData);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

router.get("/apis/ip-token/image-hash/:imageHash", async (req, res) => {
  const imageHash = req.params.imageHash;
  const filterExpressions = [];
  const expressionAttributeValues = {};
  if (!imageHash) {
    return res.status(200).json([]);
  }
  filterExpressions.push("contains(image, :image)");
  expressionAttributeValues[":image"] = { S: imageHash };
  try {
    const params = {
      TableName: IPTOKEN_TABLE_NAME, // Replace with your DynamoDB table name
      FilterExpression: filterExpressions.join(" AND "),
      ExpressionAttributeValues: expressionAttributeValues,
    };
    const data = await DynamoDB.scan(params).promise();
    const resData = data.Items.map((token) => {
      return {
        id: token.id?.S,
        targetAddress: token.proposer?.S,
        tokenURI: token.ipfsId?.S,
        proposalIndex: token.proposalIndex.S,
        proposalId: token.proposalId?.S,
        createdAt: token.createdAt?.S,
        description: token.description?.S,
        creator: token.creator?.S,
        licenseType: token.licenseType?.S,
        image: token.image?.S,
        ipfsId: token.ipfsId?.S,
        type: token.type?.S,
        proposer: token.proposer?.S,
        status: token.token_status?.S,
        fullName: token.fullName?.S,
        contactInfo: token.contactInfo?.S,
        titleOfWork: token.titleOfWork?.S,
        workDescription: token.workDescription?.S,
        typeOfMedia: token.typeOfMedia?.S,
        rightsHolder: token.rightsHolder?.S,
        licenseInfo: token.licenseInfo?.S,
        usagePermission: token.usagePermission?.S,
        relatedWorks: token.relatedWorks?.S,
        note: token.note?.S,
      }
    })
    return res.json(resData);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

router.post("/apis/user/updatesubscription/:email", async (req, res) => {
  const email = req.params.email;
  const accStatus = req.body?.accStatus;
  const expiredDate = req.body?.expiredDate;
  try {
    const param = {
      TableName: USER_TABLE_NAME,
      Key: {
        email: { S: email },
      },
      UpdateExpression:
        "set acc_status = :accStatus, expired_date = :expiredDate",
      ExpressionAttributeValues: {
        ":accStatus": {
          S: accStatus,
        },
        ":expiredDate": {
          S: expiredDate,
        },
      },
      ReturnValues: "ALL_NEW",
    };

    DynamoDB.updateItem(param, async (err) => {
      if (err) {
        console.log(err);
        return res.status(500).send({ err });
      } else {
        res.status(200).send({ message: "success" });
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ err });
  }
  
});


module.exports = router;
