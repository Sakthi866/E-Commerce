let mongoose = require("mongoose");

let OrderSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  mobile: {             
    type: String,
  },
  address: {
    type: String,
  },
  product: {
    type: Array,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
