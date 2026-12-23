const shortLinksModel = require("../models/shortLink");

exports.redirectLink = async (req, res) => {
  const { shortLink } = req.params;

  const link = await shortLinksModel
    .findOne({ shortLink })
    .select("-createdAt -updatedAt -_id");

  if (!link) {
    return res.status(404).json({
      message: "لینک یافت نشد",
    });
  }

  const ssl = link.originLink.startsWith("https://") ? "" : "https://";

  return res.redirect(`${ssl}${link.originLink}`);
};
