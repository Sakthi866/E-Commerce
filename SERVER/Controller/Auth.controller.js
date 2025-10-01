let bcrypt = require("bcrypt");
const AuthModel = require("../Model/Auth.model");
let jwt = require("jsonwebtoken");

module.exports={

    signup : async function (req,res) {

        let {name,email,mobile,password} = req.body


        let exist = await AuthModel.findOne({email});
        
        if (exist) {
            return res.json({
                status : false,
                msg : "email already exist"
            })
            
        }

        let hashpassword = await bcrypt.hash(password,10)





      await AuthModel.create({name,email,mobile,password:hashpassword})

        .then(()=>{
            res.json({
                msg : "SignUp Successful",
                status : true,
              
            })
            console.log("signup successful");
        })

        .catch(()=>{
            res.send("SignUp Unsuccessful")
        })
    },

   signin: async function (req, res) {
        try {
            let { email, password } = req.body;
    

            let existone = await AuthModel.findOne({ email });
            if (!existone) {
                return res.json({
                    status: false,
                    msg: "Email not found"
                });
            }
    
           
            let pass = await bcrypt.compare(password, existone.password);
            if (!pass) {
                return res.json({
                    status: false,
                    msg: "Password incorrect"
                });
            }

            

            
    
          
            res.json({
                status: true,
                msg: "Login successful",
                
                user: existone   
            });
    
        } catch (error) {
            res.json({
                status: false,
                msg: "Login unsuccessful",
                error: error.message
            });
        }
    }
    

}