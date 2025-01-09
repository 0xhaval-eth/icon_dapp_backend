const express = require("express");
const cors = require("cors");
const serverless = require("serverless-http");
const bodyParser = require("body-parser");

require("dotenv").config();

const transaction = require("./transaction");
const routes = require("./routes");

const app = express();

app.disable("etag");
app.disable("x-powered-by");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.post("/sign_kyc", async (req, res) => {
  const account = req.body.account;
  const result = await transaction.setKycStatus(account);
  res.send({ result: result });
});

app.get("/", async (req, res) => {
  res.send("Hello world");
});

app.use(routes);

app.use((err, req, res, next) => {
  res.status(500).send({ error: "Server error" });
  console.log(err);
});

if (process.env.ENVIRONMENT == "production") {
  exports.handler = serverless(app);
} else {
  app.listen(4000, () => {
    console.log(`Server is listening on port 4000.`);
  });
}
