let express = require("express");
const { PostOrder } = require("../Controller/order.controller");

let OrderRouter = express.Router();


OrderRouter.post("/postorder" , PostOrder)


module.exports = OrderRouter