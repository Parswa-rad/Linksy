const shortLinksModel = require("../models/shortLink");
const generateShortLink = require("../utils/generateShortLink");

exports.createShortLink = async (req, res) => {
  const { originLink } = req.body;

  if (!originLink) {
    return res.status(401).json({
      message: "فیلد لینک را پر کنید",
    });
  }

  const shortLink = generateShortLink();

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await shortLinksModel.create({
    originLink,
    shortLink,
    expiresAt,
  });

  res.status(200).json({
    shortLink: `${process.env.BASE_URL}/${shortLink}`,
  });
};
