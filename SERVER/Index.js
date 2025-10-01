let express = require("express");
let mongoose= require("mongoose");
let cors = require("cors");
const AuthRouter = require("./Module/Auth.module");
const ProductRouter = require("./Module/product.module");
const CartRouter = require("./Module/cart.module");
const OrderRouter = require("./Module/order.module");

let app = express();

app.use(express.json());
app.use(cors())


mongoose.connect("mongodb+srv://sakthi:sakthi@sakthi.irhk8wg.mongodb.net/E-Commerce?retryWrites=true&w=majority&appName=Sakthi")
.then(()=>{    

console.log("DB Connected Successfully");

})
.catch(()=>{
console.log("DB Error to connect");

})





app.use("/api/auth",AuthRouter);

app.use("/api",ProductRouter); 


app.use("/api/cart" ,CartRouter);

app.use("/api/order",OrderRouter);










app.listen(8000,()=>{

    console.log("http://localhost:8000");
    

})


