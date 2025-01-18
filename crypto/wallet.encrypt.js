const CryptoJS = require("crypto-js");

exports.walletEncrypt = (private_key) => {
  try {
    const encrypted_text = CryptoJS.AES.encrypt(
      private_key,
      process.env.WALLET_ENCRYPTION_KEY
    ).toString();

    return encrypted_text;
  } catch (e) {
    console.error(e);
    return "";
  }
};

exports.walletDecrypt = (cipher_text) => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      cipher_text,
      process.env.WALLET_ENCRYPTION_KEY
    );
    const originalText = bytes.toString(CryptoJS.enc.Utf8);

    return originalText;
  } catch (e) {
    return "";
  }
};
