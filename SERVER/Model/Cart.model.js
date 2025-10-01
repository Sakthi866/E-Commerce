let mongoose = require("mongoose");


let IdSchema = new mongoose.Schema({

    item: {
        type : String 
    }
})


let IdModel = mongoose.model("id",IdSchema);
module.exports = IdModel
