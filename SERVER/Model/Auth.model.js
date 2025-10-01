const mongoose = require("mongoose");

let AuthSchema = new mongoose.Schema({
 
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  mobile: {
    type: Number,
  },
  password: {
    type: String,
  },
});

const AuthModel = mongoose.model("sign", AuthSchema);

module.exports = AuthModel;
