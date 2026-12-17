const shortLinksModels = require("../models/shortLink");

exports.redirectLink = async (req, res) => {
  const { shortLink } = req.params;

  const link = await shortLinksModels.findOne({ shortLink });

  if (!link) {
    return res.status(404).json({
      message: "هیچ لینک کوتاهی یافت نشد",
    });
  }

  return res.redirect(link.originLink);
};
