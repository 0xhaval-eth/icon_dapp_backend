const AES = require("crypto-js/aes");

exports.walletEncrypt = (private_key) => {
  try {
    return CryptoJS.AES.encrypt(
      private_key,
      process.env.WALLET_ENCRYPTION_KEY
    ).toString();
  } catch (e) {
    return "";
  }
};

exports.walletDecrypt = (cipher_text) => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      cipher_text,
      process.env.WALLET_ENCRYPTION_KEY
    );
    const originalText = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

    return originalText;
  } catch (e) {
    return "";
  }
};
