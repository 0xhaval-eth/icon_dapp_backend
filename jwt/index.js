const jwt = require("jsonwebtoken");

exports.generateAccessToken = ({ email, private_key }) => {
  return jwt.sign(
    { email, role: "user", private_key },
    process.env.TOKEN_SECRET,
    {
      expiresIn: "1800s",
    }
  );
};
