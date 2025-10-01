let express = require("express");
const { signup, signin } = require("../Controller/Auth.controller");


let AuthRouter = express.Router();


AuthRouter.post("/signup",signup)
AuthRouter.post("/signin",signin)


module.exports = AuthRouter