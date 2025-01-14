const jwt = require("jsonwebtoken");

exports.generateAccessToken = (email) => {
  return jwt.sign({ email, role: "user" }, process.env.TOKEN_SECRET, {
    expiresIn: "1800s",
  });
};
