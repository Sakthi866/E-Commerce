let express = require ("express");
const { addproduct, getproduct, getsingleproduct } = require("../Controller/Product.controller");

let ProductRouter = express.Router();





ProductRouter.post("/addproduct",addproduct);
ProductRouter.get("/getproduct",getproduct);
ProductRouter.get("/single/product/:id",getsingleproduct);



module.exports = ProductRouter