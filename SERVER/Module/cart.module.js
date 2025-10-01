let express = require("express");
const { PostCart, getAllCart, DelCard } = require("../Controller/cart.controller");

let CartRouter = express.Router();



CartRouter.post("/postcart",PostCart);
CartRouter.get("/getcart",getAllCart);
CartRouter.delete("/delcart/:id",DelCard)



module.exports = CartRouter