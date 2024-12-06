const express = require("express");
const colors = require("colors");
const cors = require("cors");
const serverless = require("serverless-http");
const AWS = require("aws-sdk");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

require("dotenv").config();

const app = express();

app.disable("etag");
app.disable("x-powered-by");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.get("/", async (req, res) => {
  res.send("Hello world");
});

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
