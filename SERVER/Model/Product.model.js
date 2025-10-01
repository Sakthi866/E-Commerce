let mongoose = require("mongoose");



let ProductSchema = new mongoose.Schema({
   img : {
    type : String
  },

    name : {
        type : String
    },
      
      brand : {
        type : String
    },
      price : {
        type : Number
    },
      description : {
        type : String
    },
      category : {
        type : String
    }
    
})



let ProSchema = mongoose.model("product", ProductSchema);
module.exports = ProSchema