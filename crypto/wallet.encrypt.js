const CryptoJS = require("crypto-js");

exports.walletEncrypt = (private_key) => {
  try {
    console.log(private_key, process.env.WALLET_ENCRYPTION_KEY);

    const encrypted_text = CryptoJS.AES.encrypt(
      private_key,
      process.env.WALLET_ENCRYPTION_KEY
    ).toString();

    console.log(encrypted_text);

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
    const originalText = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

    return originalText;
  } catch (e) {
    return "";
  }
};
