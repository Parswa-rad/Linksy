const shortLinksModels = require("../models/shortLink");

exports.redirectLink = async (req, res) => {
  const { shortLink } = req.params;

  const link = await shortLinksModels.findOne({ shortLink });

  if (!link) {
    return res.status(404).json({
      message: "لینک یافت نشد",
    });
  }

  const ssl = link.originLink.startsWith("https://") ? "" : "https://";

  return res.redirect(`${ssl}${link.originLink}`);
};
