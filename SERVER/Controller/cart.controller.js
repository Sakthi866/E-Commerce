const IdModel = require("../Model/Cart.model")
const ProSchema = require("../Model/Product.model")


module.exports = {

 PostCart :async (req,res)=>{

    try {

        let {id} = req.body

    let product =  await IdModel.create({item:id})
        res.json({
            status : true ,
            msg : "Product Added",
            

        })
        
    } catch (error) {

        res.send("Error in adding id")
        
    }

 }  ,
 
getAllCart: async (req, res) => {
  try {
    // 1. Find all cart items
    let items = await IdModel.find({}); 

    // 2. For each cart item, fetch product details
    let products = await Promise.all(
      items.map(async (i) => {
        let product = await ProSchema.findById(i.item);
        return product;
      })
    );

    // 3. Send all product details
    res.status(200).json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
},




DelCard: async (req, res) => {
    let { id } = req.params;

    console.log(id);
    
    

    try {
     
      const deletedItem = await IdModel.findOneAndDelete( id);

    

      res.json({
        msg: "Cart item removed successfully!",
        deletedItem,
      })

    } catch (error) {
      console.error("Error deleting cart item:", error);
      res.status(500).json({ msg: "Internal Server Error" });
    }
  },






}
