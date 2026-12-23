const shortLinksModel = require("../models/shortLink");
const generateShortLink = require("../utils/generateShortLink");

exports.createShortLink = async (req, res, next) => {
  try {
    const { originLink } = req.body;

    if (!originLink) {
      return res.status(401).json({
        message: "فیلد لینک را پر کنید",
      });
    }

    const shortLink = generateShortLink();

    await shortLinksModel.create({
      originLink,
      shortLink,
    });

    res.status(200).json({
      shortLink: `${process.env.BASE_URL}/${shortLink}`,
    });
  } catch (err) {
    next(err);
  }
};

exports.getOriginLink = async (req, res, next) => {
  try {
    const { shortLink } = req.body;

    const link = await shortLinksModel
      .findOne({ shortLink })
      .select("-createdAt -updatedAt -_id");

    if (!link) {
      return res.status(404).json({
        message: "لینک یافت نشد",
      });
    }

    return res.status(200).json({ link });
  } catch (err) {
    next(err);
  }
};
