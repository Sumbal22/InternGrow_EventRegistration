const QRCode = require("qrcode");

const generateQR = async (data) => {
  try {
    return await QRCode.toDataURL(JSON.stringify(data));
  } catch (error) {
    console.error(error);
  }
};

module.exports = generateQR;