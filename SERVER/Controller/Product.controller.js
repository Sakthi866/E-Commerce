const ProSchema = require("../Model/Product.model")

module.exports={

    addproduct :async function(req,res) {

        let {name,brand,price,description,category,img}= req.body


        try {
                await ProSchema.create({name : name,brand : brand,description : description,category : category ,price : price,img : img})

                res.json({
                    status : true,
                    msg : "product successfully added"
                })
            
        } catch (error) {

            res.json({
                status:false,
                msg : "Error to add Product"
            })
            
        }

    


            
    },
    getproduct : async function (req,res) {

      
       try {
       let product = await ProSchema.find();
       let mobiles = await ProSchema.find({category : "mobiles"});
       let watches = await ProSchema.find( { category : "watches"});
       let earbuds = await ProSchema.find( {category : "earbuds"});
       let shoes = await ProSchema.find({category : "shoes"});
       let shirts = await ProSchema.find( { category : "shirts"});
       let perfumes = await ProSchema.find({ category : "perfumes"});


       res.json({
         product ,
         mobiles,
         watches,earbuds,shoes,shirts,perfumes,
        status : true,
        msg : " successfully gettind product"

       })


        
       } catch (error) {

        res.json({
            msg : "error to get product",
            status : false
        })
        
       }
        
    },


    getsingleproduct : async function (req,res) {

       let {id} = req.params
        try {

            let product = await ProSchema.findById(id)

            res.json({
                status : true ,
                msg : "successfully fetching a product",
                data : product
            })

            
        } catch (error) {
            res.json({
                status : false ,
                msg : "error in fetching"
            })
            
        }
        
    }
}