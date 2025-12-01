const wishlistProducts = require("../Model/WishlistModel");


exports.addWishlistController = async (req,res) =>{
    console.log("Inside addWishlistController");
    const {title,images,rating,price,discountPercentage} = req.body
    const UserId = req.userId
    

    try{
        const existingProduct = await wishlistProducts.findOne({title,UserId})
        if(existingProduct){
            res.status(401).json("Product already exist in Wishlist")
            console.log(existingProduct);
            
        }
        else{
            const newWishlistProduct = new wishlistProducts({title,image:images[0],rating,price,discountPercentage,UserId})
            await newWishlistProduct.save()
            res.status(200).json(newWishlistProduct)
        }
    }
    catch(err){
        res.status(404).json(err)
        console.log(err);
        
    }
    
}

exports.getWishlistController =  async (req,res) =>{
    console.log("Inside getWishlistController");
    const UserId = req.userId

    try{
        const wishlist = await wishlistProducts.find({UserId})
        res.status(200).json(wishlist)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.deleteWishlistController = async (req,res) =>{
    console.log("Inside deleteWishlistController");
    
    const {id} = req.params

    try{
        const deletedProduct = await wishlistProducts.findByIdAndDelete({_id:id})
        console.log(deletedProduct);
        res.status(200).json(deletedProduct)
        
    }
    catch(err){
        res.status(401).json(err)
    }
}