const express = require("express");
const cors = require("cors");
const serverless = require("serverless-http");
const bodyParser = require("body-parser");
const { ValidationError } = require("express-validation");

require("dotenv").config();

const routes = require("./routes");

const app = express();

app.disable("etag");
app.disable("x-powered-by");

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(cors());

app.get("/", async (req, res) => {
  res.send("Hello world");
});

app.use(routes);

app.use((err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(err.statusCode).json(err);
  }

  res.status(500).send({ error: err });
  console.log(err);
});

if (process.env.ENVIRONMENT == "production") {
  exports.handler = serverless(app);
} else {
  app.listen(4000, () => {
    console.log(`Server is listening on port 4000.`);
  });
}
