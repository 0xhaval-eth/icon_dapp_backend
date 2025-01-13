const sgMail = require("@sendgrid/mail");

exports.send = async ({ email, title, content }) => {
  sgMail.setApiKey(process.env.SEND_GRID_API_KEY);
  try {
    await sgMail.send({
      to: email,
      from: { email: process.env.SEND_GRID_FROM, name: "ICON DAPP" },
      subject: title,
      html: `<div style="width: 600px">${content}</div>`,
    });
    return true;
  } catch (err) {
    return false;
  }
};
