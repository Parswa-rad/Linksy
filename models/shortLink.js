const { default: mongoose } = require("mongoose");

const schema = mongoose.Schema({
  originLink: {
    type: String,
    required: true,
  },
  shortLink: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("shortLinks", schema);
