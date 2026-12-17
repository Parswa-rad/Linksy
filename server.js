const app = require("./app");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Successfully Connected To DB");
})();

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server Running On Port ${port}`);
});
