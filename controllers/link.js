const shortLinksModel = require("../models/shortLink");
const generateShortLink = require("../utils/generateShortLink");

exports.createShortLink = async (req, res) => {
  const { originUrl } = req.body;

  if (!originUrl) {
    return res.status(401).json({
      message: "فیلد لینک را پر کنید",
    });
  }

  const shortLink = generateShortLink();

  await shortLinksModel.create({
    originUrl: originUrl,
    shortLink,
  });

  res.status(200).json({
    shortLink: `${process.env.BASE_URL}/${shortLink}`,
  });
};
